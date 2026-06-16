import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() body: { usuarioId: number; pin: string }) {
    return this.authService.validarLogin(body.usuarioId, body.pin);
  }
}
