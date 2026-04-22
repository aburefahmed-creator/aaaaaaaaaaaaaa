/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  BarChart3, 
  MessageSquare, 
  TrendingUp, 
  Settings, 
  Menu, 
  X, 
  Globe, 
  PieChart,
  BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import Dashboard from './components/Dashboard';
import EconomistChat from './components/EconomistChat';
import MarketInsights from './components/MarketInsights';

type View = 'dashboard' | 'chat' | 'insights' | 'edu';

export default function App() {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navigation = [
    { id: 'dashboard', label: 'Econ Dash', icon: BarChart3 },
    { id: 'chat', label: 'Ask Econome', icon: MessageSquare },
    { id: 'insights', label: 'Market Insights', icon: TrendingUp },
  ];

  return (
    <div className="flex h-screen bg-[#F8F7F4] text-[#1A1A1A] font-sans selection:bg-[#E2E8F0]">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 260 : 80 }}
        className="relative flex flex-col h-full border-r border-[#1A1A1A]/10 bg-white z-20"
      >
        <div className="flex items-center gap-3 p-6 border-bottom border-[#1A1A1A]/5">
          <div className="w-10 h-10 bg-[#1A1A1A] flex items-center justify-center rounded-sm">
            <Globe className="text-white w-6 h-6" />
          </div>
          {isSidebarOpen && (
            <motion.span 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="text-xl font-serif italic font-semibold tracking-tight"
            >
              Econome
            </motion.span>
          )}
        </div>

        <nav className="flex-1 px-4 mt-6 space-y-2">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as View)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-md transition-all duration-200 group text-sm font-medium",
                activeView === item.id 
                  ? "bg-[#1A1A1A] text-white" 
                  : "hover:bg-[#1A1A1A]/5 text-[#1A1A1A]/70 hover:text-[#1A1A1A]"
              )}
            >
              <item.icon className={cn("w-5 h-5", activeView === item.id ? "text-white" : "group-hover:scale-110 transition-transform")} />
              {isSidebarOpen && <span>{item.label}</span>}
              {activeView === item.id && isSidebarOpen && (
                <motion.div layoutId="indicator" className="ml-auto w-1.5 h-1.5 rounded-full bg-white" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-[#1A1A1A]/5">
          <div className="mb-6 px-3">
            <div className="flex items-center justify-between transition-opacity duration-300">
              {isSidebarOpen && (
                <span className="text-[9px] font-mono tracking-widest text-[#1A1A1A]/40 uppercase">NYSE Status</span>
              )}
              <span className="flex items-center gap-1.5 text-[9px] font-mono text-emerald-500">
                <span className="w-1 h-1 rounded-full bg-emerald-500" />
                OPEN
              </span>
            </div>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-md hover:bg-[#1A1A1A]/5 text-[#1A1A1A]/60 transition-colors"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 mx-auto" />}
            {isSidebarOpen && <span className="text-sm font-medium">Collapse</span>}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-hidden flex flex-col">
        {/* Header Bar - Technical Feel */}
        <header className="h-16 border-b border-[#1A1A1A]/10 bg-white/50 backdrop-blur-md px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#1A1A1A]/40">System Status: Active</span>
            <div className="h-4 w-[1px] bg-[#1A1A1A]/10" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#1A1A1A]/40 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Real-time Analysis Enabled
            </span>
          </div>
          <div className="text-xs font-mono text-[#1A1A1A]/60">
            {new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).toUpperCase()}
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "circOut" }}
              className="h-full"
            >
              {activeView === 'dashboard' && <Dashboard />}
              {activeView === 'chat' && <EconomistChat />}
              {activeView === 'insights' && <MarketInsights />}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
}

