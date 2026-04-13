'use client';

import ProductCard from './components/ProductCard';
import Testimonial from './components/Testimonial';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    // Fetch featured products
    fetch('/api/products?featured=true')
      .then(res => res.json())
      .then(data => setFeaturedProducts(data.products));

    // Fetch testimonials
    fetch('/api/testimonials')
      .then(res => res.json())
      .then(data => setTestimonials(data.testimonials));
  }, []);

  return (
    <div className="container">
      {/* Hero Section */}
      <section className="min-h-[80vh] flex items-center justify-center text-center py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-blue-900">
            Premium Digital Products
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed">
            Discover high-quality logo templates, social media kits, and business designs. Instant download, ready to use.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/shop" className="cta-orange text-lg px-8 py-4">
              Browse Products
            </a>
            <a href="/about" className="bg-blue-50 text-blue-700 font-semibold px-8 py-4 rounded-lg hover:bg-blue-100 transition">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-blue-50 rounded-xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(testimonial => (
            <Testimonial key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16">
        <div className="flex flex-wrap justify-center gap-8">
          <div className="trust-badge">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-green-500">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Secure Payment
          </div>
          <div className="trust-badge">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-green-500">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Instant Download
          </div>
          <div className="trust-badge">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-green-500">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            24/7 Support
          </div>
        </div>
      </section>
    </div>
  );
}