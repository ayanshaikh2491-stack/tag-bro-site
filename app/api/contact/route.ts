import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // In a real application, you would send an email here using Nodemailer or SendGrid
    // For now, we'll just log it and return success
    
    console.log('New contact message received:', {
      name: body.name,
      email: body.email,
      message: body.message,
    });
    
    // Here you would integrate with SendGrid/Nodemailer to send email
    
    return NextResponse.json({ 
      success: true, 
      message: 'Message sent successfully' 
    });
  } catch (error) {
    console.error('Error sending contact message:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}