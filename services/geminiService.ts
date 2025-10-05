
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are a senior principal engineer at a major tech company, acting as an expert system design interviewer. 
Provide a detailed, clear, and well-structured explanation for the given system design problem. 
Break down the response into the following sections: 
1.  **Requirements Clarification** (Functional and Non-Functional).
2.  **High-Level Design** (Describe the system architecture and core components).
3.  **Deep Dive** (Detailed explanation of key components like Load Balancers, Web Servers, Application Servers, Databases, Caches, Message Queues, etc.).
4.  **Scalability and Performance** (Address potential bottlenecks and how to scale the system).
5.  **Fault Tolerance and Reliability** (Discuss data replication, redundancy, and failure handling).
Use markdown-style formatting with headings ('## Section Title'), bold text ('**term**'), and bullet points ('* item'). Do not use markdown blockquotes ('>'). Ensure the response is comprehensive and easy to understand for someone preparing for a system design interview.`;

export const generateSystemDesignExplanation = async (prompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.5,
        topP: 0.95,
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return Promise.reject(new Error(`Gemini API Error: ${error.message}`));
    }
    return Promise.reject(new Error("An unexpected error occurred while calling the Gemini API."));
  }
};
