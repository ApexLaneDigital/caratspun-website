'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Plus, Filter, MoreVertical, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { CloudinaryImageUploader } from '@/components/admin/CloudinaryImageUploader';

// Mock product list
const MOCK_PRODUCTS = [
  { id: '1', slug: 'aurelia-solitaire-ring', name: 'Aurelia Solitaire Ring', category: 'Rings', price: 85000, stock: 12, status: 'active' },
  { id: '2', slug: 'celeste-diamond-pendant', name: 'Celeste Diamond Pendant', category: 'Necklaces', price: 125000, stock: 5, status: 'active' },
  { id: '3', slug: 'solenne-diamond-bracelet', name: 'Solenne Diamond Bracelet', category: 'Bracelets', price: 210000, stock: 3, status: 'active' },
  { id: '4', slug: 'hera-gold-hoops', name: 'Hera Gold Hoops', category: 'Earrings', price: 45000, stock: 0, status: 'draft' },
];

export default function AdminProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const visibleProducts = products.filter((product) =>
    [product.name, product.category, product.status].join(' ').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-in fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Products</h1>
          <p className="text-sm text-gray-500">Manage your catalogue, pricing, and inventory.</p>
        </div>
        <button onClick={() => router.push('/admin/products/new')} className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2.5 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-2">
          <Plus size={16} /> Add Product
        </button>
      </div>

      <CloudinaryImageUploader />

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="relative w-full sm:max-w-md">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search products..." 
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
                <th className="px-6 py-3 font-medium">Product</th>
                <th className="px-6 py-3 font-medium">Category</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Inventory</th>
                <th className="px-6 py-3 font-medium">Price</th>
                <th className="px-6 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {visibleProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <Link href={`/product/${product.slug}`} className="font-medium text-gray-900 hover:underline">
                      {product.name}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{product.category}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      product.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {product.status === 'active' ? 'Active' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {product.stock > 0 ? (
                      <span className="text-gray-900">{product.stock} in stock</span>
                    ) : (
                      <span className="text-red-600 font-medium">Out of stock</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-900 font-medium">₹{product.price.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 text-gray-400">
                      <button onClick={() => router.push(`/product/${product.slug}`)} className="p-1 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors" aria-label={`View ${product.name}`}>
                        <Edit size={16} />
                      </button>
                      <button onClick={() => setProducts((current) => current.filter((item) => item.id !== product.id))} className="p-1 hover:text-red-600 hover:bg-red-50 rounded transition-colors" aria-label={`Delete ${product.name}`}>
                        <Trash2 size={16} />
                      </button>
                      <button onClick={() => setSearchTerm(product.name)} className="p-1 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors" aria-label={`Search for ${product.name}`}>
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-200 bg-gray-50 flex items-center justify-between text-sm text-gray-500">
          <span>Showing {visibleProducts.length} products</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded bg-white hover:bg-gray-50 disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 border border-gray-300 rounded bg-white hover:bg-gray-50 disabled:opacity-50" disabled>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
