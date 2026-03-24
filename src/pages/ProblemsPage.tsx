import React from 'react';
import { mockProblems, ProblemInsight } from '../data/mockData';
import { Zap, ShieldCheck, MessageSquare, TrendingUp, ShoppingCart, AlertTriangle, Database, ShieldAlert } from 'lucide-react';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

export default function ProblemsPage() {
  return (
    <div className="p-4 space-y-6">
      <div className="space-y-1 border-b border-zinc-800 pb-4">
        <h1 className="text-3xl font-black tracking-tight text-white">Problem Solver</h1>
        <p className="text-sm text-zinc-400 font-mono">Surface high-velocity market friction. Where others see pain, we map the forge for your next solution.</p>
      </div>

      <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 px-3 py-2 rounded-lg font-mono text-xs">
        <Zap className="w-4 h-4" />
        <span>Active Signals: 1,248</span>
      </div>

      <div className="space-y-6">
        {mockProblems.map((problem, idx) => {
          if (idx === 0) return <ProblemCard key={problem.id} problem={problem} isFeatured={true} />;
          return null;
        })}
      </div>

      <div className="pt-6">
        <h3 className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-4">Secondary Heatmap</h3>
        <div className="grid gap-4">
          {mockProblems.map((problem, idx) => {
            if (idx === 0) return null;
            return <ProblemCard key={problem.id} problem={problem} isFeatured={false} />;
          })}
        </div>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl space-y-4 mt-8">
        <div className="flex items-center gap-2 text-zinc-400">
          <ShieldCheck className="w-5 h-5" />
          <h3 className="font-bold tracking-widest uppercase text-xs text-white">Paying Customers Found</h3>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black text-white">14.2k</span>
          <span className="text-xs text-zinc-500 uppercase tracking-widest">Verified Purchases</span>
        </div>
        <p className="text-zinc-400 text-sm leading-relaxed">
          Aggregated data from Stripe billing metadata and public SaaS revenue disclosures via Twitter/LinkedIn.
        </p>
        <div className="pt-4 border-t border-zinc-800/50">
          <p className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-2">Competitor Velocity</p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-zinc-300">WorkFocus AI</span>
              <span className="text-sm font-bold text-orange-500">+22%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-zinc-300">AsyncCloud</span>
              <span className="text-sm font-bold text-orange-500">+18%</span>
            </div>
          </div>
        </div>
        <div className="pt-4 border-t border-zinc-800/50">
          <div className="flex items-center gap-2 text-orange-500 mb-2">
            <Zap className="w-4 h-4" />
            <h3 className="font-bold tracking-widest uppercase text-xs">Forge Verdict</h3>
          </div>
          <div className="inline-flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/20 px-2 py-1 rounded text-orange-400 text-xs font-bold mb-2">
            <TrendingUp className="w-3 h-3" />
            Market Gap Detected
          </div>
          <p className="text-zinc-300 text-sm leading-relaxed">
            Current solutions focus on measurement, but no one is automating the intervention layer. High pivot potential.
          </p>
        </div>
      </div>
    </div>
  );
}

const ProblemCard: React.FC<{ problem: ProblemInsight, isFeatured: boolean }> = ({ problem, isFeatured }) => {
  const handleGenerateBlueprint = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 2500)), {
      loading: `Analyzing market gaps for ${problem.title}...`,
      success: 'Solution Blueprint generated! Check your dashboard.',
      error: 'Failed to generate blueprint.',
    });
  };

  const handleViewDetails = () => {
    toast('Opening problem details', {
      description: `Viewing signal data for ${problem.title}.`,
    });
  };

  return (
    <div className={cn(
      "border-l-2 pl-4 py-2 space-y-4",
      isFeatured ? "border-orange-500" : "border-zinc-800"
    )}>
      <div className="flex justify-between items-start">
        <div className="flex items-start gap-3">
          {!isFeatured && (
            <div className="mt-1">
              {problem.id === 'pr2' && <ShoppingCart className="w-5 h-5 text-zinc-500" />}
              {problem.id === 'pr3' && <Database className="w-5 h-5 text-zinc-500" />}
              {problem.id === 'pr4' && <ShieldAlert className="w-5 h-5 text-zinc-500" />}
            </div>
          )}
          <h2 className={cn("font-bold text-white leading-tight", isFeatured ? "text-2xl" : "text-lg")}>
            {problem.title}
          </h2>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">Pain Score</span>
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-zinc-800"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className={cn("transition-all duration-1000", isFeatured ? "text-orange-500" : "text-zinc-400")}
                strokeDasharray={`${problem.painScore}, 100`}
                strokeWidth="3"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className={cn("absolute font-black text-sm", isFeatured ? "text-orange-500" : "text-zinc-300")}>
              {problem.painScore}
            </span>
          </div>
          {isFeatured && (
            <span className="text-[10px] font-bold text-orange-500 mt-1 uppercase tracking-widest">Extreme Signal</span>
          )}
        </div>
      </div>

      {isFeatured && (
        <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Market Validation</span>
            {problem.peoplePaying && (
              <span className="flex items-center gap-1 text-xs font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">
                <ShieldCheck className="w-3 h-3" />
                YES
              </span>
            )}
          </div>
          <ul className="space-y-2">
            {problem.validationSignals.map((sig, i) => (
              <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                <span className="text-orange-500 mt-1">•</span>
                {sig}
              </li>
            ))}
          </ul>
        </div>
      )}

      {isFeatured && (
        <div className="relative w-full h-48 bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800">
          <img 
            src="https://picsum.photos/seed/heatmap/800/400" 
            alt="Heatmap" 
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/50 px-2 py-1 rounded text-[10px] text-zinc-400 font-mono backdrop-blur-sm">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            2.4k Mentions
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-4 flex justify-between items-end">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-black/50 px-2 py-1 rounded backdrop-blur-sm">
              <MessageSquare className="w-3 h-3" />
              <span>{problem.activeThreads} Active Threads</span>
            </div>
            <div className="flex items-center gap-1 text-orange-400 bg-orange-500/10 px-2 py-1 rounded backdrop-blur-sm text-xs font-mono font-bold">
              <TrendingUp className="w-3 h-3" />
              <span>+{problem.weeklyVelocity}% Weekly Velocity</span>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="text-6xl font-black text-white/10 tracking-tighter">Quora</span>
          </div>
        </div>
      )}

      {!isFeatured && (
        <div className="flex items-center gap-4 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-1">
            <MessageSquare className="w-3 h-3" />
            <span>{problem.activeThreads} Active Threads</span>
          </div>
          <div className="flex items-center gap-1 text-orange-400">
            <TrendingUp className="w-3 h-3" />
            <span>+{problem.weeklyVelocity}% Weekly Velocity</span>
          </div>
        </div>
      )}

      {!isFeatured && (
        <p className="text-sm text-zinc-400 line-clamp-2">
          {problem.description}
        </p>
      )}

      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono">Intent:</span>
          <span className={cn(
            "text-xs font-bold px-2 py-0.5 rounded",
            problem.buyingIntent === 'High' ? "bg-orange-500/20 text-orange-400" : "bg-zinc-800 text-zinc-300"
          )}>
            {problem.buyingIntent}
          </span>
        </div>
        
        {isFeatured ? (
          <button 
            onClick={handleGenerateBlueprint}
            className="bg-orange-500 text-black text-xs font-bold px-4 py-2 rounded hover:bg-orange-400 transition-colors uppercase tracking-wider"
          >
            Generate Solution Blueprint
          </button>
        ) : (
          <button 
            onClick={handleViewDetails}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <TrendingUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
