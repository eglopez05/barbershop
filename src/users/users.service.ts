// src/users/users.service.ts
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateUserDto) {
    const { nombre, email, password } = dto;
    const existe = await this.prisma.user.findUnique({ where: { email } });
    if (existe) throw new BadRequestException('El correo ya está registrado');
    return this.prisma.user.create({
      data: { name: nombre, email, password },
    });
  }

  findAll() {
    return this.prisma.user.findMany({
      include: { userRoles: { include: { role: true } } },
    });
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { userRoles: { include: { role: true } } },
    });
    if (!user) throw new NotFoundException('Usuario no encontrado');
    return user;
  }

  async update(id: string, dto: UpdateUserDto) {
    const { nombre, email, password } = dto;
    await this.findOne(id);
    return this.prisma.user.update({
      where: { id },
      data: {
        name: nombre,
        email,
        password,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.user.delete({ where: { id } });
  }
}