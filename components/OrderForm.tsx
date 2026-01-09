
import React, { useState } from 'react';
import { Product } from '../types';

interface OrderFormProps {
  cart: { product: Product; quantity: number }[];
  onSubmit: (data: { name: string; phone: string; address: string }) => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ cart, onSubmit }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const total = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone && formData.address) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border border-purple-100 shadow-lg">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-purple-900 mb-1">الاسم الكامل</label>
          <input 
            type="text" 
            className="w-full border border-purple-100 rounded-xl px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none" 
            placeholder="مثال: محمد علي"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-purple-900 mb-1">رقم الهاتف</label>
          <input 
            type="tel" 
            className="w-full border border-purple-100 rounded-xl px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none" 
            placeholder="066XXXXXXXX"
            value={formData.phone}
            onChange={e => setFormData({ ...formData, phone: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-purple-900 mb-1">العنوان بالتفصيل</label>
          <textarea 
            className="w-full border border-purple-100 rounded-xl px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none h-24" 
            placeholder="الولاية، البلدية، اسم الشارع..."
            value={formData.address}
            onChange={e => setFormData({ ...formData, address: e.target.value })}
            required
          ></textarea>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-purple-50">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-bold text-gray-700">المجموع الإجمالي:</span>
          <span className="text-2xl font-bold text-purple-700">{total} دج</span>
        </div>
        <button 
          type="submit"
          className="w-full bg-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-purple-700 transition-all shadow-lg active:scale-95"
        >
          تثبيت الطلب الآن
        </button>
      </div>
    </form>
  );
};

export default OrderForm;
