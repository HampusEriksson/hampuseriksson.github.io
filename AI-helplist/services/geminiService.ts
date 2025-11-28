import { GoogleGenAI } from "@google/genai";

// Ensure API key is present; in a real app, handle missing key gracefully
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getTeachingAssistantHelp = async (topic: string, studentName: string): Promise<string> => {
  if (!apiKey) return "API Key not configured.";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a helpful teaching assistant. A student named ${studentName} needs help with: "${topic}". 
      Provide a concise, 1-2 sentence hint or guiding question for the teacher to ask the student. 
      Do not solve the problem completely, just provide pedagogical guidance.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Low latency preferred for UI responsiveness
      }
    });

    return response.text || "No suggestion available.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Unable to generate AI suggestion at this time.";
  }
};

export const summarizeQueue = async (topics: string[]): Promise<string> => {
  if (!apiKey || topics.length === 0) return "";

  try {
    const list = topics.map(t => `- ${t}`).join('\n');
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Analyze these student help requests and summarize the common themes in one short sentence:\n${list}`,
    });
    return response.text || "";
  } catch (error) {
    console.error(error);
    return "";
  }
};
