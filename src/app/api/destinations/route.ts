import { NextResponse } from 'next/server';
import { destinations } from '@/lib/destinations';
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get('q')?.trim().toLowerCase() ?? '';
  const matches = destinations.filter(d => [d.name,d.state,d.region,...d.highlights].some(x=>x.toLowerCase().includes(q)));
  return NextResponse.json({source:'curated real-world locations',count:matches.length,destinations:matches});
}
