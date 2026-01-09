
import React, { useState } from 'react';
import { Store, CheckCircle, Smartphone, Landmark, MessageCircle, Wallet, ArrowUpCircle, BadgeCheck, Sparkles } from 'lucide-react';
import { PAYMENT_INFO, LISTING_FEE, CATEGORIES } from '../constants';

const SellerSection: React.FC = () => {
  const [balance] = useState(12500); 

  const openWhatsAppPublish = () => {
    const message = `مرحباً Witty WS، أريد نشر منتجاتي في متجركم.\nلقد اطلعت على الرسوم القيمة (*${LISTING_FEE} دج*) وأريد إرسال صور المنتج ووصل الدفع الآن.`;
    window.open(`https://wa.me/${PAYMENT_INFO.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const openWhatsAppWithdraw = () => {
    const message = `مرحباً Witty WS، أنا بائع مسجل في التطبيق وأريد طلب سحب أرباحي.\nرصيدي الحالي: *${balance} دج*.`;
    window.open(`https://wa.me/${PAYMENT_INFO.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* قسم المحفظة */}
      <div className="bg-white p-6 rounded-3xl border border-purple-100 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-purple-100 p-4 rounded-2xl">
            <Wallet className="w-8 h-8 text-purple-600" />
          </div>
          <div>
            <h3 className="text-gray-500 text-sm font-bold">رصيد مبيعاتك القابل للسحب</h3>
            <p className="text-3xl font-black text-purple-900">{balance} <span className="text-lg">دج</span></p>
          </div>
        </div>
        <button 
          onClick={openWhatsAppWithdraw}
          className="flex items-center gap-2 bg-purple-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-purple-700 transition-all shadow-lg active:scale-95"
        >
          <ArrowUpCircle className="w-5 h-5" />
          طلب استلام المبالغ
        </button>
      </div>

      <div className="bg-gradient-to-br from-purple-600 to-fuchsia-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <Store className="absolute -bottom-6 -left-6 w-48 h-48 opacity-10 rotate-12" />
        <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
          <BadgeCheck className="w-8 h-8" />
          نظام المتاجر المتخصصة
        </h2>
        <p className="text-lg opacity-90 max-w-lg">
          سواء كنت تبيع مستحضرات التجميل، حلويات، ملابس، أو أجهزة منزلية؛ Witty WS هو مكانك المثالي.
        </p>
      </div>

      {/* عرض الأقسام المتاحة للنشر */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
          <div key={cat.id} className="bg-white p-3 rounded-2xl border border-purple-50 text-center shadow-sm">
            <span className="text-2xl block mb-1">{cat.icon}</span>
            <span className="text-[10px] font-bold text-purple-900">{cat.name}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-purple-100">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-purple-950">
            <Sparkles className="text-purple-500" />
            تخصص في مجالك
          </h3>
          <ul className="space-y-4 text-gray-600">
            <li className="flex gap-3 items-start text-sm">
              <span className="bg-purple-100 text-purple-600 w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold">1</span>
              <span><strong>عروض الطلب:</strong> قسّم منتجاتك حسب متطلبات الزبائن لسهولة الوصول.</span>
            </li>
            <li className="flex gap-3 items-start text-sm">
              <span className="bg-purple-100 text-purple-600 w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold">2</span>
              <span><strong>تنوع الأقسام:</strong> من العناية بالبشرة إلى الملابس والكهرومنزلية.</span>
            </li>
            <li className="flex gap-3 items-start text-sm">
              <span className="bg-purple-100 text-purple-600 w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-xs font-bold">3</span>
              <span><strong>استلام الأرباح:</strong> نضمن لك حقك في استلام مبالغ مبيعاتك بكل شفافية.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-purple-100 flex flex-col justify-center items-center text-center group">
          <div className="bg-purple-50 p-6 rounded-full mb-4 group-hover:scale-110 transition-transform">
            <MessageCircle className="w-12 h-12 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-purple-950">انشر بـ {LISTING_FEE} دج فقط</h3>
          <p className="text-gray-500 mt-2 mb-6 text-sm">رسوم ثابتة لكل منتج مع دعم فني وعرض احترافي.</p>
          <button 
            onClick={openWhatsAppPublish}
            className="w-full bg-green-600 text-white py-4 rounded-2xl font-bold hover:bg-green-700 transition-all shadow-lg flex items-center justify-center gap-2 active:scale-95"
          >
            <MessageCircle className="w-5 h-5" />
            تواصل للنشر ودفع الـ {LISTING_FEE} دج
          </button>
        </div>
      </div>

      <div className="bg-purple-100/50 p-6 rounded-3xl border border-purple-100 backdrop-blur-sm shadow-inner">
        <h3 className="font-bold text-center mb-6 text-purple-800">بيانات دفع رسوم النشر (بريدي موب / CCP)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl flex items-center gap-4 border border-purple-200 shadow-sm">
            <Smartphone className="text-purple-600 w-8 h-8" />
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-bold">رقم RIP بريدي موب</p>
              <p className="font-mono font-bold text-purple-900 select-all">{PAYMENT_INFO.BARIDIMOB_RIP}</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl flex items-center gap-4 border border-purple-200 shadow-sm">
            <Landmark className="text-purple-600 w-8 h-8" />
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-bold">CCP حساب بريدي</p>
              <p className="font-mono font-bold text-purple-900 select-all">{PAYMENT_INFO.CCP_NUMBER} / {PAYMENT_INFO.CCP_KEY}</p>
            </div>
          </div>
        </div>
        <p className="text-center mt-4 text-xs text-purple-600 font-bold bg-white/50 inline-block px-4 py-2 rounded-full mx-auto w-full">باسم: {PAYMENT_INFO.OWNER_NAME}</p>
      </div>
    </div>
  );
};

export default SellerSection;
