import React, { useRef, useEffect } from 'react';
import { Share, Trash2, Copy, Check, Clock, BrainCircuit, Bot, User, Plus, Waves } from 'lucide-react';
import { Message, Agent } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';

interface ChatWindowProps {
  agent: Agent;
  messages: Message[];
  inputValue: string;
  onInputChange: (value: string) => void;
  onSend: () => void;
  isLoading: boolean;
}

export default function ChatWindow({ 
  agent, 
  messages, 
  inputValue, 
  onInputChange, 
  onSend,
  isLoading 
}: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-zinc-950 relative overflow-hidden">
      {/* Top Bar */}
      <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8 bg-zinc-950/80 backdrop-blur-md z-10">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <Waves size={18} className="text-black" />
            </div>
            <h1 className="text-2xl font-serif italic text-white tracking-tight">The Sonus Directory</h1>
          </div>
          <div className="hidden lg:flex items-center gap-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            <span className="text-white border-b border-white pb-1">Directory</span>
            <span className="hover:text-white cursor-pointer transition-colors">Agents</span>
            <span className="hover:text-white cursor-pointer transition-colors">Benchmarks</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="bg-zinc-900 border border-zinc-800 rounded-full px-4 py-1.5 flex items-center gap-3">
            <div className={`w-2 h-2 rounded-full ${isLoading ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></div>
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">
              System {isLoading ? 'Processing' : 'Idle'}
            </span>
          </div>
          <button className="p-2 border border-zinc-800 rounded-lg text-gray-400 hover:text-white hover:bg-zinc-900 transition-all">
            <Share size={14} />
          </button>
        </div>
      </header>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-12 space-y-8 no-scrollbar scroll-smooth"
      >
        <div className="max-w-3xl mx-auto space-y-12">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center mt-20">
              <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-8 animate-pulse-slow">
                <BrainCircuit size={32} className="text-zinc-600" />
              </div>
              <h3 className="text-3xl font-serif italic text-white mb-3">Initialize Intelligence</h3>
              <p className="text-xs text-gray-500 max-w-sm leading-relaxed uppercase tracking-[0.2em] font-medium">
                Curating the most capable open-source weights and architectures.
              </p>
            </div>
          )}

          {messages.map((message, i) => (
            <ChatMessage key={message.id} message={message} isLast={i === messages.length - 1} agent={agent} />
          ))}

          {isLoading && (
            <div className="flex gap-6">
              <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                <Bot size={18} className="text-zinc-600" />
              </div>
              <div className="flex-1 pt-2 space-y-3">
                 <div className="flex items-center gap-3 text-[9px] font-mono text-gray-500 uppercase tracking-[0.3em]">
                  Inference Running
                  <span className="flex gap-1">
                    <span className="w-1 h-1 rounded-full bg-zinc-700 animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1 h-1 rounded-full bg-zinc-700 animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1 h-1 rounded-full bg-zinc-700 animate-bounce"></span>
                  </span>
                </div>
                <div className="w-full h-4 bg-zinc-900/50 rounded-lg animate-pulse"></div>
                <div className="w-2/3 h-4 bg-zinc-900/50 rounded-lg animate-pulse"></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="px-8 pb-4">
        <div className="max-w-3xl mx-auto">
          <div className="relative group border border-zinc-800 focus-within:border-zinc-500 rounded-2xl bg-zinc-900/30 backdrop-blur-xl transition-all shadow-2xl overflow-hidden">
             <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent"></div>
            <textarea
              value={inputValue}
              onChange={(e) => onInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Inject query into the neural engine..."
              rows={1}
              className="w-full bg-transparent border-none focus:ring-0 text-[#E0E0E0] text-sm py-5 px-6 pr-24 resize-none min-h-[64px] placeholder:text-gray-600 font-sans"
            />
            <div className="absolute right-4 bottom-3 flex items-center gap-3">
               <button
                onClick={onSend}
                disabled={!inputValue.trim() || isLoading}
                className="px-4 py-1.5 rounded-lg bg-white text-black text-[10px] font-bold uppercase tracking-wider hover:bg-gray-200 disabled:opacity-20 disabled:cursor-not-allowed transition-all"
              >
                Execute
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar Footer */}
      <footer className="h-10 border-t border-zinc-800 px-6 bg-zinc-950 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-6">
          <span className="text-[9px] text-gray-600 font-mono uppercase tracking-[0.2em]">Context: 128k Tokens</span>
          <span className="text-[9px] text-gray-600 font-mono uppercase tracking-[0.2em]">Weights: Open Source</span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-[9px] text-gray-500 uppercase tracking-[0.2em] font-medium">Sonus.OS v1.0.4 r720</span>
          <div className="flex items-center gap-1.5">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.3)]"></div>
             <span className="text-[9px] text-emerald-500/70 uppercase tracking-[0.2em] font-bold">Network Optimal</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ChatMessage({ message, isLast, agent }: { message: Message, isLast: boolean, agent: Agent }) {
  const isBot = message.role === 'assistant';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex gap-6 ${isBot ? '' : 'flex-row-reverse'}`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
        isBot 
          ? 'bg-zinc-900 border-zinc-800 text-gray-400 group-hover:border-zinc-700' 
          : 'bg-white border-white text-black'
      }`}>
        {isBot ? <Bot size={18} /> : <div className="text-[10px] font-bold">USER</div>}
      </div>
      
      <div className={`flex-1 overflow-hidden space-y-4 pt-1 ${isBot ? '' : 'text-right'}`}>
        <div className={`flex items-center gap-4 mb-2 text-[9px] font-mono text-gray-600 uppercase tracking-[0.25em] ${isBot ? '' : 'justify-end'}`}>
          <span className={isBot ? 'text-gray-400' : 'text-zinc-500'}>
            {isBot ? agent.name : 'Authorized User Session'}
          </span>
          <span className="opacity-30">/</span>
          <span>{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}</span>
        </div>

        {message.thinking && isBot && (
          <div className="bg-zinc-900/20 border border-zinc-800/50 p-4 rounded-xl mb-6 text-[11px] text-gray-500 font-mono leading-relaxed max-w-2xl">
             <div className="flex items-center gap-2 mb-3 opacity-40">
               <BrainCircuit size={10} />
               <span className="uppercase tracking-[0.2em] font-bold">Chain of Thought Process</span>
             </div>
             {message.thinking}
          </div>
        )}

        <div className={`text-[14px] leading-7 font-sans ${isBot ? 'text-gray-300' : 'text-white'}`}>
          <div className="markdown-body">
            <Markdown>{message.content}</Markdown>
          </div>
        </div>
        
        {isBot && (
          <div className="flex items-center gap-6 pt-4">
            <button className="text-[10px] font-bold text-gray-600 hover:text-gray-400 uppercase tracking-widest transition-colors flex items-center gap-1.5 group">
              <Copy size={10} />
              <span>Copy</span>
            </button>
            <button className="text-[10px] font-bold text-gray-600 hover:text-red-900/50 uppercase tracking-widest transition-colors flex items-center gap-1.5 group">
              <Trash2 size={10} />
              <span>Purge</span>
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
