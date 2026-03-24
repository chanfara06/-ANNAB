import React, { useState } from 'react';
import { mockPredictions, PredictionData } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, ShieldAlert, Activity, CalendarDays, Zap, Download, Bookmark, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

export default function PredictionsPage() {
  const [isTracking, setIsTracking] = useState(false);

  const handleDownload = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
      loading: 'Preparing forecast data...',
      success: 'Forecast report downloaded successfully.',
      error: 'Failed to download report.',
    });
  };

  const handleTrack = () => {
    setIsTracking(!isTracking);
    toast(isTracking ? 'Signal tracking disabled' : 'Signal tracking enabled', {
      description: isTracking ? 'You will no longer receive alerts for this forecast.' : 'You will be notified of major velocity changes.',
    });
  };

  return (
    <div className="p-4 space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Active Forecast</p>
        <h1 className="text-4xl font-black tracking-tight text-white leading-none">Adaptive Sustainable Logistics</h1>
        <p className="text-zinc-400 text-sm pt-2 leading-relaxed">
          AI predicts a 42% surge in mid-market adoption for carbon-neutral fulfillment chains by late Q4. Current momentum is exceeding historical benchmarks by 2.4x.
        </p>
      </div>

      <div className="flex gap-3 pt-2">
        <button 
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-black font-bold py-3 rounded-xl hover:bg-orange-400 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Report
        </button>
        <button 
          onClick={handleTrack}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 border font-semibold py-3 rounded-xl transition-colors",
            isTracking 
              ? "bg-orange-500/10 border-orange-500/30 text-orange-400" 
              : "bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800"
          )}
        >
          {isTracking ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          {isTracking ? 'Tracking Active' : 'Track Signal'}
        </button>
      </div>

      <div className="space-y-4 pt-4">
        {mockPredictions.map((prediction) => (
          <PredictionCard key={prediction.id} prediction={prediction} />
        ))}
      </div>
    </div>
  );
}

const PredictionCard: React.FC<{ prediction: PredictionData }> = ({ prediction }) => {
  return (
    <div className="space-y-6">
      {/* Score Header */}
      <div className="flex items-center justify-between bg-zinc-900/50 border border-zinc-800 p-5 rounded-2xl">
        <div>
          <p className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-1">Opportunity Score</p>
          <span className="text-6xl font-black text-orange-500 tracking-tighter">{prediction.opportunityScore}</span>
        </div>
        <div className="space-y-2 text-right">
          <div>
            <p className="text-xs text-zinc-500">Confidence</p>
            <p className="font-bold text-orange-400">High ({prediction.confidence}%)</p>
          </div>
          <div>
            <p className="text-xs text-zinc-500">Volatility</p>
            <p className="font-bold text-white">{prediction.volatility}</p>
          </div>
        </div>
      </div>

      {/* Momentum Graph */}
      <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-white text-lg">Trend Momentum</h3>
            <p className="text-xs text-zinc-500">Velocity over last 30 days</p>
          </div>
          <div className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/20 px-2 py-1 rounded">
            <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-bold text-orange-400 uppercase tracking-wider">Live Velocity</span>
          </div>
        </div>
        
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={prediction.momentumData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorVelocity" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="day" stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#52525b" fontSize={10} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                itemStyle={{ color: '#f97316' }}
              />
              <Area type="monotone" dataKey="velocity" stroke="#f97316" strokeWidth={2} fillOpacity={1} fill="url(#colorVelocity)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between text-[10px] font-bold tracking-widest text-zinc-500 uppercase">
          <span>30 Days Ago</span>
          <span>15 Days Ago</span>
          <span className="text-orange-500">Today</span>
        </div>
      </div>

      {/* Seasonality */}
      <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-2xl space-y-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-zinc-400" />
          <div>
            <h3 className="font-bold text-white text-lg">Seasonality</h3>
            <p className="text-xs text-zinc-500">Temporal cycle detection</p>
          </div>
        </div>
        <div className="text-center py-4">
          <span className="text-2xl font-black text-orange-500 uppercase tracking-tight">{prediction.seasonality}</span>
          <p className="text-sm text-zinc-400 mt-2">Historical data suggests a 15% delta increase starting October 12th.</p>
        </div>
        <div className="flex gap-1 h-8">
          <div className="flex-1 bg-zinc-900 rounded-sm" />
          <div className="flex-1 bg-zinc-900 rounded-sm" />
          <div className="flex-1 bg-zinc-800 rounded-sm" />
          <div className="flex-1 bg-orange-500 rounded-sm shadow-[0_0_15px_rgba(249,115,22,0.5)]" />
        </div>
      </div>

      {/* Risks */}
      <div className="grid gap-4">
        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-orange-500" />
            <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Saturation Risk</span>
          </div>
          <h4 className="text-xl font-bold text-white">{prediction.saturationRisk} Risk</h4>
          <p className="text-xs text-zinc-400">12 new market entrants detected this week. Competition is intensifying in the SMB segment.</p>
          <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
            <div className="h-full bg-orange-500 w-2/3" />
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-2xl space-y-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-orange-400" />
            <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase">Trend Decay Risk</span>
          </div>
          <h4 className="text-xl font-bold text-white">{prediction.trendDecayRisk} Risk</h4>
          <p className="text-xs text-zinc-400">Consistent 30-day growth across all signal sources. Sentiment remains highly positive (+0.84).</p>
          <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
            <div className="h-full bg-orange-400 w-1/4" />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pt-4">
        <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5">
          <Activity className="w-3 h-3 text-zinc-400" />
          <span className="text-xs font-medium text-zinc-300">Source: Global APIs</span>
        </div>
        <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5">
          <Zap className="w-3 h-3 text-zinc-400" />
          <span className="text-xs font-medium text-zinc-300">Updated: 2m ago</span>
        </div>
        <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5">
          <ShieldAlert className="w-3 h-3 text-zinc-400" />
          <span className="text-xs font-medium text-zinc-300">Verified AI Signal</span>
        </div>
      </div>
    </div>
  );
}
