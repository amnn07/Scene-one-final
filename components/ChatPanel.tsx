import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { Send, Sparkles, User, Bot, X, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { refineResumeContent } from '../services/geminiService';

interface ChatPanelProps {
  currentHtml: string;
  suggestions: string[];
  onUpdateHtml: (newHtml: string) => void;
  isMobile: boolean;
}

const ChatPanel: React.FC<ChatPanelProps> = ({ currentHtml, suggestions, onUpdateHtml, isMobile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: 'Hi! I can help you polish your resume. Click a suggestion or type your request below. I can see your live edits too!',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(!isMobile); 
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const updatedHtml = await refineResumeContent(currentHtml, text);
      onUpdateHtml(updatedHtml);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: `Done! I've updated your resume: "${text}".`,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: "Oops, something went wrong updating the resume. Try again?",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  if (isMobile && !isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-brand-purple text-white p-4 rounded-full shadow-2xl hover:bg-brand-purpleDark transition-all animate-scale-in flex items-center gap-2 hover:scale-110"
      >
        <MessageSquare size={24} />
      </button>
    );
  }

  return (
    <div className={`
      flex flex-col bg-white dark:bg-gray-800 border-l border-gray-100 dark:border-gray-700 shadow-2xl
      ${isMobile 
        ? 'fixed bottom-0 left-0 right-0 h-[60vh] z-50 rounded-t-[2rem] border-t' 
        : 'w-full lg:w-96 h-full rounded-[2rem] border border-gray-100 dark:border-gray-700 ml-4'}
      transition-all duration-300 animate-slide-in-right overflow-hidden
    `}>
      {/* Header */}
      <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-brand-purple/5 dark:bg-brand-purple/10 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="bg-brand-purple p-2 rounded-full text-white shadow-lg shadow-brand-purple/30">
            <Sparkles size={18} />
          </div>
          <div>
            <h3 className="font-bold text-brand-dark dark:text-white text-base">AI Editor</h3>
            <p className="text-xs text-brand-purple font-bold flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Online
            </p>
          </div>
        </div>
        {isMobile && (
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
            <ChevronDown size={24} />
          </button>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 custom-scrollbar bg-ivory dark:bg-gray-900/50 font-body">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-fade-in-up`}
          >
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-auto mb-1 shadow-sm
              ${msg.role === 'user' ? 'bg-brand-dark text-white' : 'bg-brand-purple text-white'}
            `}>
              {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>
            <div className={`
              max-w-[85%] p-4 text-sm leading-relaxed shadow-sm
              ${msg.role === 'user' 
                ? 'bg-brand-dark text-white rounded-2xl rounded-br-sm' 
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-100 dark:border-gray-600 rounded-2xl rounded-bl-sm'}
            `}>
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 animate-fade-in">
             <div className="w-8 h-8 rounded-full bg-brand-purple text-white flex items-center justify-center flex-shrink-0 mt-auto mb-1">
              <Bot size={14} />
            </div>
            <div className="bg-white dark:bg-gray-700 border border-gray-100 dark:border-gray-600 p-4 rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-purple/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-brand-purple/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-brand-purple/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="px-5 py-3 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 overflow-x-auto whitespace-nowrap custom-scrollbar">
          <div className="flex gap-2">
            {suggestions.map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(suggestion)}
                disabled={isLoading}
                className="inline-flex items-center px-4 py-2 rounded-full border border-brand-purple/20 bg-brand-purple/5 text-brand-purple dark:text-brand-purpleLight text-xs font-bold hover:bg-brand-purple hover:text-white transition-all transform hover:scale-105 disabled:opacity-50"
              >
                <Sparkles size={12} className="mr-1" />
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700">
        <div className="relative flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your changes..."
            disabled={isLoading}
            className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 border-0 rounded-full px-5 py-3 text-sm focus:ring-2 focus:ring-brand-purple focus:bg-white dark:focus:bg-gray-600 transition-all disabled:opacity-60"
          />
          <button
            onClick={() => handleSend(input)}
            disabled={!input.trim() || isLoading}
            className="bg-brand-dark text-white p-3 rounded-full hover:bg-black disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:scale-110"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;