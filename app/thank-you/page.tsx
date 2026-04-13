'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function ThankYouPage({ searchParams }: { searchParams: { order?: string; email?: string } }) {
  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="container py-16">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-8">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-4xl font-bold text-blue-900 mb-4">Thank You for Your Order!</h1>
        <p className="text-xl text-slate-600 mb-8">
          Your order {searchParams.order && <span># {searchParams.order}</span>} has been successfully placed.
          Download links have been sent to your email.
        </p>

        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h3 className="font-semibold text-lg mb-4 text-blue-900">Order Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-600">Order ID</span>
              <span className="font-semibold">{searchParams.order || '---'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Email</span>
              <span className="font-semibold">{searchParams.email || '---'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Date</span>
              <span className="font-semibold">{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg shadow-sm p-6">
          <h3 className="font-semibold text-lg mb-4 text-blue-900">Download Your Products</h3>
          <p className="text-slate-600 mb-4">
            Click the button below to access your purchased digital products.
          </p>
          <Link href="/user/downloads" className="cta-orange inline-flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            Download Products
          </Link>
        </div>

        <div className="mt-12">
          <Link href="/" className="text-blue-600 font-semibold hover:underline">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}