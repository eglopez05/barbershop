// src/inventory-movements/entities/schedule.entity.ts
export class ScheduleEntity {
  id: string;
  employeeId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}