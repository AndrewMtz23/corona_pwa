import { NextResponse } from 'next/server';
import { scheduleMediator } from '@/lib/mediator';
import { scheduleAdapter } from '@/lib/adapter';

export async function GET() {
  try {
    // Obtener horarios a través del mediator
    const schedules = await scheduleMediator.getAllSchedules();
    
    // Transformar usando el adapter
    const simplifiedSchedules = scheduleAdapter.adaptSchedules(schedules);
    
    return NextResponse.json(simplifiedSchedules);
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { bandId, startTime, endTime, stage } = await request.json();
    
    if (!bandId || !startTime || !endTime || !stage) {
      return NextResponse.json(
        { error: 'Todos los campos son requeridos' },
        { status: 400 }
      );
    }

    // Crear a través del mediator (valida traslapes)
    const schedule = await scheduleMediator.createSchedule({
      bandId,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      stage
    });

    // Retornar adaptado
    const simplified = scheduleAdapter.adaptSchedule(schedule);
    
    return NextResponse.json(simplified, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 400 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID es requerido' },
        { status: 400 }
      );
    }

    await scheduleMediator.deleteSchedule(id);
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
