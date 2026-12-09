// src/employees/employees.controller.ts
import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Post()
  create(@Body() dto: CreateEmployeeDto) {
    return this.employeesService.create(dto);
  }

  @Get()
  findAll() {
    return this.employeesService.findAll();
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEmployeeDto) {
    return this.employeesService.update(id, dto);
  }

  @Post(':id/services/:serviceId')
  assignService(@Param('id') id: string, @Param('serviceId') serviceId: string) {
    return this.employeesService.assignService(id, serviceId);
  }

  @Get(':id/services')
  getServices(@Param('id') id: string) {
    return this.employeesService.getEmployeeServices(id);
  }
}