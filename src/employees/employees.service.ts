import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeesService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateEmployeeDto) {
    const { usuarioId } = dto;
    return this.prisma.employee.create({
      data: { userId: usuarioId },
    });
  }

  findAll() {
    return this.prisma.employee.findMany({
      where: { isActive: true },
      include: { user: { select: { id: true, name: true, email: true } } },
    });
  }

  async findOne(id: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
      include: { user: { select: { id: true, name: true, email: true } } },
    });
    if (!employee) throw new NotFoundException('Empleado no encontrado');
    return employee;
  }

  async update(id: string, dto: UpdateEmployeeDto) {
    const { activo } = dto;
    await this.findOne(id);
    return this.prisma.employee.update({ where: { id }, data: { isActive: activo } });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.employee.delete({ where: { id } });
  }

  assignService(empleadoId: string, servicioId: string) {
    return this.prisma.employeeService.create({ data: { employeeId: empleadoId, serviceId: servicioId } });
  }

  async getEmployeeServices(empleadoId: string) {
    const emp = await this.prisma.employee.findUnique({
      where: { id: empleadoId },
      include: { services: { include: { service: true } } },
    });
    if (!emp) throw new NotFoundException('Empleado no encontrado');
    return emp.services.map((item) => item.service);
  }
}