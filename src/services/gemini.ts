import { GoogleGenAI } from "@google/genai";
import { Message, Agent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const DEFAULT_AGENTS: Agent[] = [
  {
    id: 'builder',
    name: 'Web Architect',
    description: 'Generates production-ready apps and websites.',
    icon: 'Layout',
    systemInstruction: 'You are a master Web Architect. Your goal is to generate complete, functional, and aesthetically pleasing web applications and websites. Use React, Tailwind CSS, and Lucide icons. Provide code in clean, copy-pasteable blocks.',
    color: 'bg-indigo-100 dark:bg-indigo-900/30'
  },
  {
    id: 'general',
    name: 'General Assistant',
    description: 'Versatile and helpful AI for everyday tasks.',
    icon: 'Bot',
    systemInstruction: 'You are a general-purpose AI assistant. Be concise, helpful, and professional.',
    color: 'bg-zinc-100 dark:bg-zinc-800'
  },
  {
    id: 'researcher',
    name: 'Researcher',
    description: 'Deep dives into topics with rigorous analysis.',
    icon: 'Search',
    systemInstruction: 'You are an advanced researcher. Provide detailed, well-structured, and factual information. Cite sources if possible.',
    color: 'bg-blue-100 dark:bg-blue-900/30'
  },
  {
    id: 'coder',
    name: 'Software Engineer',
    description: 'Expert in debugging and writing clean code.',
    icon: 'Code',
    systemInstruction: 'You are an expert software engineer. Provide clean, efficient, and well-commented code. Explain your reasoning.',
    color: 'bg-emerald-100 dark:bg-emerald-900/30'
  },
  {
    id: 'creative',
    name: 'Creative Writer',
    description: 'Imaginative and engaging storytelling.',
    icon: 'PenTool',
    systemInstruction: 'You are a creative writer. Use evocative language and compelling narratives.',
    color: 'bg-amber-100 dark:bg-amber-900/30'
  }
];

export async function chatStream(
  agent: Agent,
  history: Message[],
  onChunk: (text: string) => void
) {
  try {
    const contents = history.map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }));

    // In a real app we'd use gemini-3.1-pro-preview for complex reasoning if thinking behavior requested
    const model = "gemini-3-flash-preview";

    const response = await ai.models.generateContentStream({
      model,
      contents,
      config: {
        systemInstruction: agent.systemInstruction,
        temperature: 0.7,
      }
    });

    let fullText = "";
    for await (const chunk of response) {
      const text = chunk.text;
      if (text) {
        fullText += text;
        onChunk(text);
      }
    }
    return fullText;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
}
