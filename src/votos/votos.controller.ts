import { Controller, Post, Body, Get } from '@nestjs/common';
import { VotosService } from './votos.service';

@Controller('votos')
export class VotosController {
  constructor(private readonly votosService: VotosService) {}

  @Get()
  obtenerVotos() {
    return this.votosService.obtenerTodos();
  }

  @Post()
  votar(
    @Body() body: { usuarioId: number; partidoId: number; pronostico: string },
  ) {
    return this.votosService.emitirVoto(
      body.usuarioId,
      body.partidoId,
      body.pronostico,
    );
  }
}
