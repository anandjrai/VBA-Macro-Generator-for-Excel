
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const parseVbaCode = (rawResponse: string): string => {
  const codeBlockRegex = /```vba\s*([\s\S]*?)\s*```/;
  const match = rawResponse.match(codeBlockRegex);
  if (match && match[1]) {
    return match[1].trim();
  }
  // Fallback if the code is not in a markdown block
  return rawResponse.trim();
};

export const generateVbaMacro = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `You are an expert VBA developer specializing in Microsoft Excel and Outlook automation. 
Your task is to generate a complete, functional, and well-commented VBA \`Sub\` procedure based on the user's request. 
The code must be ready to be copied and pasted directly into the Excel VBE (Visual Basic Editor). 
Enclose the final code in a single markdown code block using \`\`\`vba ... \`\`\`.
Do not include any explanatory text outside of the code block.
Ensure the code is robust and handles potential errors, such as Outlook not being open. Add comments to explain key parts of the code.`,
        temperature: 0.2,
      }
    });

    const rawCode = response.text;
    if (!rawCode) {
        throw new Error("Received an empty response from the API.");
    }
    
    const parsedCode = parseVbaCode(rawCode);
    return parsedCode;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate VBA macro. Please check your API key and network connection.");
  }
};
