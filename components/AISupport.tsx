
import React, { useState } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { LISTING_FEE, CATEGORIES } from '../constants';

const AISupport: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'أهلاً بك في Witty WS! أنا مساعدك الذكي. يمكنني إرشادك حول أقسامنا المتنوعة (جمال، حلويات، كهرومنزلية، ملابس) أو كيف تبدأ بيع منتجاتك عندنا بـ 300 دج فقط.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `أنت مساعد ذكي لمتجر "Witty WS" في الجزائر. 
          الأقسام المتاحة: 
          ${CATEGORIES.map(c => `- ${c.name}: ${c.description}`).join('\n')}
          
          الخدمات: 
          1. بيع المنتجات مباشرة للزبائن.
          2. خدمة "نشر منتجاتك": يمكن للزبائن عرض سلعهم في متجرنا مقابل رسوم ${LISTING_FEE} دج للمنتج الواحد.
          
          طرق الدفع: بريدي موب و CCP.
          البائعون: لهم الحق في استلام مبالغ مبيعاتهم بانتظام عبر بريدي موب أو CCP.
          
          كن ودوداً، مختصراً، واستخدم لهجة جزائرية محترمة أو عربية بسيطة.`,
        },
      });

      setMessages(prev => [...prev, { role: 'ai', text: response.text || "عذراً، حدث خطأ ما. حاول لاحقاً." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "عذراً، لا يمكنني الاتصال بالخادم الآن." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-50">
      {isOpen ? (
        <div className="bg-white w-80 h-[28rem] rounded-3xl shadow-2xl border border-purple-100 flex flex-col overflow-hidden animate-fadeIn">
          <div className="bg-purple-600 p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <span className="font-bold">مساعد Witty</span>
            </div>
            <button onClick={() => setIsOpen(false)}><X className="w-5 h-5" /></button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-purple-600 text-white shadow-md' : 'bg-purple-50 text-purple-900 border border-purple-100'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-end">
                <div className="bg-purple-50 p-3 rounded-2xl text-sm animate-pulse text-purple-400">يجري التفكير...</div>
              </div>
            )}
          </div>

          <div className="p-3 border-t border-purple-50 flex gap-2 bg-gray-50">
            <input 
              type="text" 
              className="flex-1 bg-white rounded-xl px-3 py-2 text-sm outline-none border border-purple-100 focus:ring-2 focus:ring-purple-500" 
              placeholder="اكتب سؤالك هنا..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} className="bg-purple-600 text-white p-2 rounded-xl hover:bg-purple-700 transition-colors">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-purple-600 text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform flex items-center gap-2"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="hidden md:inline font-bold">مساعدة Witty</span>
        </button>
      )}
    </div>
  );
};

export default AISupport;
