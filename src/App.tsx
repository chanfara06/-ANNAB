import { useState, ReactNode } from 'react';
import { Search, Bell, ShoppingBag, MessageCircleQuestion, Radio, TrendingUp } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import ProductsPage from './pages/ProductsPage';
import ProblemsPage from './pages/ProblemsPage';
import PredictionsPage from './pages/PredictionsPage';
import TrendsPage from './pages/TrendsPage';
import { cn } from './lib/utils';

type Tab = 'products' | 'problems' | 'predictions' | 'trends';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('products');

  const handleSearch = () => {
    toast('Search functionality coming soon', {
      description: 'The global search index is currently building.',
    });
  };

  const handleNotifications = () => {
    toast('No new notifications', {
      description: 'You are all caught up on your market signals.',
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans flex flex-col">
      <Toaster theme="dark" position="top-center" />
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-zinc-800/50 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-black" strokeWidth={3} />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">TrendForge</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={handleSearch} className="text-zinc-400 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button onClick={handleNotifications} className="text-zinc-400 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24">
        {activeTab === 'products' && <ProductsPage />}
        {activeTab === 'problems' && <ProblemsPage />}
        {activeTab === 'predictions' && <PredictionsPage />}
        {activeTab === 'trends' && <TrendsPage />}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#0a0a0a]/90 backdrop-blur-lg border-t border-zinc-800/50 px-2 py-3 flex justify-around items-center z-50">
        <NavItem 
          icon={<ShoppingBag className="w-5 h-5" />} 
          label="Products" 
          isActive={activeTab === 'products'} 
          onClick={() => setActiveTab('products')} 
        />
        <NavItem 
          icon={<MessageCircleQuestion className="w-5 h-5" />} 
          label="Problems" 
          isActive={activeTab === 'problems'} 
          onClick={() => setActiveTab('problems')} 
        />
        <NavItem 
          icon={<Radio className="w-5 h-5" />} 
          label="Predictions" 
          isActive={activeTab === 'predictions'} 
          onClick={() => setActiveTab('predictions')} 
        />
        <NavItem 
          icon={<TrendingUp className="w-5 h-5" />} 
          label="Trends" 
          isActive={activeTab === 'trends'} 
          onClick={() => setActiveTab('trends')} 
        />
      </nav>
    </div>
  );
}

function NavItem({ icon, label, isActive, onClick }: { icon: ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-1 w-20 transition-colors",
        isActive ? "text-orange-500" : "text-zinc-500 hover:text-zinc-300"
      )}
    >
      {icon}
      <span className="text-[10px] font-semibold tracking-wider uppercase">{label}</span>
    </button>
  );
}
