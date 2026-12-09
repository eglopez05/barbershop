import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ServicesService {
  constructor(private readonly prisma: PrismaService) {}

  crearRol(nombre: string, descripcion?: string) {
    return this.prisma.role.create({ data: { name: nombre, description: descripcion } });
  }

  crearPermiso(codigo: string, descripcion?: string) {
    return this.prisma.permission.create({ data: { code: codigo, description: descripcion } });
  }

  asignarRol(usuarioId: string, rolId: string) {
    return this.prisma.userRole.create({ data: { userId: usuarioId, roleId: rolId } });
  }

  asignarPermiso(rolId: string, permisoId: string) {
    return this.prisma.rolePermission.create({ data: { roleId: rolId, permissionId: permisoId } });
  }

  listarRoles() {
    return this.prisma.role.findMany({
      include: { permissions: { include: { permission: true } } },
    });
  }
}