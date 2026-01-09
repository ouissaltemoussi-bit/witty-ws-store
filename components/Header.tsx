
import React from 'react';
import { ShoppingCart } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, cartCount }) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm border-b border-purple-50 z-40 hidden md:block">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <h1 
            className="text-2xl font-black text-purple-700 cursor-pointer tracking-tighter" 
            onClick={() => setActiveTab('home')}
          >
            WITTY <span className="text-fuchsia-500">WS</span>
          </h1>
          <nav className="flex items-center gap-6">
            <HeaderLink active={activeTab === 'home'} onClick={() => setActiveTab('home')}>الرئيسية</HeaderLink>
            <HeaderLink active={activeTab === 'products'} onClick={() => setActiveTab('products')}>المنتجات</HeaderLink>
            <HeaderLink active={activeTab === 'seller'} onClick={() => setActiveTab('seller')}>نشر منتجاتي</HeaderLink>
            <HeaderLink active={activeTab === 'payment'} onClick={() => setActiveTab('payment')}>الدفع</HeaderLink>
            <HeaderLink active={activeTab === 'orders'} onClick={() => setActiveTab('orders')}>طلباتي</HeaderLink>
          </nav>
        </div>
        <div 
          className="relative cursor-pointer bg-purple-50 p-2 rounded-full hover:bg-purple-100 transition-colors" 
          onClick={() => setActiveTab('products')}
        >
          <ShoppingCart className="w-6 h-6 text-purple-700" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-fuchsia-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm">
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

const HeaderLink: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button 
    onClick={onClick}
    className={`font-bold text-sm transition-colors relative ${active ? 'text-purple-600' : 'text-gray-500 hover:text-purple-500'}`}
  >
    {children}
    {active && <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-purple-600 rounded-full"></span>}
  </button>
);

export default Header;
