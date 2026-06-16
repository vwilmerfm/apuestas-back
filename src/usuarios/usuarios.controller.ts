import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  HttpException,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('usuarios')
export class UsuariosController {
  constructor(private prisma: PrismaService) {}

  @Get()
  obtenerUsuarios() {
    return this.prisma.usuario.findMany();
  }

  @Post()
  crearUsuario(@Body() body: { nombre: string; pin: string; avatar: string }) {
    return this.prisma.usuario.create({
      data: {
        nombre: body.nombre,
        pin: body.pin,
        avatar: body.avatar,
      },
    });
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id/pin')
  async cambiarPin(
    @Param('id') id: string,
    @Body() body: { pinActual: string; pinNuevo: string },
  ) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id: +id },
    });

    if (!usuario || usuario.pin !== body.pinActual) {
      throw new HttpException(
        'El PIN actual es incorrecto..',
        HttpStatus.UNAUTHORIZED,
      );
    }

    return this.prisma.usuario.update({
      where: { id: +id },
      data: { pin: body.pinNuevo },
    });
  }
}
