import { NextResponse } from 'next/server';
import { scheduleMediator } from '@/lib/mediator';

export async function GET() {
  try {
    const bands = await scheduleMediator.getAllBands();
    return NextResponse.json(bands);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { name, genre } = await request.json();
    
    if (!name || !genre) {
      return NextResponse.json(
        { error: 'Nombre y género son requeridos' },
        { status: 400 }
      );
    }

    const band = await scheduleMediator.createBand(name, genre);
    return NextResponse.json(band, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
