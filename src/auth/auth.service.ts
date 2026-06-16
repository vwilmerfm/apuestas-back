import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async validarLogin(usuarioId: number, pin: string) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id: usuarioId },
    });

    if (usuario && usuario.pin === pin) {
      const payload = { sub: usuario.id, nombre: usuario.nombre };
      const token = this.jwtService.sign(payload);

      return { valido: true, token: token };
    }

    return { valido: false };
  }
}
