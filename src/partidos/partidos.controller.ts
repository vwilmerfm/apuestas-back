import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { PartidosService } from './partidos.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('partidos')
export class PartidosController {
  constructor(private readonly partidosService: PartidosService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post()
  crear(
    @Body()
    body: {
      fase: string;
      equipoLocal: string;
      equipoVisitante: string;
      fechaHora: string;
    },
  ) {
    return this.partidosService.crearPartido(body as any);
  }

  @Get()
  listar() {
    return this.partidosService.listarPartidos();
  }

  @UseGuards(AuthGuard('jwt'))
  @Patch(':id/finalizar')
  finalizar(
    @Param('id') id: string,
    @Body() body: { golesLocal: number; golesVisitante: number },
  ) {
    return this.partidosService.finalizarPartido(
      +id,
      body.golesLocal,
      body.golesVisitante,
    );
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.partidosService.eliminarPartido(+id);
  }
}
