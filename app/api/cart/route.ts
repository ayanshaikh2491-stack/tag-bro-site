import { NextRequest, NextResponse } from 'next/server';

// Mock database for cart operations
const mockCarts: Record<string, any> = {};

export async function GET(request: NextRequest) {
  try {
    const session = request.nextUrl?.searchParams.get('session') || 'default';
    const cart = mockCarts[session] || { items: [], subtotal: 0, tax: 0, shipping: 0, total: 0 };
    return NextResponse.json(cart);
  } catch (error) {
    console.error('Error getting cart:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = request.nextUrl?.searchParams.get('session') || 'default';
    const body = await request.json();
    const cart = mockCarts[session] || { items: [], subtotal: 0, tax: 0, shipping: 0, total: 0 };

    const existingItem = cart.items.find((item: any) => item.id === body.productId);

    if (existingItem) {
      existingItem.quantity += body.quantity || 1;
    } else {
      cart.items.push({
        id: body.productId,
        name: body.name || 'Product',
        price: body.price || 29,
        quantity: body.quantity || 1,
        image: body.image || '/placeholder.jpg',
      });
    }

    cart.subtotal = cart.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    cart.tax = cart.subtotal * 0.10;
    cart.shipping = cart.subtotal > 1000 ? 0 : 100;
    cart.total = cart.subtotal + cart.tax + cart.shipping;

    mockCarts[session] = cart;
    return NextResponse.json(cart);
  } catch (error) {
    console.error('Error adding to cart:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = request.nextUrl?.searchParams.get('session') || 'default';
    const body = await request.json();
    const cart = mockCarts[session];

    if (!cart) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 });
    }

    const item = cart.items.find((item: any) => item.id === body.productId);

    if (item) {
      item.quantity = body.quantity;

      if (item.quantity <= 0) {
        cart.items = cart.items.filter((i: any) => i.id !== body.productId);
      }

      cart.subtotal = cart.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
      cart.tax = cart.subtotal * 0.10;
      cart.shipping = cart.subtotal > 1000 ? 0 : 100;
      cart.total = cart.subtotal + cart.tax + cart.shipping;
    }

    return NextResponse.json(cart);
  } catch (error) {
    console.error('Error updating cart:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = request.nextUrl?.searchParams.get('session') || 'default';
    delete mockCarts[session];
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error clearing cart:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}