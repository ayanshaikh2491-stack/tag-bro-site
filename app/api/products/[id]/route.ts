import { NextRequest, NextResponse } from 'next/server';

// Mock products database
const mockProducts = [
  { id: '1', name: 'Premium Logo Template', price: 49, category: 'Logo Templates', description: 'Professional logo template with AI, PSD, and PNG files.', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600', includes: ['AI File', 'PSD File', 'PNG Files'], featured: true, downloads: 234, fileUrl: '/downloads/logo-template.zip' },
  { id: '2', name: 'Social Media Kit', price: 39, category: 'Social Media Templates', description: 'Complete social media template pack.', image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600', includes: ['100+ Templates', 'Canva Files'], featured: true, downloads: 456, fileUrl: '/downloads/social-media-kit.zip' },
  { id: '3', name: 'Business Card Design', price: 29, category: 'Business Card Designs', description: 'Elegant business card templates.', image: 'https://images.unsplash.com/photo-1589827860978-53d2c33cf9c4?w=600', includes: ['AI File', 'PSD File', 'Print-Ready PDF'], featured: false, downloads: 189, fileUrl: '/downloads/business-card.zip' },
  { id: '4', name: 'Canva Business Bundle', price: 59, category: 'Canva Templates', description: 'Complete business template bundle.', image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600', includes: ['50+ Templates', 'Canva Links'], featured: true, downloads: 312, fileUrl: '/downloads/canva-bundle.zip' },
  { id: '5', name: 'Minimal Logo Collection', price: 35, category: 'Logo Templates', description: '20 minimal logo templates.', image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=600', includes: ['20 Logo Concepts', 'Vector Files'], featured: false, downloads: 567, fileUrl: '/downloads/minimal-logo.zip' },
  { id: '6', name: 'Instagram Highlight Icons', price: 19, category: 'Social Media Templates', description: 'Beautiful highlight icons.', image: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=600', includes: ['100 Icons', 'PNG Files'], featured: false, downloads: 890, fileUrl: '/downloads/highlight-icons.zip' },
];

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const product = mockProducts.find(p => p.id === id);

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}