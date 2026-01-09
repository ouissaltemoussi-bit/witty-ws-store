
/** 
 * معلومات الدفع والاتصال الأساسية - عدل هذه البيانات لتصلك الأموال والرسائل
 */
export const PAYMENT_INFO = {
  BARIDIMOB_RIP: "00799999000123456789", 
  CCP_NUMBER: "1234567",
  CCP_KEY: "89",
  OWNER_NAME: "محمد بن فلان",
  WHATSAPP_NUMBER: "213661234567" 
};

/** 
 * رسوم نشر المنتجات للبائعين
 */
export const LISTING_FEE = 300; 

export const CATEGORIES = [
  { id: 'all', name: 'الكل', icon: '🛍️' },
  { id: 'beauty', name: 'جمال وعناية', icon: '💄', description: 'بشرة، أظافر، رموش ومكياج' },
  { id: 'sweets', name: 'حلويات وتوزيعات', icon: '🧁', description: 'حلويات، مناسبات وتوزيعات' },
  { id: 'home', name: 'كهرومنزلية', icon: '🏠', description: 'أجهزة ومنتجات منزلية' },
  { id: 'fashion', name: 'ملابس وأزياء', icon: '👗', description: 'ملابس لجميع الأنواع' },
  { id: 'others', name: 'أقسام أخرى', icon: '📦', description: 'منتجات متنوعة' }
];

export const MOCK_PRODUCTS = [
  {
    id: '1',
    name: 'سيروم فيتامين C للنضارة',
    price: 3500,
    description: 'سيروم مغذي للبشرة يساعد على تفتيح وتوحيد لون البشرة.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400',
    category: 'beauty'
  },
  {
    id: '2',
    name: 'علبة حلويات بريستيج (12 قطعة)',
    price: 1800,
    description: 'تشكيلة فاخرة من الحلويات التقليدية والعصرية للمناسبات.',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400',
    category: 'sweets'
  },
  {
    id: '3',
    name: 'خلاط كهربائي احترافي',
    price: 9500,
    description: 'خلاط قوي متعدد الاستخدامات للمطبخ الحديث.',
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&q=80&w=400',
    category: 'home'
  },
  {
    id: '4',
    name: 'فستان صيفي عصري',
    price: 5200,
    description: 'فستان أنيق وخفيف مناسب لجميع الأوقات.',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&q=80&w=400',
    category: 'fashion'
  },
  {
    id: '5',
    name: 'مجموعة طلاء أظافر احترافية',
    price: 2400,
    description: 'ألوان جذابة وثبات يدوم طويلاً مع لمعان رائع.',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=400',
    category: 'beauty'
  },
  {
    id: '6',
    name: 'توزيعات حفلات (20 قطعة)',
    price: 4000,
    description: 'توزيعات مميزة مصممة خصيصاً لمناسباتكم السعيدة.',
    image: 'https://images.unsplash.com/photo-1530103862676-fa8c9d3433b7?auto=format&fit=crop&q=80&w=400',
    category: 'sweets'
  }
];
