import { GoogleGenAI } from "@google/genai";
import formidable from 'formidable';
import { extractText } from '../../utils/fileParser';

export const config = {
  api: {
    bodyParser: false,
  },
};

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const form = formidable({ multiples: false });
  
  form.parse(req, async (err, fields, files) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to parse form data' });
    }

    const file = Array.isArray(files.resume) ? files.resume[0] : files.resume;
    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    try {
      const rawText = await extractText(file.filepath, file.originalFilename, file.mimetype);
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
            {
                role: 'user',
                parts: [{ text: `You are an expert ATS resume optimizer and career coach. Please analyze the following resume content, rewrite it to be highly impactful, ensure it is ATS-friendly, and use strong action verbs. Format the output professionally in plain text or markdown.\n\nResume Content:\n${rawText}` }]
            }
        ]
      });

      return res.status(200).json({ enhancedContent: response.text });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Error processing your resume: ' + error.message });
    }
  });
}
