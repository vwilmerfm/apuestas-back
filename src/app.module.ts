import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { PartidosModule } from './partidos/partidos.module';
import { VotosModule } from './votos/votos.module';
import { AuthModule } from './auth/auth.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { RankingModule } from './ranking/ranking.module';

@Module({
  imports: [PrismaModule, PartidosModule, VotosModule, AuthModule, UsuariosModule, RankingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
