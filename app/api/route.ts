// app/api/test-db/route.ts
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await connectDB();

    // Let's create a test user
    const testUser = await User.create({
      name: "Teddy Admin",
      email: "teddy@globalhands.com",
      password: "123456"
    });

    return NextResponse.json({
      success: true,
      message: "Database connected & test user created!",
      user: testUser
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message
    }, { status: 500 });
  }
}