import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { InventoryMovementsService } from './inventory-movements.service';
import { CreateScheduleDto } from './dto/create-inventory-movement.dto';

@Controller('schedules')
export class InventoryMovementsController {
  constructor(private readonly schedulesService: InventoryMovementsService) {}

  @Post()
  create(@Body() dto: CreateScheduleDto) {
    return this.schedulesService.create(dto);
  }

  @Get('employee/:employeeId')
  findByEmployee(@Param('employeeId') employeeId: string) {
    return this.schedulesService.findByEmployee(employeeId);
  }
}
