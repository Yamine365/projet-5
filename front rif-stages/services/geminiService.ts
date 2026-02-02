
import { GoogleGenAI, Type } from "@google/genai";
import { Task } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateConventionDraft = async (internName: string, role: string, dates: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a formal internship convention draft for the RIF Group. 
    Intern Name: ${internName}
    Role: ${role}
    Period: ${dates}
    The text should be professional, in French, and include sections for responsibilities, working hours, and confidentiality.`,
  });
  return response.text;
};

export const generateOnboardingTasks = async (role: string): Promise<Task[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Create a JSON list of 6 onboarding tasks for a new intern in the role of "${role}". 
    Each task should have a title and a category (IT, ADMIN, SOCIAL, or TECHNICAL).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            category: { type: Type.STRING }
          },
          required: ["title", "category"]
        }
      }
    }
  });

  try {
    const rawTasks = JSON.parse(response.text || '[]');
    return rawTasks.map((t: any, index: number) => ({
      id: `task-${index}`,
      title: t.title,
      category: t.category,
      isCompleted: false
    }));
  } catch (e) {
    console.error("Failed to parse AI tasks", e);
    return [];
  }
};

export const generateCompletionCertificate = async (internName: string, role: string, evaluation: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate a final internship certificate (Attestation de stage) for ${internName} who completed a ${role} internship at RIF Group. 
    Evaluation summary: ${evaluation}. 
    Make it look official and congratulatory. Language: French.`,
  });
  return response.text;
};
