import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RankingService {
  constructor(private prisma: PrismaService) {}

  async obtenerRanking() {
    const usuarios = await this.prisma.usuario.findMany({
      include: {
        votos: { include: { partido: true } },
      },
    });

    const ranking = usuarios.map((usuario) => {
      let puntos = 0;

      usuario.votos.forEach((voto) => {
        const p = voto.partido;
        if (
          p.estado === 'FINALIZADO' &&
          p.golesLocal !== null &&
          p.golesVisitante !== null
        ) {
          let resultadoReal = 'EMPATE';
          if (p.golesLocal > p.golesVisitante) resultadoReal = 'LOCAL';
          if (p.golesLocal < p.golesVisitante) resultadoReal = 'VISITANTE';

          if (voto.pronostico === resultadoReal) {
            puntos += 1;
          }
        }
      });

      return {
        nombre: usuario.nombre,
        avatar: usuario.avatar || '👤',
        puntos: puntos,
      };
    });

    return ranking.sort((a, b) => b.puntos - a.puntos);
  }
}
