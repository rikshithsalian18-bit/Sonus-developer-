export type Role = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: number;
  thinking?: string;
  isThinking?: boolean;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: string;
  systemInstruction: string;
  color: string;
}

export interface ChatSession {
  id: string;
  agentId: string;
  messages: Message[];
  title: string;
  updatedAt: number;
}
