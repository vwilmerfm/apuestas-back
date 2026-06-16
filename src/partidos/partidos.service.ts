import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PartidosService {
  constructor(private prisma: PrismaService) {}

  async crearPartido(data: {
    fase: string;
    equipoLocal: string;
    equipoVisitante: string;
    fechaHora: Date;
  }) {
    return this.prisma.partido.create({
      data: {
        fase: data.fase,
        equipoLocal: data.equipoLocal,
        equipoVisitante: data.equipoVisitante,
        fechaHora: new Date(data.fechaHora),
      },
    });
  }

  async finalizarPartido(
    id: number,
    golesLocal: number,
    golesVisitante: number,
  ) {
    return this.prisma.partido.update({
      where: { id },
      data: {
        estado: 'FINALIZADO',
        golesLocal,
        golesVisitante,
      },
    });
  }

  async listarPartidos() {
    return this.prisma.partido.findMany({
      orderBy: { fechaHora: 'asc' },
    });
  }

  async eliminarPartido(id: number) {
    return this.prisma.partido.delete({
      where: { id },
    });
  }
}
