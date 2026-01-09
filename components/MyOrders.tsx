
import React from 'react';
import { Order, OrderStatus } from '../types';
import { Clock, CheckCircle, Package, Truck } from 'lucide-react';

interface MyOrdersProps {
  orders: Order[];
}

const MyOrders: React.FC<MyOrdersProps> = ({ orders }) => {
  if (orders.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
        <Package className="w-16 h-16 text-gray-200 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-400">لا توجد طلبات حتى الآن</h3>
      </div>
    );
  }

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return <Clock className="w-5 h-5 text-orange-500" />;
      case OrderStatus.PAID: return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case OrderStatus.CONFIRMED: return <Package className="w-5 h-5 text-green-500" />;
      case OrderStatus.SHIPPED: return <Truck className="w-5 h-5 text-indigo-500" />;
    }
  };

  return (
    <div className="space-y-4">
      {[...orders].reverse().map(order => (
        <div key={order.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm text-gray-400">#{order.id}</span>
              <span className="text-xs text-gray-400">• {new Date(order.createdAt).toLocaleDateString('ar-DZ')}</span>
            </div>
            <h4 className="font-bold text-lg">{order.totalAmount} دج</h4>
            <p className="text-sm text-gray-600">{order.items.length} منتجات</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm bg-gray-50 border border-gray-100`}>
              {getStatusIcon(order.status)}
              <span>{order.status}</span>
            </div>
            {order.paymentProof && (
              <div className="w-12 h-12 rounded-lg border border-gray-100 overflow-hidden shadow-sm">
                <img src={order.paymentProof} alt="Proof" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyOrders;
