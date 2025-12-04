// app/api/contact/route.ts
import connectDB from '@/lib/mongodb';
import Message from '@/models/Message';
import { NextRequest, NextResponse } from 'next/server';
import { getUser } from '@/lib/auth'; // From earlier (optional for logged-in user)

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const user = await getUser(); // If logged in, attach userId

    const message = await Message.create({
      name: body.name,
      email: body.email,
      message: body.message,
      userId: user?.userId,
    });

    return NextResponse.json({ success: true, message: 'Message sent successfully!' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}