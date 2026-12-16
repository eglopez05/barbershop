import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateServiceDto } from '../services/dto/create-service.dto';
import { UpdateServiceDto } from '../services/dto/update-service.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateServiceDto) {
    const { nombre, duracionMin, precio } = dto;
    return this.prisma.service.create({
      data: {
        name: nombre,
        durationMinutes: duracionMin,
        price: precio,
      },
    });
  }

  findAll() {
    return this.prisma.service.findMany({ where: { isActive: true } });
  }

  async findOne(id: string) {
    const service = await this.prisma.service.findUnique({ where: { id } });
    if (!service) throw new NotFoundException('Servicio no encontrado');
    return service;
  }

  async update(id: string, dto: UpdateServiceDto) {
    const { nombre, duracionMin, precio } = dto;
    await this.findOne(id);
    return this.prisma.service.update({
      where: { id },
      data: {
        name: nombre,
        durationMinutes: duracionMin,
        price: precio,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.service.update({
      where: { id },
      data: { isActive: false },
    });
  }
}