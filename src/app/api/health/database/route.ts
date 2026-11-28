import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const count = await prisma.destination.count();
    return NextResponse.json({ status: 'ok', database: 'connected', destinations: count });
  } catch {
    return NextResponse.json({ status: 'error', database: 'unavailable', message: 'Check DATABASE_URL, PostgreSQL service, and migrations.' }, { status: 503 });
  }
}
