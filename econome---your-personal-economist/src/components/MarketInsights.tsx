import { useState } from 'react';
import { BookOpen, ArrowRight, Loader2, Target, History, Zap } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';
import { generateEconomicAnalysis } from '../services/geminiService';
import { cn } from '../lib/utils';

const TRENDING_TOPICS = [
  { id: '1', title: 'Quantitative Tightening', icon: Target, category: 'Monetary Policy' },
  { id: '2', title: 'The AI Productivity Paradox', icon: Zap, category: 'Macroeconomics' },
  { id: '3', title: 'Demographic Shifts in EM', icon: History, category: 'Global Markets' },
];

export default function MarketInsights() {
  const [topic, setTopic] = useState('');
  const [report, setReport] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAnalysis = async (t: string) => {
    setIsLoading(true);
    setReport(null);
    try {
      const result = await generateEconomicAnalysis(t);
      setReport(result || "Could not generate report.");
    } catch (error) {
      console.error(error);
      setReport("Failed to generate the analysis.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full space-y-12 pb-12 overflow-y-auto">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-serif italic mb-2">Policy & Market Insights</h1>
          <p className="text-[#1A1A1A]/60 max-w-xl">
            Request institutional-grade deep dives into specific market mechanics and economic theories.
          </p>
        </div>
        
        <div className="flex bg-white border border-[#1A1A1A]/10 p-1 rounded-sm shadow-sm group focus-within:border-[#1A1A1A]/30 transition-all">
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Search topic..."
            className="px-4 py-2 text-sm focus:outline-none w-48 lg:w-64"
          />
          <button 
            onClick={() => fetchAnalysis(topic)}
            disabled={!topic.trim() || isLoading}
            className="bg-[#1A1A1A] text-white px-4 py-2 rounded-sm text-xs font-mono uppercase tracking-widest flex items-center gap-2 hover:bg-[#1A1A1A]/90 transition-colors"
          >
            {isLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Analyze'}
          </button>
        </div>
      </header>

      {/* Featured Grid */}
      {!report && !isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRENDING_TOPICS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
              onClick={() => { setTopic(t.title); fetchAnalysis(t.title); }}
            >
              <div className="p-8 bg-white border border-[#1A1A1A]/10 rounded-sm hover:border-[#1A1A1A] transition-all h-full flex flex-col">
                <div className={cn(
                  "w-12 h-12 bg-[#F8F7F4] rounded-sm flex items-center justify-center mb-6 group-hover:bg-[#1A1A1A] group-hover:text-white transition-colors"
                )}>
                  <t.icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-mono tracking-widest text-[#1A1A1A]/40 uppercase mb-2">
                  {t.category}
                </span>
                <h3 className="font-serif italic text-xl mb-4 group-hover:translate-x-1 transition-transform">{t.title}</h3>
                <div className="mt-auto flex items-center gap-2 text-xs font-mono text-[#1A1A1A]/60 opacity-0 group-hover:opacity-100 transition-all">
                  Read Analysis <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="min-h-[400px] flex flex-col items-center justify-center space-y-6">
          <div className="relative">
            <div className="w-16 h-16 border-2 border-[#1A1A1A]/10 rounded-full animate-ping opacity-20" />
            <Loader2 className="w-8 h-8 animate-spin absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div className="text-center">
            <h3 className="font-serif italic text-xl mb-2">Synthesizing Macro Intelligence</h3>
            <p className="text-xs font-mono text-[#1A1A1A]/40 tracking-widest uppercase">Consulting specialized models...</p>
          </div>
        </div>
      )}

      {/* Report View */}
      <AnimatePresence>
        {report && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto bg-white border border-[#1A1A1A]/10 p-12 rounded-sm shadow-xl relative"
          >
            <button 
              onClick={() => setReport(null)}
              className="absolute top-6 right-6 text-xs font-mono text-[#1A1A1A]/40 hover:text-[#1A1A1A] border-b border-transparent hover:border-[#1A1A1A]/20 pb-1"
            >
              CLOSE REPORT
            </button>
            <div className="markdown-body">
              <ReactMarkdown>{report}</ReactMarkdown>
            </div>
            
            <div className="mt-12 pt-12 border-t border-[#1A1A1A]/5 flex justify-between items-center text-[10px] font-mono text-[#1A1A1A]/30 uppercase tracking-widest">
              <span>Ref: ECON-{Math.floor(Math.random() * 100000)}</span>
              <span>Generated in real-time by Econome System</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!report && !isLoading && (
        <div className="bg-[#1A1A1A]/5 p-12 rounded-sm border border-dashed border-[#1A1A1A]/20 text-center">
          <BookOpen className="w-8 h-8 text-[#1A1A1A]/10 mx-auto mb-4" />
          <h3 className="font-serif italic text-xl mb-2">Knowledge Base Hub</h3>
          <p className="text-sm text-[#1A1A1A]/40 max-w-sm mx-auto">
            Our analysis engine draws from massive historical datasets and current fiscal indicators to build comprehensive profiles.
          </p>
        </div>
      )}
    </div>
  );
}
