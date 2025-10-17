const { Pinecone } = require('@pinecone-database/pinecone');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('../config/config');

class PineconeService {
  constructor() {
    this.pinecone = null;
    this.index = null;
    this.genAI = null;
    this.embeddingModel = null;
    this.initialized = false;
    
    this.initialize();
  }

  async initialize() {
    try {
      const apiKey = config.pinecone.apiKey;
      const geminiApiKey = config.gemini.apiKey;
      const indexName = config.pinecone.indexName || 'nb-tools-knowledge';

      if (!apiKey || !geminiApiKey) {
        console.error('❌ Missing required API keys (PINECONE_API_KEY or GEMINI_API_KEY)');
        return;
      }

      // Initialize Pinecone
      this.pinecone = new Pinecone({
        apiKey: apiKey,
      });

      // Get or create index
      this.index = this.pinecone.index(indexName);

      // Initialize Gemini for embeddings
      this.genAI = new GoogleGenerativeAI(geminiApiKey);
      this.embeddingModel = this.genAI.getGenerativeModel({ 
        model: 'text-embedding-004'
      });

      this.initialized = true;
      console.log('✅ Pinecone service initialized successfully');
      
    } catch (error) {
      console.error('❌ Failed to initialize Pinecone service:', error.message);
      this.initialized = false;
    }
  }

  // สร้าง embedding จากข้อความโดยใช้ Gemini
  async createEmbedding(text) {
    try {
      if (!this.initialized) {
        throw new Error('Pinecone service not initialized');
      }

      const result = await this.embeddingModel.embedContent(text);
      const embedding = result.embedding;
      
      return embedding.values;
    } catch (error) {
      console.error('Error creating embedding:', error);
      throw error;
    }
  }

  // แบ่งข้อความเป็นชิ้นเล็กๆ (chunks) เพื่อ embedding
  chunkText(text, maxChunkSize = 1000, overlap = 200) {
    const chunks = [];
    let start = 0;

    while (start < text.length) {
      const end = Math.min(start + maxChunkSize, text.length);
      const chunk = text.slice(start, end);
      
      if (chunk.trim().length > 0) {
        chunks.push(chunk.trim());
      }
      
      start += maxChunkSize - overlap;
    }

    return chunks;
  }

  // เพิ่มเอกสารลงใน Pinecone
  async upsertDocument(documentId, text, metadata = {}) {
    try {
      if (!this.initialized) {
        throw new Error('Pinecone service not initialized');
      }

      // แบ่งข้อความเป็น chunks
      const chunks = this.chunkText(text);
      console.log(`📄 Processing document: ${documentId} (${chunks.length} chunks)`);

      // สร้าง embeddings และ upsert ทีละ chunk
      const vectors = [];
      
      for (let i = 0; i < chunks.length; i++) {
        const chunk = chunks[i];
        const embedding = await this.createEmbedding(chunk);
        
        vectors.push({
          id: `${documentId}_chunk_${i}`,
          values: embedding,
          metadata: {
            ...metadata,
            text: chunk,
            chunkIndex: i,
            totalChunks: chunks.length,
            documentId: documentId
          }
        });

        // แสดงความคืบหน้า
        if ((i + 1) % 5 === 0 || i === chunks.length - 1) {
          console.log(`  ⏳ Processed ${i + 1}/${chunks.length} chunks`);
        }
      }

      // Upsert vectors ไปยัง Pinecone (ทำเป็นกลุ่มๆ เพื่อหลีกเลี่ยงการ timeout)
      const batchSize = 10;
      for (let i = 0; i < vectors.length; i += batchSize) {
        const batch = vectors.slice(i, Math.min(i + batchSize, vectors.length));
        await this.index.upsert(batch);
      }

      console.log(`✅ Successfully upserted document: ${documentId}`);
      return { success: true, chunks: chunks.length };
      
    } catch (error) {
      console.error('Error upserting document:', error);
      throw error;
    }
  }

  // ค้นหาเอกสารที่เกี่ยวข้องจากคำถาม
  async queryRelevantDocuments(query, topK = 3) {
    try {
      if (!this.initialized) {
        console.warn('⚠️ Pinecone service not initialized');
        return [];
      }

      // สร้าง embedding จากคำถาม
      const queryEmbedding = await this.createEmbedding(query);

      // Query Pinecone
      const queryResponse = await this.index.query({
        vector: queryEmbedding,
        topK: topK,
        includeMetadata: true
      });

      // แปลงผลลัพธ์เป็นรูปแบบที่ใช้งานง่าย
      const results = queryResponse.matches.map(match => ({
        score: match.score,
        text: match.metadata?.text || '',
        documentId: match.metadata?.documentId || '',
        chunkIndex: match.metadata?.chunkIndex || 0
      }));

      return results;
      
    } catch (error) {
      console.error('Error querying documents:', error);
      return [];
    }
  }

  // ลบเอกสารออกจาก Pinecone
  async deleteDocument(documentId) {
    try {
      if (!this.initialized) {
        throw new Error('Pinecone service not initialized');
      }

      // Query เพื่อหาทุก chunk ของเอกสาร
      const allIds = [];
      let i = 0;
      
      // สมมติว่ามี chunks ไม่เกิน 1000 chunks
      while (i < 1000) {
        const id = `${documentId}_chunk_${i}`;
        allIds.push(id);
        i++;
      }

      // ลบทั้งหมด (Pinecone จะเงียบๆ ถ้า ID ไม่มีอยู่จริง)
      await this.index.deleteMany(allIds);
      
      console.log(`✅ Deleted document: ${documentId}`);
      return { success: true };
      
    } catch (error) {
      console.error('Error deleting document:', error);
      throw error;
    }
  }

  // ลบข้อมูลทั้งหมดใน index
  async deleteAllVectors() {
    try {
      if (!this.initialized) {
        throw new Error('Pinecone service not initialized');
      }
      console.log('🗑️ Clearing all vectors from the index...');
      await this.index.deleteAll();
      console.log('✅ All vectors cleared successfully.');
      return { success: true };
    } catch (error) {
      console.error('Error clearing all vectors:', error);
      throw error;
    }
  }

  // ดูสถิติของ index
  async getIndexStats() {
    try {
      if (!this.initialized) {
        throw new Error('Pinecone service not initialized');
      }

      const stats = await this.index.describeIndexStats();
      return stats;
      
    } catch (error) {
      console.error('Error getting index stats:', error);
      throw error;
    }
  }
}

module.exports = new PineconeService();


