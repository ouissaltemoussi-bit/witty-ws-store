
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export enum OrderStatus {
  PENDING = 'قيد الانتظار',
  PAID = 'تم الدفع',
  CONFIRMED = 'تم التأكيد',
  SHIPPED = 'تم الشحن'
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: { productId: string; quantity: number; price: number }[];
  totalAmount: number;
  status: OrderStatus;
  paymentProof?: string; // Base64 image
  createdAt: number;
}
