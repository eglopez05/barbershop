// src/services/services.controller.ts
import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ServicesService } from './services.service';

@Controller('rbac')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get('roles')
  getRoles() {
    return this.servicesService.listarRoles();
  }

  @Post('roles')
  createRole(@Body() body: { nombre: string; descripcion?: string }) {
    return this.servicesService.crearRol(body.nombre, body.descripcion);
  }

  @Post('permissions')
  createPermission(@Body() body: { codigo: string; descripcion?: string }) {
    return this.servicesService.crearPermiso(body.codigo, body.descripcion);
  }

  @Post('users/:usuarioId/roles/:rolId')
  assignRole(@Param('usuarioId') usuarioId: string, @Param('rolId') rolId: string) {
    return this.servicesService.asignarRol(usuarioId, rolId);
  }

  @Post('roles/:rolId/permissions/:permisoId')
  assignPermission(@Param('rolId') rolId: string, @Param('permisoId') permisoId: string) {
    return this.servicesService.asignarPermiso(rolId, permisoId);
  }
}