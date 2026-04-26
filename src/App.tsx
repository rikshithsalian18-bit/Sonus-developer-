import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/Chat/ChatWindow';
import { Agent, Message, ChatSession } from './types';
import { DEFAULT_AGENTS, chatStream } from './services/gemini';

export default function App() {
  const [currentAgentId, setCurrentAgentId] = useState<string>(DEFAULT_AGENTS[0].id);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('sonus_sessions');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSessions(parsed);
        if (parsed.length > 0) {
          setCurrentSessionId(parsed[0].id);
          setCurrentAgentId(parsed[0].agentId);
        }
      } catch (e) {
        console.error("Failed to load sessions", e);
      }
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem('sonus_sessions', JSON.stringify(sessions));
    }
  }, [sessions]);

  const currentAgent = DEFAULT_AGENTS.find(a => a.id === currentAgentId) || DEFAULT_AGENTS[0];
  const currentSession = sessions.find(s => s.id === currentSessionId);

  const handleNewChat = () => {
    const newSession: ChatSession = {
      id: crypto.randomUUID(),
      agentId: currentAgentId,
      messages: [],
      title: '',
      updatedAt: Date.now()
    };
    setSessions([newSession, ...sessions]);
    setCurrentSessionId(newSession.id);
  };

  const handleSelectAgent = (id: string) => {
    setCurrentAgentId(id);
    // If we're in an empty session, update its agent
    if (currentSession && currentSession.messages.length === 0) {
      const updated = sessions.map(s => 
        s.id === currentSessionId ? { ...s, agentId: id } : s
      );
      setSessions(updated);
    } else {
      // Otherwise start a new chat with this agent
      const newSession: ChatSession = {
        id: crypto.randomUUID(),
        agentId: id,
        messages: [],
        title: '',
        updatedAt: Date.now()
      };
      setSessions([newSession, ...sessions]);
      setCurrentSessionId(newSession.id);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    let sessionId = currentSessionId;
    if (!sessionId) {
      const newSession: ChatSession = {
        id: crypto.randomUUID(),
        agentId: currentAgentId,
        messages: [],
        title: '',
        updatedAt: Date.now()
      };
      setSessions([newSession, ...sessions]);
      setCurrentSessionId(newSession.id);
      sessionId = newSession.id;
    }

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: inputValue,
      timestamp: Date.now()
    };

    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;

    const updatedMessages = [...session.messages, userMessage];
    
    // Update session title if first message
    const title = session.messages.length === 0 
      ? inputValue.slice(0, 30) + (inputValue.length > 30 ? '...' : '')
      : session.title;

    setSessions(prev => prev.map(s => 
      s.id === sessionId ? { ...s, messages: updatedMessages, title, updatedAt: Date.now() } : s
    ));

    setInputValue('');
    setIsLoading(true);

    try {
      const assistantMessageId = crypto.randomUUID();
      const assistantMessage: Message = {
        id: assistantMessageId,
        role: 'assistant',
        content: '',
        timestamp: Date.now(),
        isThinking: true
      };

      setSessions(prev => prev.map(s => 
        s.id === sessionId ? { ...s, messages: [...s.messages, assistantMessage] } : s
      ));

      let fullContent = '';
      await chatStream(currentAgent, updatedMessages, (chunk) => {
        fullContent += chunk;
        setSessions(prev => prev.map(s => 
          s.id === sessionId ? {
            ...s,
            messages: s.messages.map(m => 
              m.id === assistantMessageId ? { ...m, content: fullContent, isThinking: false } : m
            )
          } : s
        ));
      });
    } catch (error) {
      console.error("Chat Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden font-sans">
      <Sidebar 
        currentAgentId={currentAgentId}
        onSelectAgent={handleSelectAgent}
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={setCurrentSessionId}
        onNewChat={handleNewChat}
      />
      <main className="flex-1">
        <ChatWindow 
          agent={currentAgent}
          messages={currentSession?.messages || []}
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSend={handleSendMessage}
          isLoading={isLoading}
        />
      </main>
    </div>
  );
}
