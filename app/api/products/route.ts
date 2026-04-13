import { NextRequest, NextResponse } from 'next/server';

// Mock products database
const mockProducts = [
  {
    id: '1',
    name: 'Premium Logo Template',
    price: 49,
    category: 'Logo Templates',
    description: 'Professional logo template with AI, PSD, and PNG files included. Perfect for modern brands.',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600',
    gallery: [],
    includes: ['AI File', 'PSD File', 'PNG Files', 'Documentation'],
    featured: true,
    downloads: 234,
    fileUrl: '/downloads/logo-template.zip',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Social Media Kit',
    price: 39,
    category: 'Social Media Templates',
    description: 'Complete social media template pack for Instagram, Facebook, and Twitter.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600',
    gallery: [],
    includes: ['100+ Templates', 'Canva Files', 'Instagram Posts', 'Story Templates'],
    featured: true,
    downloads: 456,
    fileUrl: '/downloads/social-media-kit.zip',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Business Card Design',
    price: 29,
    category: 'Business Card Designs',
    description: 'Elegant business card templates in multiple formats.',
    image: 'https://images.unsplash.com/photo-1589827860978-53d2c33cf9c4?w=600',
    gallery: [],
    includes: ['AI File', 'PSD File', 'Print-Ready PDF'],
    featured: false,
    downloads: 189,
    fileUrl: '/downloads/business-card.zip',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Canva Business Bundle',
    price: 59,
    category: 'Canva Templates',
    description: 'Complete business template bundle for Canva. Includes presentations, reports, and more.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600',
    gallery: [],
    includes: ['50+ Templates', 'Canva Links', 'Editable Elements'],
    featured: true,
    downloads: 312,
    fileUrl: '/downloads/canva-bundle.zip',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Minimal Logo Collection',
    price: 35,
    category: 'Logo Templates',
    description: 'Collection of 20 minimal logo templates for modern brands.',
    image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=600',
    gallery: [],
    includes: ['20 Logo Concepts', 'Vector Files', 'Color Variations'],
    featured: false,
    downloads: 567,
    fileUrl: '/downloads/minimal-logo.zip',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '6',
    name: 'Instagram Highlight Icons',
    price: 19,
    category: 'Social Media Templates',
    description: 'Beautiful highlight icons for Instagram profiles.',
    image: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=600',
    gallery: [],
    includes: ['100 Icons', 'PNG Files', 'SVG Files'],
    featured: false,
    downloads: 890,
    fileUrl: '/downloads/highlight-icons.zip',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get('featured') === 'true';
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const id = searchParams.get('id');

    let products = [...mockProducts];

    if (featured) {
      products = products.filter(p => p.featured);
    }

    if (category && category !== 'All') {
      products = products.filter(p => p.category === category);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
      );
    }

    if (id) {
      const product = products.find(p => p.id === id);
      if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
      }
      return NextResponse.json({ product });
    }

    return NextResponse.json({ products });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.name || !body.price || !body.category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const product = {
      id: Math.random().toString(36).substr(2, 9),
      name: body.name,
      price: parseFloat(body.price),
      category: body.category,
      description: body.description || '',
      image: body.image || '/placeholder.jpg',
      gallery: body.gallery || [],
      includes: body.includes || [],
      featured: body.featured || false,
      downloads: 0,
      fileUrl: body.fileUrl || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    mockProducts.push(product);
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}