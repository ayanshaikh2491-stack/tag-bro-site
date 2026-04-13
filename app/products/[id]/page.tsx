'use client';

import { useEffect, useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${id}`);
      const data = await response.json();
      if (data.product) {
        setProduct(data.product);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching product:', error);
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: id, quantity }),
      });
      if (response.ok) {
        setAddedToCart(true);
        setTimeout(() => setAddedToCart(false), 3000);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  if (loading) {
    return (
      <div className="container py-20">
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-20">
        <h2 className="text-2xl font-bold text-blue-900">Product not found</h2>
      </div>
    );
  }

  return (
    <div className="container py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="relative w-full aspect-[4/3]">
            <Image
              src={product.image || '/placeholder.jpg'}
              alt={product.name}
              fill
              className="object-cover rounded-lg shadow-lg"
              priority
            />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="mb-4">
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold text-blue-900 mt-2">{product.name}</h1>
          </div>

          <p className="text-xl text-orange-600 font-bold mb-6">${product.price}</p>

          <p className="text-slate-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center mb-8">
            <button
              onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
              className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 flex items-center justify-center mr-2"
            >
              -
            </button>
            <span className="w-12 text-center font-semibold">{quantity}</span>
            <button
              onClick={() => setQuantity(prev => prev + 1)}
              className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 flex items-center justify-center ml-2"
            >
              +
            </button>
            <button
              onClick={handleAddToCart}
              className="cta-orange px-8 py-3 ml-4 text-lg font-semibold"
            >
              Add to Cart
            </button>
          </div>

          {addedToCart && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center">
              <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-green-800 font-semibold">
                Added to cart!
                <Link href="/checkout" className="ml-4 text-blue-600 hover:text-blue-800">
                  Go to Checkout
                </Link>
              </p>
            </div>
          )}

          <div className="mt-8 border-t pt-6">
            <div className="flex gap-6 text-sm text-slate-600">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Secure Payment
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Instant Download
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}