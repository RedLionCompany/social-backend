import { Body, Controller, Post, UseGuards, Request, Get, Logger } from '@nestjs/common';
import { AuthService } from '../auth.service';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from '../infra/guards/jwt-auth.guard';
import { LocalAuthGuard } from '../infra/guards/local-auth.guard';
import { ApiBearerAuth, ApiBody, ApiResponse, ApiTags } from '@nestjs/swagger';
import { LoginDto } from './dto/login.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {

  private readonly logger = new Logger(AuthService.name);

  constructor(private readonly authService: AuthService) {}

  /**
   * Registro de usuario
   * POST /auth/register
   */
  @Post('register')
  @ApiBody({ type: RegisterDto })
  @ApiResponse({ status: 201, description: 'Usuario creado' })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  async register(@Body() dto: RegisterDto) {
    this.logger.log("111");
    return this.authService.register(dto);
  }

  /**
   * Login con estrategia local
   * POST /auth/login
   */
  @UseGuards(LocalAuthGuard)
  @Post('login')
  @ApiBody({ type: LoginDto })
  @ApiResponse({ status: 200, description: 'Login ok (JWT devuelto)' })
  @ApiResponse({ status: 401, description: 'Credenciales inválidas' })
   async login(@Body() dto: LoginDto) {
    this.logger.log("222");
    dto.email = 'yesid@mail.com';
    dto.password = 'Abc123123';
    return this.authService.login(dto);
  }


  /**
   * Endpoint protegido con JWT
   * GET /auth/me
   */
  @UseGuards(JwtAuthGuard)
  @Get('me')
  @ApiBearerAuth('jwt')
  @ApiResponse({ status: 200, description: 'Usuario autenticado' })
  @ApiResponse({ status: 401, description: 'No autorizado' })
  async me(@Request() req) {
    this.logger.log("333");
    return req.user;
  }
}
