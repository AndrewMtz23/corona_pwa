import { Schedule, Band } from '@prisma/client';

export interface SimplifiedSchedule {
  id: string;
  bandName: string;
  genre: string;
  time: string;
  duration: string;
  stage: string;
  date: string;
  startTime: Date;
  endTime: Date;
}

export class ScheduleAdapter {
  /**
   * Formatea una fecha a formato legible
   */
  private formatTime(date: Date): string {
    return date.toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  }

  /**
   * Formatea una fecha a formato de fecha corta
   */
  private formatDate(date: Date): string {
    return date.toLocaleDateString('es-MX', {
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
  }

  /**
   * Calcula la duración en minutos entre dos fechas
   */
  private calculateDuration(start: Date, end: Date): string {
    const diffMs = end.getTime() - start.getTime();
    const diffMins = Math.round(diffMs / 60000);
    
    if (diffMins < 60) {
      return `${diffMins} min`;
    }
    
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    
    return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
  }

  /**
   * Transforma un horario de BD a formato simplificado
   */
  adaptSchedule(
    schedule: Schedule & { band: Band }
  ): SimplifiedSchedule {
    const startTime = new Date(schedule.startTime);
    const endTime = new Date(schedule.endTime);

    return {
      id: schedule.id,
      bandName: schedule.band.name,
      genre: schedule.band.genre,
      time: `${this.formatTime(startTime)} - ${this.formatTime(endTime)}`,
      duration: this.calculateDuration(startTime, endTime),
      stage: schedule.stage,
      date: this.formatDate(startTime),
      startTime: startTime,
      endTime: endTime
    };
  }

  /**
   * Transforma un array de horarios
   */
  adaptSchedules(
    schedules: (Schedule & { band: Band })[]
  ): SimplifiedSchedule[] {
    return schedules.map(schedule => this.adaptSchedule(schedule));
  }

  /**
   * Adapta un JSON viejo (migración) al formato nuevo
   * Ejemplo de formato viejo: { banda: "...", inicio: "14:00", fin: "15:00", escenario: "..." }
   */
  adaptLegacySchedule(legacyData: {
    banda: string;
    genero: string;
    inicio: string;
    fin: string;
    escenario: string;
    fecha?: string;
  }): {
    bandName: string;
    genre: string;
    startTime: Date;
    endTime: Date;
    stage: string;
  } {
    const baseDate = legacyData.fecha 
      ? new Date(legacyData.fecha) 
      : new Date();

    // Parsear tiempo "14:00" a Date
    const [startHour, startMin] = legacyData.inicio.split(':').map(Number);
    const [endHour, endMin] = legacyData.fin.split(':').map(Number);

    const startTime = new Date(baseDate);
    startTime.setHours(startHour, startMin, 0, 0);

    const endTime = new Date(baseDate);
    endTime.setHours(endHour, endMin, 0, 0);

    return {
      bandName: legacyData.banda,
      genre: legacyData.genero,
      startTime,
      endTime,
      stage: legacyData.escenario
    };
  }

  /**
   * Agrupa horarios por escenario
   */
  groupByStage(schedules: SimplifiedSchedule[]): Record<string, SimplifiedSchedule[]> {
    return schedules.reduce((acc, schedule) => {
      if (!acc[schedule.stage]) {
        acc[schedule.stage] = [];
      }
      acc[schedule.stage].push(schedule);
      return acc;
    }, {} as Record<string, SimplifiedSchedule[]>);
  }

  /**
   * Filtra horarios que están ocurriendo ahora
   */
  getCurrentSchedules(schedules: SimplifiedSchedule[]): SimplifiedSchedule[] {
    const now = new Date();
    return schedules.filter(schedule => 
      schedule.startTime <= now && schedule.endTime > now
    );
  }

  /**
   * Filtra próximos horarios (que empiezan en las próximas 2 horas)
   */
  getUpcomingSchedules(schedules: SimplifiedSchedule[]): SimplifiedSchedule[] {
    const now = new Date();
    const twoHoursLater = new Date(now.getTime() + 2 * 60 * 60 * 1000);
    
    return schedules.filter(schedule => 
      schedule.startTime > now && schedule.startTime <= twoHoursLater
    );
  }
}

// Singleton
export const scheduleAdapter = new ScheduleAdapter();
