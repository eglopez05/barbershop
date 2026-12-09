// src/users/users.service.ts
import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateUserDto) {
    const existe = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existe) throw new BadRequestException('El correo ya está registrado');
    return this.prisma.user.create({
      data: { name: dto.nombre, email: dto.email, password: dto.password },
    });
  }

  findAll() {
    return this.prisma.user.findMany({
      include: { userRoles: { include: { role: true } } },
    });
  }
}