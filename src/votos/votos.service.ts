import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VotosService {
  constructor(private prisma: PrismaService) {}

  async obtenerTodos() {
    return this.prisma.voto.findMany();
  }

  async emitirVoto(usuarioId: number, partidoId: number, pronostico: string) {
    /*
    const partido = await this.prisma.partido.findUnique({
      where: { id: partidoId },
    });
    */
    /*
    if (partido?.estado === 'FINALIZADO') {
      throw new BadRequestException(
        'El partido ya ha finalizado, no puedes votar.',
      );
    }
     */

    return this.prisma.voto.upsert({
      where: {
        votoUnico: {
          usuarioId,
          partidoId,
        },
      },
      update: { pronostico },
      create: {
        usuarioId,
        partidoId,
        pronostico,
      },
    });
  }
}
