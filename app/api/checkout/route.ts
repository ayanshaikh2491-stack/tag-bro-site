import { NextRequest, NextResponse } from 'next/server';

// Mock orders storage
const mockOrders: Record<string, any> = {};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.email || !body.name || !body.address || !body.city || !body.country || !body.zipCode) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      email: body.email,
      customerName: body.name,
      address: body.address,
      city: body.city,
      country: body.country,
      zipCode: body.zipCode,
      items: body.items || [],
      subtotal: body.subtotal || 0,
      tax: body.tax || 0,
      shipping: body.shipping || 0,
      total: body.total || 0,
      paymentMethod: body.paymentMethod || 'razorpay',
      status: 'completed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      downloadLinks: (body.items || []).map((item: any) => ({
        id: item.id,
        name: item.name,
        url: `/download/${item.id}`,
      })),
    };

    mockOrders[order.id] = order;

    return NextResponse.json({
      orderId: order.id,
      message: 'Order placed successfully',
      success: true,
      downloadLinks: order.downloadLinks,
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get('id');

    if (orderId && mockOrders[orderId]) {
      return NextResponse.json({ order: mockOrders[orderId] });
    }

    return NextResponse.json({ orders: Object.values(mockOrders) });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}