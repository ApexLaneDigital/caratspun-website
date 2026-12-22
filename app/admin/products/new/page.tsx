'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save } from 'lucide-react';

export default function NewProductPage() {
  const router = useRouter();
  return (
    <div className="max-w-2xl space-y-6">
      <Link href="/admin/products" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"><ArrowLeft size={16} /> Back to products</Link>
      <div><h1 className="text-2xl font-semibold text-gray-900">Add Product</h1><p className="mt-1 text-sm text-gray-500">Create a catalogue entry for your storefront.</p></div>
      <form onSubmit={(event) => { event.preventDefault(); router.push('/admin/products'); }} className="space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <label className="block text-sm font-medium text-gray-700">Product name<input required className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2" /></label>
        <label className="block text-sm font-medium text-gray-700">Price<input required type="number" min="0" className="mt-2 w-full rounded-md border border-gray-300 px-3 py-2" /></label>
        <button type="submit" className="inline-flex items-center gap-2 rounded-md bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800"><Save size={16} /> Save Product</button>
      </form>
    </div>
  );
}
