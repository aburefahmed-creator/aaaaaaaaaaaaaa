import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const data = [
  { name: 'Jan', gdp: 2.1, inflation: 4.5 },
  { name: 'Feb', gdp: 2.3, inflation: 4.2 },
  { name: 'Mar', gdp: 2.0, inflation: 3.8 },
  { name: 'Apr', gdp: 2.4, inflation: 3.5 },
  { name: 'May', gdp: 2.6, inflation: 3.2 },
  { name: 'Jun', gdp: 2.5, inflation: 3.0 },
];

const indicators = [
  { name: 'GDP Growth', value: '2.5%', change: 0.1, trend: 'up', desc: 'Annualized rate' },
  { name: 'CPI Inflation', value: '3.0%', change: -0.2, trend: 'down', desc: 'Year-over-year' },
  { name: 'Unemployment', value: '3.8%', change: 0, trend: 'neutral', desc: 'U3 Rate' },
  { name: 'Fed Funds Rate', value: '5.25%', change: 0, trend: 'neutral', desc: 'Target range upper bound' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 pb-12">
      <header>
        <h1 className="text-3xl font-serif italic mb-2">Global Economic Summary</h1>
        <p className="text-[#1A1A1A]/60 max-w-2xl">
          Real-time tracking of mission-critical economic indicators and policy signals.
        </p>
      </header>

      {/* Grid of Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {indicators.map((indicator, i) => (
          <motion.div
            key={indicator.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-white border border-[#1A1A1A]/10 rounded-sm hover:border-[#1A1A1A]/30 transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#1A1A1A]/40">
                {indicator.name}
              </span>
              {indicator.trend === 'up' ? (
                <TrendingUp className="w-4 h-4 text-emerald-500" />
              ) : indicator.trend === 'down' ? (
                <TrendingDown className="w-4 h-4 text-rose-500" />
              ) : (
                <Minus className="w-4 h-4 text-amber-500" />
              )}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-mono tracking-tighter">{indicator.value}</span>
              <span className={cn(
                "text-xs font-medium",
                indicator.change > 0 ? "text-emerald-600" : indicator.change < 0 ? "text-rose-600" : "text-[#1A1A1A]/40"
              )}>
                {indicator.change >= 0 ? '+' : ''}{indicator.change}%
              </span>
            </div>
            <p className="text-[10px] text-[#1A1A1A]/40 mt-4 leading-relaxed italic">
              {indicator.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-[#1A1A1A]/10 p-8 rounded-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-serif italic text-xl">Macro Convergence</h3>
              <p className="text-xs text-[#1A1A1A]/40 font-mono mt-1">GDP GROWTH VS CPI INFLATION (%)</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-mono tracking-widest text-[#1A1A1A]/60">
              <div className="flex items-center gap-1.5 text-blue-600">
                <div className="w-2 h-2 rounded-full bg-blue-600" />
                GDP
              </div>
              <div className="flex items-center gap-1.5 text-orange-600">
                <div className="w-2 h-2 rounded-full bg-orange-600" />
                CPI
              </div>
            </div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorGdp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorInf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ea580c" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ea580c" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1A1A1A10" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#1A1A1A60' }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontFamily: 'monospace', fill: '#1A1A1A60' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #1A1A1A10',
                    fontSize: '10px',
                    fontFamily: 'monospace'
                  }} 
                />
                <Area type="monotone" dataKey="gdp" stroke="#2563eb" fillOpacity={1} fill="url(#colorGdp)" strokeWidth={2} />
                <Area type="monotone" dataKey="inflation" stroke="#ea580c" fillOpacity={1} fill="url(#colorInf)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#1A1A1A] text-white p-8 rounded-sm flex flex-col">
          <div className="flex items-center gap-2 mb-6 text-amber-400">
            <Info className="w-4 h-4" />
            <span className="text-[10px] font-mono tracking-widest uppercase">Flash Insight</span>
          </div>
          <h3 className="font-serif italic text-2xl mb-4 leading-snug">
            The Soft Landing Scenario: Can the Fed hold steady?
          </h3>
          <p className="text-white/60 text-sm leading-relaxed mb-8 flex-1">
            Current labor market tightness paired with decelerating CPI suggests a high probability of a "soft landing." However, real rates remain restrictive.
          </p>
          <button className="w-full border border-white/20 hover:bg-white hover:text-[#1A1A1A] py-3 text-xs font-mono tracking-widest uppercase transition-all">
            Read Deep Analysis
          </button>
        </div>
      </div>
    </div>
  );
}
