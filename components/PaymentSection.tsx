
import React, { useState } from 'react';
import { Upload, Smartphone, Landmark, MessageCircle, CheckCircle, Image as ImageIcon, Send } from 'lucide-react';
import { Order, OrderStatus } from '../types';
import { PAYMENT_INFO } from '../constants';

interface PaymentSectionProps {
  orders: Order[];
  onUploadProof: (orderId: string, proof: string) => void;
}

const PaymentSection: React.FC<PaymentSectionProps> = ({ orders, onUploadProof }) => {
  const pendingOrders = orders.filter(o => o.status === OrderStatus.PENDING);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(pendingOrders.length > 0 ? pendingOrders[0].id : null);
  const [tempImage, setTempImage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedOrder || !e.target.files?.[0]) return;
    
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setTempImage(base64);
      onUploadProof(selectedOrder, base64);
    };
    reader.readAsDataURL(file);
  };

  const openWhatsApp = (order: Order) => {
    const message = `السلام عليكم Witty WS،\n\nلقد قمت بدفع مستحقات الطلب رقم: *#${order.id}*\nالمبلغ الإجمالي: *${order.totalAmount} دج*\n\nسأرفق لكم لقطة الشاشة (وصل الدفع) التي رفعتها في التطبيق الآن.`;
    window.open(`https://wa.me/${PAYMENT_INFO.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  if (pendingOrders.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-purple-200 shadow-sm animate-fadeIn">
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-purple-900">لا توجد طلبات معلقة بانتظار الدفع</h3>
        <p className="text-gray-500 mt-2">شكراً لثقتكم بمتجر Witty WS.</p>
      </div>
    );
  }

  const activeOrder = pendingOrders.find(o => o.id === selectedOrder) || pendingOrders[0];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-purple-50 shadow-sm">
        <h3 className="font-bold text-lg mb-4 text-purple-900 flex items-center gap-2">
          <ImageIcon className="w-5 h-5" /> اختيار الطلب للدفع:
        </h3>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {pendingOrders.map(o => (
            <button
              key={o.id}
              onClick={() => { setSelectedOrder(o.id); setTempImage(null); }}
              className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all border ${selectedOrder === o.id ? 'bg-purple-600 text-white border-purple-600 shadow-md' : 'bg-white text-purple-400 border-purple-100 hover:bg-purple-50'}`}
            >
              طلب #{o.id} ({o.totalAmount} دج)
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* بريدي موب */}
        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 p-6 rounded-3xl text-white shadow-lg relative overflow-hidden group">
          <Smartphone className="absolute -bottom-4 -right-4 w-24 h-24 opacity-20 group-hover:scale-110 transition-transform" />
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md"><Smartphone className="w-5 h-5 text-white" /></div>
            <h3 className="font-bold text-lg">بريدي موب (BaridiMob)</h3>
          </div>
          <div className="space-y-2">
            <p className="text-xs text-purple-100 opacity-80 uppercase tracking-wider">رقم RIP الخاص بي لاستقبال مبالغك:</p>
            <p className="font-mono bg-black/20 p-3 rounded-xl border border-white/20 font-bold text-center text-lg break-all select-all cursor-pointer">
              {PAYMENT_INFO.BARIDIMOB_RIP}
            </p>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-xs text-purple-100 opacity-80 mb-1">باسم صاحب المتجر:</p>
              <p className="font-bold">{PAYMENT_INFO.OWNER_NAME}</p>
            </div>
          </div>
        </div>

        {/* CCP */}
        <div className="bg-white p-6 rounded-3xl border border-purple-100 shadow-sm relative overflow-hidden group">
          <Landmark className="absolute -bottom-4 -right-4 w-24 h-24 text-purple-50 group-hover:scale-110 transition-transform" />
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-purple-100 p-2 rounded-lg"><Landmark className="w-5 h-5 text-purple-600" /></div>
            <h3 className="font-bold text-lg text-purple-900">الحساب البريدي (CCP)</h3>
          </div>
          <div className="space-y-2">
            <p className="text-xs text-gray-400">رقم الحساب والمفتاح:</p>
            <p className="font-mono bg-purple-50 p-3 rounded-xl border border-purple-100 font-bold text-center text-lg text-purple-700 select-all cursor-pointer">
              {PAYMENT_INFO.CCP_NUMBER} <span className="text-fuchsia-500">/{PAYMENT_INFO.CCP_KEY}</span>
            </p>
            <div className="mt-4 pt-4 border-t border-purple-50">
              <p className="text-xs text-gray-400 mb-1">باسم صاحب المتجر:</p>
              <p className="font-bold text-purple-900">{PAYMENT_INFO.OWNER_NAME}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-purple-100 shadow-xl text-center">
        <h3 className="text-2xl font-bold mb-2 text-purple-950">تأكيد الدفع ورفع الوصل</h3>
        <p className="text-gray-500 mb-8 max-w-sm mx-auto">ارفع السكرين شوت هنا ثم سنقوم بفتح الواتساب لك لإرساله للمدير</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <label className="cursor-pointer group relative">
            <div className={`flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-2xl transition-all h-full min-h-[160px] ${tempImage ? 'border-green-500 bg-green-50' : 'border-purple-200 hover:border-purple-500 bg-purple-50/50'}`}>
              {tempImage ? (
                <div className="relative w-full h-full flex flex-col items-center">
                  <img src={tempImage} className="h-24 w-24 object-cover rounded-lg mb-2 shadow-md border-2 border-white" alt="Uploaded proof" />
                  <span className="text-green-600 font-bold text-sm">تم حفظ الوصل في التطبيق ✅</span>
                </div>
              ) : (
                <>
                  <Upload className="w-10 h-10 text-purple-300 group-hover:text-purple-500 mb-2 transition-transform group-hover:-translate-y-1" />
                  <span className="font-bold text-purple-600">اختر صورة السكرين شوت</span>
                </>
              )}
              <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            </div>
          </label>

          <div className="flex flex-col gap-3">
            <button 
              onClick={() => openWhatsApp(activeOrder)}
              disabled={!tempImage}
              className={`flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-2xl transition-all h-full ${tempImage ? 'bg-green-600 border-green-600 text-white shadow-lg scale-100 hover:scale-[1.02]' : 'bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed opacity-60'}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <MessageCircle className="w-10 h-10" />
                <Send className="w-5 h-5 animate-bounce" />
              </div>
              <span className="font-bold">إرسال الوصل للمدير</span>
              <p className="text-[10px] mt-1 opacity-80">سيتم فتح محادثة الواتساب لإرسال الصورة</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSection;
