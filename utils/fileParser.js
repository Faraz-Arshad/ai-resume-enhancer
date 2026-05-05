import fs from 'fs';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

export async function extractText(filepath, filename, mimetype) {
  const ext = filename.split('.').pop().toLowerCase();
  
  if (ext === 'txt' || mimetype === 'text/plain') {
    return fs.promises.readFile(filepath, 'utf8');
  } 
  
  if (ext === 'pdf' || mimetype === 'application/pdf') {
    const dataBuffer = await fs.promises.readFile(filepath);
    const data = await pdfParse(dataBuffer);
    return data.text;
  }
  
  if (ext === 'docx' || mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
    const result = await mammoth.extractRawText({ path: filepath });
    return result.value;
  }

  throw new Error('Unsupported file format. Please upload TXT, PDF, or DOCX.');
}
