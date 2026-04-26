import React from 'react';
import { 
  Bot, 
  Search, 
  Code, 
  PenTool, 
  Plus, 
  MessageSquare, 
  History,
  Settings,
  MoreVertical,
  LogOut,
  Layout,
  Waves
} from 'lucide-react';
import { Agent, ChatSession } from '../types';
import { DEFAULT_AGENTS } from '../services/gemini';
import { motion } from 'motion/react';

const IconMap: Record<string, any> = {
  Bot,
  Search,
  Code,
  PenTool,
  Layout
};

interface SidebarProps {
  currentAgentId: string;
  onSelectAgent: (id: string) => void;
  sessions: ChatSession[];
  currentSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
}

export default function Sidebar({
  currentAgentId,
  onSelectAgent,
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat
}: SidebarProps) {
  return (
    <aside className="w-72 h-screen border-r border-zinc-800 flex flex-col bg-zinc-900">
      {/* Header */}
      <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-950">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
            <Waves size={18} className="text-black" />
          </div>
          <span className="font-serif italic text-xl text-white tracking-tight">Sonus.OS</span>
        </div>
        <button 
          onClick={onNewChat}
          className="p-1.5 rounded-lg border border-zinc-700 hover:border-zinc-500 transition-colors bg-zinc-800 group"
          title="New Chat"
        >
          <Plus size={14} className="text-zinc-400 group-hover:text-zinc-100" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar py-8">
        {/* Agents Section */}
        <div className="px-4 mb-10">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-6 px-3">Capabilities</h3>
          <div className="space-y-1">
            {DEFAULT_AGENTS.map((agent) => {
              const Icon = IconMap[agent.icon] || Bot;
              const isActive = currentAgentId === agent.id;
              
              return (
                <button
                  key={agent.id}
                  onClick={() => onSelectAgent(agent.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                    isActive 
                      ? 'bg-zinc-800 text-white border border-zinc-700' 
                      : 'text-gray-500 hover:text-white border border-transparent'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-white' : 'text-gray-600 group-hover:text-gray-400'} />
                  <span className="text-sm font-medium">{agent.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* History Section */}
        <div className="px-4">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-6 px-3 flex items-center gap-2">
            History
          </h3>
          <div className="space-y-2">
            {sessions.length === 0 ? (
              <p className="text-[10px] text-gray-600 px-3 uppercase tracking-wider italic">No Active Sessions</p>
            ) : (
              sessions.map((session) => (
                <div key={session.id} className="px-1">
                  <button
                    onClick={() => onSelectSession(session.id)}
                    className={`w-full text-left px-3 py-3 rounded-xl text-xs font-medium transition-all truncate border ${
                      currentSessionId === session.id
                        ? 'bg-zinc-800 border-zinc-700 text-white'
                        : 'bg-transparent border-transparent text-gray-500 hover:text-gray-300 hover:bg-zinc-800/30'
                    }`}
                  >
                    {session.title || 'Untitled Session'}
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-zinc-800 bg-zinc-950">
        <div className="bg-gradient-to-br from-indigo-950/20 to-purple-950/20 border border-indigo-900/30 rounded-xl p-4 mb-6">
          <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-1">Open Source Initiative</p>
          <p className="text-[10px] text-gray-500 leading-relaxed">100% Free forever. Contributions welcome on GitHub.</p>
        </div>

        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-500 hover:text-white hover:bg-zinc-900 transition-all text-xs font-medium mb-1">
          <Settings size={14} />
          <span>Configuration</span>
        </button>
        
        <div className="flex items-center justify-between px-3 py-3 rounded-xl bg-zinc-900 border border-zinc-800 mt-2">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[10px] font-bold text-zinc-400">RC</div>
            <span className="text-[11px] font-medium text-gray-400 tracking-tight">Root Context</span>
          </div>
          <motion.div whileHover={{ scale: 1.1 }}>
             <LogOut size={12} className="text-zinc-600 cursor-pointer hover:text-zinc-300" />
          </motion.div>
        </div>
      </div>
    </aside>
  );
}
