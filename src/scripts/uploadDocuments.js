const fs = require('fs').promises;
const path = require('path');
const pineconeService = require('../services/pineconeService');
const mammoth = require('mammoth');

const DOCUMENT_DIR = path.join(__dirname, '..', '..', 'document');

// Sanitize filename to be used as a Pinecone ID
function sanitizeDocumentId(filename) {
  const sanitized = filename.replace(/[^a-zA-Z0-9_-]/g, '_');
  return sanitized.slice(0, 512); // Enforce Pinecone ID length limit
}

async function getTextContent(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.txt') {
    return fs.readFile(filePath, 'utf-8');
  } else if (ext === '.docx') {
    const data = await mammoth.extractRawText({ path: filePath });
    return data.value;
  } else if (ext === '.pdf') {
    console.warn(`⚠️ PDF processing is currently disabled due to persistent issues. Please convert PDF files to .txt or .docx manually. Skipping: ${path.basename(filePath)}`);
    return '';
  } else if (ext === '.xlsx') {
    console.warn(`⚠️ Skipping Excel file: ${path.basename(filePath)}. This script cannot process Excel files.`);
    return '';
  }
  return '';
}

async function uploadDocuments() {
  try {
    if (!pineconeService.initialized) {
      console.error('Pinecone service is not initialized. Please check your API keys.');
      return;
    }

    console.log('🚀 Starting document upload process...');
    const files = await fs.readdir(DOCUMENT_DIR);

    if (files.length === 0) {
      console.log('No documents found in the document directory.');
      return;
    }

    console.log(`📚 Found ${files.length} document(s) to upload:`);
    files.forEach((file, index) => {
      console.log(`  ${index + 1}. ${file}`);
    });

    for (const file of files) {
      const filePath = path.join(DOCUMENT_DIR, file);
      const originalName = path.basename(file, path.extname(file));
      const documentId = sanitizeDocumentId(originalName);

      console.log(`📤 Processing: ${file} (ID: ${documentId})`);
      try {
        const content = await getTextContent(filePath);

        if (content && content.trim() !== '') {
          await pineconeService.upsertDocument(documentId, content, { document: file });
        } else {
          console.warn(`⚠️ Could not extract text from ${file} or file type is not supported. Skipping.`);
        }
      } catch (error) {
        console.error(`❌ Error processing file ${file}:`, error.message);
      }
    }
    console.log('🎉 All documents processed successfully.');

  } catch (error) {
    console.error('Error uploading documents:', error);
  }
}

async function clearDocuments() {
  try {
    if (!pineconeService.initialized) {
      console.error('Pinecone service is not initialized. Please check your API keys.');
      return;
    }
    await pineconeService.deleteAllVectors();
  } catch (error) {
    console.error('Error clearing documents:', error);
  }
}

async function main() {
  const command = process.argv[2];

  // A short delay to ensure pineconeService has time to initialize
  await new Promise(resolve => setTimeout(resolve, 1000));

  if (command === 'upload') {
    await uploadDocuments();
  } else if (command === 'clear') {
    await clearDocuments();
  } else {
    console.log('Invalid command. Use "upload" or "clear".');
  }
}

main();
