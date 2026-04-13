'use client';

import { useEffect } from 'react';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="container py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-900">About Our Marketplace</h1>
        
        <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
          <p>
            Welcome to Digital Products Store, your premier destination for high-quality digital assets. We specialize in providing professional logo templates, social media kits, business card designs, and Canva templates for entrepreneurs, small businesses, and creative professionals.
          </p>
          
          <p>
            Founded with a passion for design and a commitment to quality, we curate each product in our marketplace to ensure it meets the highest standards of creativity and functionality. Our team works closely with talented designers from around the world to bring you unique, ready-to-use digital assets that help you stand out.
          </p>
          
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Our Mission</h2>
          <p>
            Our mission is to democratize access to professional design resources. We believe every business, regardless of size or budget, deserves access to high-quality branding materials. By offering instant downloads at affordable prices, we make it easy for you to elevate your brand presence without breaking the bank.
          </p>
          
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Why Choose Us?</h2>
          <ul className="list-disc pl-6 space-y-2 text-slate-600">
            <li>Premium quality digital products created by professional designers</li>
            <li>Instant download access after purchase</li>
            <li>Secure payment processing with Razorpay and PayPal</li>
            <li>Lifetime access to purchased products</li>
            <li>Regular addition of new and trending designs</li>
            <li>Responsive customer support team</li>
          </ul>
          
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Our Products</h2>
          <p>
            We offer a wide range of digital products including:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="flex items-center">
              <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Logo Templates (AI, PSD, PNG, SVG)</span>
            </div>
            <div className="flex items-center">
              <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Canva Templates</span>
            </div>
            <div className="flex items-center">
              <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Social Media Templates</span>
            </div>
            <div className="flex items-center">
              <svg className="w-6 h-6 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Business Card Designs</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}