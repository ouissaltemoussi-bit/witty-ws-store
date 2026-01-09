
import React, { useState, useEffect } from 'react';
import { ShoppingBag, CreditCard, ClipboardList, Home, Store, Info } from 'lucide-react';
import Header from './components/Header';
import ProductList from './components/ProductList';
import OrderForm from './components/OrderForm';
import PaymentSection from './components/PaymentSection';
import MyOrders from './components/MyOrders';
import SellerSection from './components/SellerSection';
import AISupport from './components/AISupport';
import { Product, Order, OrderStatus } from './types';
import { MOCK_PRODUCTS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'products' | 'payment' | 'orders' | 'seller'>('home');
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const savedOrders = localStorage.getItem('witty_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
    setActiveTab('products');
  };

  const createOrder = (customerData: { name: string; phone: string; address: string }) => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      customerName: customerData.name,
      phone: customerData.phone,
      address: customerData.address,
      items: cart.map(item => ({ productId: item.product.id, quantity: item.quantity, price: item.product.price })),
      totalAmount: cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0),
      status: OrderStatus.PENDING,
      createdAt: Date.now()
    };

    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    localStorage.setItem('witty_orders', JSON.stringify(updatedOrders));
    setCart([]);
    setActiveTab('payment');
  };

  const updateOrderPayment = (orderId: string, proofBase64: string) => {
    const updatedOrders = orders.map(o => o.id === orderId ? { ...o, paymentProof: proofBase64, status: OrderStatus.PAID } : o);
    setOrders(updatedOrders);
    localStorage.setItem('witty_orders', JSON.stringify(updatedOrders));
  };

  return (
    <div className="min-h-screen pb-20 md:pb-0 md:pt-16 bg-purple-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} cartCount={cart.length} />
      
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {activeTab === 'home' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-purple-500 to-fuchsia-600 rounded-3xl p-8 text-white shadow-xl">
              <h1 className="text-4xl font-bold mb-4">Witty WS</h1>
              <p className="text-lg opacity-90 mb-6">ذكاء في التسوق، سرعة في التوصيل، وثقة مطلقة. أهلاً بك في عالم Witty.</p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => setActiveTab('products')}
                  className="bg-white text-purple-700 px-6 py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg"
                >
                  تصفح المنتجات
                </button>
                <button 
                  onClick={() => setActiveTab('seller')}
                  className="bg-purple-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-purple-900 transition-all shadow-lg"
                >
                  انشر منتجك
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <FeatureCard 
                icon={<CreditCard className="w-8 h-8 text-purple-500" />} 
                title="دفع مرن" 
                desc="ادفع عبر بريدي موب أو CCP بكل أمان." 
              />
              <FeatureCard 
                icon={<ShoppingBag className="w-8 h-8 text-fuchsia-500" />} 
                title="توصيل سريع" 
                desc="خدمة توصيل سريعة لجميع الولايات." 
              />
              <FeatureCard 
                icon={<Store className="w-8 h-8 text-indigo-500" />} 
                title="نظام البائعين" 
                desc="انشر منتجاتك الخاصة بـ 2000 دج فقط." 
              />
            </div>

            <div className="mt-8">
              <h2 className="text-2xl font-bold mb-6 text-purple-900">منتجات مختارة</h2>
              <ProductList products={MOCK_PRODUCTS.slice(0, 3)} onAddToCart={addToCart} />
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div className="animate-fadeIn">
            <h2 className="text-2xl font-bold mb-6 text-purple-900">كتالوج المنتجات</h2>
            <ProductList products={MOCK_PRODUCTS} onAddToCart={addToCart} />
            {cart.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold mb-6 text-purple-900">تثبيت الطلب</h2>
                <OrderForm cart={cart} onSubmit={createOrder} />
              </div>
            )}
          </div>
        )}

        {activeTab === 'payment' && (
          <div className="animate-fadeIn">
            <h2 className="text-2xl font-bold mb-6 text-purple-900">قسم الدفع والتأكيد</h2>
            <PaymentSection orders={orders} onUploadProof={updateOrderPayment} />
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="animate-fadeIn">
            <h2 className="text-2xl font-bold mb-6 text-purple-900">طلباتي السابقة</h2>
            <MyOrders orders={orders} />
          </div>
        )}

        {activeTab === 'seller' && (
          <div className="animate-fadeIn">
            <SellerSection />
          </div>
        )}
      </main>

      <AISupport />

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-purple-100 px-4 py-2 flex justify-around md:hidden z-50 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
        <NavButton active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={<Home />} label="الرئيسية" />
        <NavButton active={activeTab === 'products'} onClick={() => setActiveTab('products')} icon={<ShoppingBag />} label="المنتجات" />
        <NavButton active={activeTab === 'seller'} onClick={() => setActiveTab('seller')} icon={<Store />} label="انشر" />
        <NavButton active={activeTab === 'payment'} onClick={() => setActiveTab('payment')} icon={<CreditCard />} label="الدفع" />
        <NavButton active={activeTab === 'orders'} onClick={() => setActiveTab('orders')} icon={<ClipboardList />} label="طلباتي" />
      </nav>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="bg-white p-6 rounded-2xl border border-purple-50 shadow-sm hover:shadow-md transition-shadow">
    <div className="mb-4">{icon}</div>
    <h3 className="text-xl font-bold mb-2 text-purple-900">{title}</h3>
    <p className="text-gray-600 text-sm">{desc}</p>
  </div>
);

const NavButton: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center p-2 rounded-lg transition-colors ${active ? 'text-purple-600' : 'text-gray-400'}`}
  >
    {icon}
    <span className="text-[10px] mt-1 font-bold">{label}</span>
  </button>
);

export default App;
