'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();

  // Check if user is authenticated (simplified)
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      router.push('/login');
    }
  }, [router]);

  return (
    <div className="container py-16">
      <h1 className="text-3xl font-bold text-center mb-12 text-blue-900">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Product Management */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 text-blue-900 flex items-center">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            Products
          </h2>
          <p className="text-slate-600 mb-4">Manage your digital product listings</p>
          <div className="space-y-3">
            <Link href="/admin/products" className="block px-4 py-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition text-blue-900 font-semibold">
              View All Products
            </Link>
            <Link href="/admin/products/new" className="block px-4 py-3 bg-white border border-slate-200 rounded-lg hover:border-blue-500 transition text-blue-900 font-semibold">
              Add New Product
            </Link>
          </div>
        </div>

        {/* Orders Management */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 text-blue-900 flex items-center">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12a4 4 0 01-4 4H9a4 4 0 01-4-4L5 9z" />
            </svg>
            Orders
          </h2>
          <p className="text-slate-600 mb-4">Track and manage customer orders</p>
          <Link href="/admin/orders" className="block px-4 py-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition text-blue-900 font-semibold">
            View Orders
          </Link>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 text-blue-900 flex items-center">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Settings
          </h2>
          <Link href="/admin/settings" className="block px-4 py-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition text-blue-900 font-semibold">
            System Settings
          </Link>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold text-blue-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/admin/products/new" className="bg-white border-2 border-blue-500 rounded-lg p-6 text-center hover:bg-blue-50 transition">
            <span className="text-2xl font-bold text-blue-900 block mb-2">+ Add Product</span>
            <span className="text-slate-600">Create new digital product listing</span>
          </Link>
          <Link href="/admin/orders" className="bg-white border-2 border-blue-500 rounded-lg p-6 text-center hover:bg-blue-50 transition">
            <span className="text-2xl font-bold text-blue-900 block mb-2">View Orders</span>
            <span className="text-slate-600">Manage recent customer orders</span>
          </Link>
        </div>
      </div>
    </div>
  );
}