import { useState, useRef, useEffect } from 'react';
import { Send, User, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { chatWithEconomist } from '../services/geminiService';
import { ChatMessage } from '../types';
import { cn } from '../lib/utils';

const SUGGESTIONS = [
  "Explain modern monetary theory.",
  "What is the impact of rising oil prices on inflation?",
  "How do interest rates affect mortgage payments?",
  "Analyze the current labor market trend."
];

export default function EconomistChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: text };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithEconomist(newMessages);
      setMessages([...newMessages, { role: 'model', content: response || "I'm sorry, I couldn't process that economic request." }]);
    } catch (error) {
      console.error(error);
      setMessages([...newMessages, { role: 'model', content: "An error occurred while analyzing the economic data." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto border-x border-[#1A1A1A]/10 bg-white">
      {/* Chat Header */}
      <div className="p-6 border-b border-[#1A1A1A]/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#1A1A1A] rounded-full flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="text-sm font-serif italic">Econome Consultation</h2>
            <p className="text-[10px] font-mono text-[#1A1A1A]/40 uppercase tracking-tighter">AI Expert Protocol v1.2</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-8 scroll-smooth"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center px-12">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-16 h-16 bg-[#F8F7F4] rounded-full flex items-center justify-center mb-6"
            >
              <Sparkles className="w-8 h-8 text-[#1A1A1A]/20" />
            </motion.div>
            <h3 className="text-xl font-serif italic mb-2">How can I assist your economic strategy today?</h3>
            <p className="text-[#1A1A1A]/40 text-sm mb-8 leading-relaxed">
              I can analyze market trends, explain complex theories, or provide educational frameworks for your financial queries.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(s)}
                  className="flex items-center justify-between p-4 text-left text-xs font-mono border border-[#1A1A1A]/5 hover:border-[#1A1A1A]/20 hover:bg-[#F8F7F4] transition-all group"
                >
                  <span className="flex-1 opacity-70 group-hover:opacity-100">{s}</span>
                  <ArrowRight className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-40 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </button>
              ))}
            </div>
          </div>
        )}

        <AnimatePresence mode="popLayout">
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={cn(
                "flex gap-4",
                m.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1",
                m.role === 'user' ? "bg-blue-50 text-blue-600" : "bg-[#1A1A1A] text-white"
              )}>
                {m.role === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </div>
              <div className={cn(
                "max-w-[80%] rounded-lg px-2 py-1",
                m.role === 'user' ? "bg-blue-50/50" : "bg-transparent"
              )}>
                <div className="markdown-body">
                  <ReactMarkdown>{m.content}</ReactMarkdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="flex gap-4"
          >
            <div className="w-8 h-8 bg-[#1A1A1A] rounded-full flex items-center justify-center animate-pulse">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#1A1A1A]/40 uppercase tracking-widest italic pt-2">
              <Loader2 className="w-3 h-3 animate-spin" />
              Econome is calculating...
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 border-t border-[#1A1A1A]/10 bg-white/80 backdrop-blur-sm">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
          className="relative flex items-center"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your economic query..."
            className="w-full bg-[#F8F7F4] border border-[#1A1A1A]/10 rounded-sm py-4 px-6 pr-14 text-sm focus:outline-none focus:border-[#1A1A1A]/30 transition-all font-sans"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-3 bg-[#1A1A1A] text-white disabled:opacity-20 transition-all hover:scale-105"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </form>
        <p className="text-[9px] text-[#1A1A1A]/30 uppercase font-mono tracking-widest mt-3 text-center">
          Powered by Gemini 3 Flash • Economic Protocol Active
        </p>
      </div>
    </div>
  );
}
