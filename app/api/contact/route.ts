import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'Please fill out all fields.' },
        { status: 400 }
      );
    }

    const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || process.env.WEB3FORMS_ACCESS_KEY;

    if (web3formsKey) {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name,
          email,
          message,
          subject: `Portfolio Contact from ${name}`,
          from_name: 'Fikri Portfolio Contact Form',
        }),
      });

      const data = await response.json();
      if (data.success) {
        return NextResponse.json({
          success: true,
          message: 'Message sent successfully!',
        });
      } else {
        return NextResponse.json(
          { success: false, message: data.message || 'Failed to send message via provider.' },
          { status: 500 }
        );
      }
    }

    // Fallback if no API key is configured yet
    return NextResponse.json({
      success: false,
      fallback: true,
      message: 'No email service key configured yet. Please configure NEXT_PUBLIC_WEB3FORMS_KEY.',
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'An unexpected error occurred while sending.' },
      { status: 500 }
    );
  }
}
