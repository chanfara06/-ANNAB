import React, { useState } from 'react';
import { mockTrends, TrendData } from '../data/mockData';
import { TrendingUp, Activity, Clock, Zap, ArrowUpRight, BarChart3, TrendingDown, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

export default function TrendsPage() {
  const [activeCategory, setActiveCategory] = useState('Tech');
  const [viewMode, setViewMode] = useState<'Live' | 'Archive'>('Live');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
    toast(isSubscribed ? 'Unsubscribed from alerts' : `Subscribed to ${activeCategory} alerts`, {
      description: isSubscribed ? 'You will no longer receive push notifications.' : 'We will notify you when new signals emerge.',
    });
  };

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
    toast(`Filtering by ${cat}`, {
      description: `Loading latest trends in the ${cat} sector.`,
    });
  };

  const handleViewModeClick = (mode: 'Live' | 'Archive') => {
    setViewMode(mode);
    toast(`Switched to ${mode} view`, {
      description: mode === 'Live' ? 'Showing real-time active trends.' : 'Showing historical trend data.',
    });
  };

  // Simple mock filtering based on category to show interactivity
  const displayedTrends = mockTrends.filter(trend => {
    if (activeCategory === 'Tech') return true; // Show all for Tech as it's the default mock data
    // For other categories, just show a subset or shuffle to simulate filtering
    return trend.id === 't2' || trend.id === 't3'; 
  });

  return (
    <div className="p-4 space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Intelligence Engine</p>
        <h1 className="text-4xl font-black tracking-tight text-white leading-none">Trend Explorer</h1>
      </div>

      <div className="flex gap-3 pt-2">
        <button 
          onClick={handleSubscribe}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 border font-semibold py-3 rounded-xl transition-colors",
            isSubscribed 
              ? "bg-orange-500/10 border-orange-500/30 text-orange-400" 
              : "bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800"
          )}
        >
          {isSubscribed ? <Check className="w-4 h-4" /> : <Zap className="w-4 h-4 text-orange-500" />}
          {isSubscribed ? 'Alerts Active' : `Subscribe to ${activeCategory} Alerts`}
        </button>
        <div className="flex bg-zinc-900 border border-zinc-800 rounded-xl p-1">
          <button 
            onClick={() => handleViewModeClick('Live')}
            className={cn(
              "px-4 py-2 text-xs font-bold rounded-lg uppercase tracking-wider transition-colors",
              viewMode === 'Live' ? "bg-orange-500 text-black" : "text-zinc-400 hover:text-white"
            )}
          >
            Live
          </button>
          <button 
            onClick={() => handleViewModeClick('Archive')}
            className={cn(
              "px-4 py-2 text-xs font-bold rounded-lg uppercase tracking-wider transition-colors",
              viewMode === 'Archive' ? "bg-orange-500 text-black" : "text-zinc-400 hover:text-white"
            )}
          >
            Archive
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['Tech', 'Wellness', 'Pets', 'Finance', 'Home'].map(cat => (
          <button 
            key={cat} 
            onClick={() => handleCategoryClick(cat)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors",
              activeCategory === cat ? "bg-orange-500 text-black" : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:bg-zinc-800"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {displayedTrends.length > 0 ? (
          displayedTrends.map((trend, idx) => (
            <TrendCard key={trend.id} trend={trend} isFeatured={idx === 0} />
          ))
        ) : (
          <div className="text-center py-12 text-zinc-500">
            <p>No trends found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

const TrendCard: React.FC<{ trend: TrendData, isFeatured: boolean }> = ({ trend, isFeatured }) => {
  const getStageColor = (stage: string) => {
    switch(stage) {
      case 'Emerging': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'Rising': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'Peak': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'Declining': return 'text-zinc-400 bg-zinc-800 border-zinc-700';
      default: return 'text-zinc-400 bg-zinc-800 border-zinc-700';
    }
  };

  const getStageIcon = (stage: string) => {
    switch(stage) {
      case 'Emerging': return <ArrowUpRight className="w-4 h-4" />;
      case 'Rising': return <TrendingUp className="w-4 h-4" />;
      case 'Peak': return <BarChart3 className="w-4 h-4" />;
      case 'Declining': return <TrendingDown className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  if (isFeatured) {
    return (
      <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 space-y-6">
        <div className="flex items-center gap-3">
          <span className={cn("px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border", getStageColor(trend.stage))}>
            {trend.stage}
          </span>
          <span className="text-xs text-zinc-500 flex items-center gap-1">
            <Activity className="w-3 h-3" /> Verified Signal Source
          </span>
        </div>

        <h2 className="text-5xl font-black tracking-tighter text-white leading-[0.9]">{trend.title}</h2>
        
        <p className="text-zinc-400 text-lg leading-relaxed">{trend.description}</p>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-900">
          <div>
            <p className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-1">Lifespan</p>
            <p className="text-xl font-bold text-white flex items-center gap-2">
              {trend.lifespan}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-1">Confidence</p>
            <p className="text-xl font-bold text-orange-500">{trend.confidence}%</p>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-1">Velocity</p>
            <p className="text-xl font-bold text-white">{trend.velocity}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-1">Impact</p>
            <p className="text-xl font-bold text-white">{trend.impact}</p>
          </div>
        </div>

        {trend.growthDrivers.length > 0 && (
          <div className="pt-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Growth Drivers</h3>
              <TrendingUp className="w-4 h-4 text-zinc-600" />
            </div>
            <div className="space-y-2">
              {trend.growthDrivers.map((driver, i) => (
                <div key={i} className="flex justify-between items-center bg-zinc-900/50 p-3 rounded-xl">
                  <span className="font-mono text-sm text-zinc-300">{driver.name}</span>
                  <span className="font-bold text-orange-500">{driver.growth}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-orange-500 rounded-2xl p-5 mt-4">
          <p className="text-[10px] font-bold tracking-widest text-black/60 uppercase mb-1">Opportunity Score</p>
          <p className="text-6xl font-black text-black tracking-tighter italic">{trend.opportunityScore}</p>
          <p className="text-black/80 text-sm font-medium mt-2 leading-tight">Hyper-growth identified in the North American market segment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 space-y-4">
      <div className="flex justify-between items-start">
        <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border", getStageColor(trend.stage))}>
          {trend.stage}
        </span>
        <div className="text-zinc-500">
          {getStageIcon(trend.stage)}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-white mb-2">{trend.title}</h3>
        <p className="text-sm text-zinc-400 line-clamp-2">{trend.description}</p>
      </div>

      <div className="flex justify-between items-center pt-2 border-t border-zinc-900">
        <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase flex items-center gap-1">
          Lifespan: {trend.lifespan}
        </span>
        <span className="text-[10px] font-bold tracking-widest text-white uppercase">
          {trend.stage === 'Emerging' ? 'Global Focus' : trend.stage === 'Peak' ? 'Standardization' : 'Saturated'}
        </span>
      </div>
    </div>
  );
}
