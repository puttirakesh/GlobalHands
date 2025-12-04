import { NextResponse } from 'next/server';
import opportunities from '@/app/(pages)/explore/opportunitiesData.json';

export async function GET() {
  return NextResponse.json({ success: true, data: opportunities });
}