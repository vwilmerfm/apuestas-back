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
            let valorPuntos = 1;
            const faseAjustada = p.fase.toUpperCase();

            if (
              faseAjustada.includes('FASE 16') ||
              faseAjustada.includes('ELIMINATORIA')
            )
              valorPuntos = 2;
            else if (faseAjustada.includes('OCTAVOS')) valorPuntos = 3;
            else if (faseAjustada.includes('CUARTOS')) valorPuntos = 4;
            else if (faseAjustada.includes('SEMIFINAL')) valorPuntos = 5;
            else if (faseAjustada.includes('TERCER')) valorPuntos = 3;
            else if (faseAjustada.includes('FINAL')) valorPuntos = 6;

            puntos += valorPuntos;
          }
        }
      });

      return {
        id: usuario.id,
        nombre: usuario.nombre,
        avatar: usuario.avatar || '👤',
        puntos: puntos,
      };
    });

    return ranking.sort((a, b) => b.puntos - a.puntos);
  }
}
