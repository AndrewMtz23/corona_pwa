import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface CreateScheduleInput {
  bandId: string;
  startTime: Date;
  endTime: Date;
  stage: string;
}

export class ScheduleMediator {
  /**
   * Valida si existe traslape (overlap) en el mismo escenario
   */
  private async hasOverlap(
    stage: string,
    startTime: Date,
    endTime: Date,
    excludeId?: string
  ): Promise<boolean> {
    const overlappingSchedules = await prisma.schedule.findMany({
      where: {
        stage,
        id: excludeId ? { not: excludeId } : undefined,
        OR: [
          // El nuevo evento empieza durante uno existente
          {
            AND: [
              { startTime: { lte: startTime } },
              { endTime: { gt: startTime } }
            ]
          },
          // El nuevo evento termina durante uno existente
          {
            AND: [
              { startTime: { lt: endTime } },
              { endTime: { gte: endTime } }
            ]
          },
          // El nuevo evento contiene completamente a uno existente
          {
            AND: [
              { startTime: { gte: startTime } },
              { endTime: { lte: endTime } }
            ]
          }
        ]
      }
    });

    return overlappingSchedules.length > 0;
  }

  /**
   * Crea un horario validando traslapes primero
   */
  async createSchedule(input: CreateScheduleInput) {
    // Validación de fechas
    if (input.startTime >= input.endTime) {
      throw new Error('La hora de inicio debe ser anterior a la hora de fin');
    }

    // Validación de traslapes
    const hasOverlap = await this.hasOverlap(
      input.stage,
      input.startTime,
      input.endTime
    );

    if (hasOverlap) {
      throw new Error(
        `Ya existe un horario en el escenario "${input.stage}" que se traslapa con este horario`
      );
    }

    // Si todo está bien, crear el horario
    return await prisma.schedule.create({
      data: {
        bandId: input.bandId,
        startTime: input.startTime,
        endTime: input.endTime,
        stage: input.stage
      },
      include: {
        band: true
      }
    });
  }

  /**
   * Actualiza un horario validando traslapes
   */
  async updateSchedule(
    id: string,
    input: Partial<CreateScheduleInput>
  ) {
    const existing = await prisma.schedule.findUnique({
      where: { id }
    });

    if (!existing) {
      throw new Error('Horario no encontrado');
    }

    const startTime = input.startTime || existing.startTime;
    const endTime = input.endTime || existing.endTime;
    const stage = input.stage || existing.stage;

    if (startTime >= endTime) {
      throw new Error('La hora de inicio debe ser anterior a la hora de fin');
    }

    const hasOverlap = await this.hasOverlap(
      stage,
      startTime,
      endTime,
      id // Excluir el registro actual
    );

    if (hasOverlap) {
      throw new Error(
        `Ya existe un horario en el escenario "${stage}" que se traslapa con este horario`
      );
    }

    return await prisma.schedule.update({
      where: { id },
      data: input,
      include: {
        band: true
      }
    });
  }

  /**
   * Elimina un horario
   */
  async deleteSchedule(id: string) {
    return await prisma.schedule.delete({
      where: { id }
    });
  }

  /**
   * Obtiene todos los horarios con sus bandas
   */
  async getAllSchedules() {
    return await prisma.schedule.findMany({
      include: {
        band: true
      },
      orderBy: [
        { stage: 'asc' },
        { startTime: 'asc' }
      ]
    });
  }

  /**
   * Obtiene todas las bandas
   */
  async getAllBands() {
    return await prisma.band.findMany({
      orderBy: { name: 'asc' }
    });
  }

  /**
   * Crea una banda
   */
  async createBand(name: string, genre: string) {
    return await prisma.band.create({
      data: { name, genre }
    });
  }
}

// Singleton
export const scheduleMediator = new ScheduleMediator();
