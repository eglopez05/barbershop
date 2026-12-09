// src/products/products.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateServiceDto } from '../services/dto/create-service.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateServiceDto) {
    return this.prisma.service.create({
      data: {
        name: dto.nombre,
        durationMinutes: dto.duracionMin,
        price: dto.precio,
      },
    });
  }

  findAll() {
    return this.prisma.service.findMany({ where: { isActive: true } });
  }
}