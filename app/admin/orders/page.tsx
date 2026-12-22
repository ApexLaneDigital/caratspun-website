'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Filter, MoreVertical, Eye, RefreshCw } from 'lucide-react';
import { getAllOrders } from '@/lib/orders/queries';
import type { Order } from '@/types/order';

interface DisplayOrder {
  id: string;
  orderNumber: string;
  customer: string;
  email: string;
  date: string;
  total: number;
  status: string;
  items: number;
}

// Default fallback orders for initial preview
const SEED_ORDERS: DisplayOrder[] = [
  { id: '1', orderNumber: 'GC-2026-AB123', customer: 'Riya Sharma', email: 'riya@example.com', date: '2026-08-25', total: 85000, status: 'processing', items: 1 },
  { id: '2', orderNumber: 'GC-2026-CD456', customer: 'Karan Patel', email: 'karan@example.com', date: '2026-08-24', total: 210000, status: 'shipped', items: 2 },
  { id: '3', orderNumber: 'GC-2026-EF789', customer: 'Anjali Desai', email: 'anjali@example.com', date: '2026-08-22', total: 45000, status: 'delivered', items: 1 },
];

export default function AdminOrdersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [orders, setOrders] = useState<DisplayOrder[]>(SEED_ORDERS);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const realOrders = await getAllOrders();
      if (realOrders && realOrders.length > 0) {
        const formatted: DisplayOrder[] = realOrders.map((o: Order) => ({
          id: o.id,
          orderNumber: o.orderNumber,
          customer: (o.shippingAddress?.firstName
            ? `${o.shippingAddress.firstName} ${o.shippingAddress.lastName || ''}`.trim()
            : o.userEmail ? o.userEmail.split('@')[0] : 'Guest') || 'Guest',
          email: o.userEmail || 'guest@caratspun.com',
          date: o.createdAt ? o.createdAt.split('T')[0]! : 'Today',
          total: o.total,
          status: o.status,
          items: o.items?.length || 1,
        }));
        setOrders(formatted);
      }
    } catch (err) {
      console.warn('[admin/orders] Failed to fetch live orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchOrders();
  }, []);

  const filteredOrders = orders.filter(
    (order) =>
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-in fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Orders</h1>
          <p className="text-sm text-gray-500">View and manage customer orders and fulfillment in Firestore.</p>
        </div>

        <button
          onClick={fetchOrders}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium border border-gray-300 rounded-md bg-white hover:bg-gray-50 text-gray-700"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full sm:max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by order number or customer..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            />
          </div>
          <button onClick={() => setSearchTerm('')} className="flex items-center gap-2 text-sm text-gray-600 px-3 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50 w-full sm:w-auto justify-center">
            <Filter size={16} /> Filters
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 font-medium">Order</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Customer</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Total</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{order.orderNumber}</td>
                  <td className="px-6 py-4 text-gray-500">{order.date}</td>
                  <td className="px-6 py-4">
                    <div className="text-gray-900">{order.customer}</div>
                    <div className="text-gray-500 text-xs">{order.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' : 
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'processing' || order.status === 'confirmed' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900 font-medium">₹{order.total.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 text-gray-400">
                      <button onClick={() => router.push(`/account/orders?order=${encodeURIComponent(order.orderNumber)}`)} className="p-1 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" aria-label={`View ${order.orderNumber} details`}>
                        <Eye size={16} />
                      </button>
                      <button onClick={() => setSearchTerm(order.orderNumber)} className="p-1 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors" aria-label={`Search for ${order.orderNumber}`}>
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
