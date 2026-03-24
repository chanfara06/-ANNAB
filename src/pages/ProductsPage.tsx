import React, { useState } from 'react';
import { mockProducts, ProductOpportunity } from '../data/mockData';
import { Video, Search, ShoppingCart, Image, MessageSquare, Bookmark, TrendingUp, Box, Globe, Sparkles, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

export default function ProductsPage() {
  const [isFiltering, setIsFiltering] = useState(false);

  const handleFilter = () => {
    setIsFiltering(!isFiltering);
    toast(isFiltering ? 'Showing all products' : 'Filtering by highest growth', {
      description: isFiltering ? 'Filters cleared.' : 'Showing top 10% fastest growing products.',
    });
  };

  const handleGenerateReport = () => {
    toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
      loading: 'Generating comprehensive market report...',
      success: 'Report generated successfully! Check your downloads.',
      error: 'Failed to generate report.',
    });
  };

  const displayedProducts = isFiltering 
    ? [...mockProducts].sort((a, b) => b.trendVelocity - a.trendVelocity)
    : mockProducts;

  return (
    <div className="p-4 space-y-6">
      <div className="space-y-1">
        <p className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Intelligence Stream</p>
        <h1 className="text-3xl font-black tracking-tight text-white">Winning Products</h1>
      </div>

      <div className="flex gap-3">
        <button 
          onClick={handleFilter}
          className={cn(
            "flex-1 border font-semibold py-3 rounded-xl transition-colors",
            isFiltering 
              ? "bg-orange-500/20 border-orange-500/50 text-orange-400 hover:bg-orange-500/30" 
              : "bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800"
          )}
        >
          {isFiltering ? 'Clear Filters' : 'Filter by Growth'}
        </button>
        <button 
          onClick={handleGenerateReport}
          className="flex-1 bg-orange-500 text-black font-bold py-3 rounded-xl hover:bg-orange-400 transition-colors"
        >
          Generate Report
        </button>
      </div>

      <div className="space-y-4">
        {displayedProducts.map((product, index) => (
          <ProductCard key={product.id} product={product} isFeatured={index === 0 && !isFiltering} />
        ))}
      </div>

      <div className="bg-orange-500/5 border-l-4 border-orange-500 p-5 rounded-r-2xl space-y-3 mt-8">
        <div className="flex items-center gap-2 text-orange-500">
          <Sparkles className="w-5 h-5" />
          <h3 className="font-bold tracking-widest uppercase text-xs">Forge AI Recommendation</h3>
        </div>
        <p className="text-zinc-300 text-sm leading-relaxed">
          The <strong className="text-white">Modular Tech</strong> niche is currently experiencing a "Volume Breakout" with competitor saturation below 15%. Recommend prioritizing inventory for Q4 based on localized TikTok surges in the DACH region.
        </p>
      </div>
    </div>
  );
}

const ProductCard: React.FC<{ product: ProductOpportunity, isFeatured: boolean }> = ({ product, isFeatured }) => {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(!isSaved);
    toast(isSaved ? 'Removed from tracking' : 'Added to tracking', {
      description: `${product.name} has been ${isSaved ? 'removed from' : 'added to'} your watchlist.`,
    });
  };

  const handleDetails = () => {
    toast('Opening detailed view', {
      description: `Loading full data matrix for ${product.name}...`,
    });
  };

  return (
    <div className={cn(
      "rounded-2xl border p-5 relative overflow-hidden",
      isFeatured 
        ? "bg-zinc-900/80 border-zinc-800" 
        : "bg-zinc-950 border-zinc-900"
    )}>
      {/* Background Glow for featured */}
      {isFeatured && (
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-orange-500/10 blur-3xl rounded-full pointer-events-none" />
      )}

      <div className="flex justify-between items-start mb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className={cn(
              "text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider",
              product.confidence === 'High' ? "bg-orange-500/20 text-orange-400" : 
              product.confidence === 'Medium' ? "bg-yellow-500/20 text-yellow-400" : 
              "bg-zinc-500/20 text-zinc-400"
            )}>
              {product.confidence} Confidence
            </span>
          </div>
          <h2 className={cn("font-black tracking-tight text-white", isFeatured ? "text-3xl" : "text-xl")}>
            {product.name}
          </h2>
        </div>
        
        <div className="text-right">
          <p className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-1">Opportunity Score</p>
          <div className="flex items-baseline justify-end gap-1">
            <span className={cn("font-black tracking-tighter", isFeatured ? "text-5xl text-orange-500" : "text-3xl text-orange-500")}>
              {product.opportunityScore}
            </span>
            {isFeatured && <span className="text-xl font-bold text-orange-500/50">/100</span>}
          </div>
        </div>
      </div>

      <p className={cn("text-zinc-400 italic leading-relaxed mb-5", isFeatured ? "text-base" : "text-sm")}>
        "{product.whyItWillSell}"
      </p>

      {/* Signals */}
      <div className="flex flex-wrap gap-2 mb-6">
        {product.signals.map((signal, idx) => (
          <div key={idx} className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5">
            <SignalIcon name={signal.icon} />
            <span className="text-xs font-medium text-zinc-300">{signal.name}</span>
          </div>
        ))}
      </div>

      {/* Actions */}
      {isFeatured ? (
        <div className="space-y-2">
          <button 
            onClick={handleDetails}
            className="w-full bg-orange-500 text-black font-bold py-3 rounded-xl hover:bg-orange-400 transition-colors"
          >
            View Data Detail
          </button>
          <button 
            onClick={handleSave}
            className={cn(
              "w-full flex items-center justify-center gap-2 border font-semibold py-3 rounded-xl transition-colors",
              isSaved 
                ? "bg-orange-500/10 border-orange-500/30 text-orange-400" 
                : "bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800"
            )}
          >
            {isSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            {isSaved ? 'Tracking Active' : 'Save to Track'}
          </button>
        </div>
      ) : (
        <div className="flex gap-2">
          <button 
            onClick={handleDetails}
            className="flex-1 bg-zinc-900 border border-zinc-800 text-white text-sm font-bold py-3 rounded-xl hover:bg-zinc-800 transition-colors tracking-widest uppercase"
          >
            Details
          </button>
          <button 
            onClick={handleSave}
            className={cn(
              "w-12 flex items-center justify-center border rounded-xl transition-colors",
              isSaved 
                ? "bg-orange-500/10 border-orange-500/30 text-orange-400" 
                : "bg-zinc-900 border-zinc-800 text-white hover:bg-zinc-800"
            )}
          >
            {isSaved ? <Check className="w-5 h-5" /> : <span className="text-xl leading-none">+</span>}
          </button>
        </div>
      )}
    </div>
  );
}

function SignalIcon({ name }: { name: string }) {
  const props = { className: "w-3 h-3 text-zinc-400" };
  switch (name) {
    case 'tiktok': return <Video {...props} />;
    case 'google': return <TrendingUp {...props} />;
    case 'amazon': return <ShoppingCart {...props} />;
    case 'pinterest': return <Image {...props} />;
    case 'reddit': return <MessageSquare {...props} />;
    case 'meta': return <Globe {...props} />;
    default: return <Box {...props} />;
  }
}
