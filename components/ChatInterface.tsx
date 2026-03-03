
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Loader2, Sparkles, ArrowRight, Database, Activity, Scan, Terminal } from 'lucide-react';
import { AnalysisResult, ChatMessage } from '../types';

interface ChatInterfaceProps {
  result: AnalysisResult;
  image: string | null;
  isLive: boolean;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ result, image, isLive }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([]);
  }, [result]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, result]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim() || !process.env.API_KEY) return;
    
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        config: {
            systemInstruction: `You are the Vision Recon spatial interface. Analyze the current entity: ${result.asset}. Hazard: ${result.hazard_level}. Be concise, professional, and technical. Focus on spatial and material properties.`
        }
      });
      const response = await chat.sendMessage({ message: textToSend });
      if (response.text) {
        setMessages(prev => [...prev, { role: 'model', text: response.text }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Signal degradation. Re-establishing spatial link." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full relative bg-white/5">
      <div ref={scrollRef} className="flex-1 overflow-y-auto custom-scrollbar">
        
        <div className="relative w-full h-80 shrink-0 bg-black/40 overflow-hidden border-b border-white/10">
             {isLive ? (
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-[80%] h-[80%] border-2 border-dashed border-white/10 rounded-[2.5rem] animate-pulse"></div>
                    <Scan className="w-16 h-16 text-white/20 absolute" />
                </div>
            ) : (
                <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                    <img src={image || ''} className="w-full h-full object-contain p-12 relative z-0 animate-in zoom-in-110 duration-1000" />
                </>
            )}
            <div className="absolute bottom-8 left-10 z-20 space-y-2">
                <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold border backdrop-blur-xl ${result.category === 'HAZARD' ? 'bg-red-500/20 border-red-500/30 text-red-300' : 'bg-white/10 border-white/20 text-white/80'}`}>
                        {result.category}
                    </span>
                    <span className="text-[10px] text-white/60 font-mono flex items-center gap-2 tracking-widest">
                        <Activity className="w-3 h-3 text-white/40" /> SYNC_STABLE
                    </span>
                </div>
                <h1 className="text-5xl font-bold text-white tracking-tight">{result.asset}</h1>
            </div>
        </div>

        <div className="p-10 space-y-10">
            <div className="space-y-6">
                <div className="flex gap-6 items-start">
                    <div className="flex-1 space-y-4">
                        <h3 className="text-xs font-bold text-white/40 uppercase tracking-[0.3em] flex items-center gap-3">
                            <Sparkles className="w-4 h-4 text-white/60" /> Spatial Analysis
                        </h3>
                        <p className="text-base text-white/90 leading-relaxed font-medium border-l-2 border-white/20 pl-6">
                            {result.description}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 group hover:bg-white/10 transition-all">
                        <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                            <Database className="w-3 h-3" /> Entity Value
                        </div>
                        <div className="text-2xl font-bold text-white">
                             {result.value}
                        </div>
                    </div>
                    <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10 group hover:bg-white/10 transition-all">
                        <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] mb-2">Hazard Profile</div>
                        <div className={`text-2xl font-bold ${result.hazard_level === 'SAFE' ? 'text-white' : 'text-red-400'}`}>
                            {result.hazard_level}
                        </div>
                    </div>
                </div>
            </div>

            {messages.length > 0 && (
                <div className="pt-10 border-t border-white/10 space-y-6">
                    <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">Neural Logs</div>
                    <div className="space-y-4">
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex gap-4 text-sm leading-relaxed ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`px-6 py-4 rounded-[1.5rem] max-w-[85%] shadow-xl ${
                                    msg.role === 'user' 
                                    ? 'bg-white/20 border border-white/30 text-white font-medium' 
                                    : 'bg-white/5 border border-white/10 text-white/80'
                                }`}>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="px-6 py-4 rounded-[1.5rem] bg-white/5 border border-white/10">
                                    <Loader2 className="w-5 h-5 text-white/40 animate-spin" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
      </div>

      <div className="p-6 bg-white/5 backdrop-blur-3xl border-t border-white/10 shrink-0">
        <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-full px-6 py-4 focus-within:bg-white/10 focus-within:border-white/30 transition-all shadow-inner">
            <Terminal className="w-5 h-5 text-white/30" />
            <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Query entity properties..."
                className="flex-1 bg-transparent border-none text-sm text-white placeholder-white/20 focus:outline-none font-medium"
            />
            <button onClick={() => handleSend()} className="spatial-button p-2 text-white hover:bg-white/20">
                <ArrowRight className="w-5 h-5" />
            </button>
        </div>
      </div>
    </div>
  );
};
