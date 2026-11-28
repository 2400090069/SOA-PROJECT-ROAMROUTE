import { NextResponse } from 'next/server';
export async function GET(){return NextResponse.json({ok:true,service:'PS030 Travel Orchestrator',phase:1,mode:'trip planning only',bookingProviderConnected:false});}
