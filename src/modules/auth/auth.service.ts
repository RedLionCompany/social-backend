import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../shared/prisma/prisma.service';
import { RegisterDto } from './api/dto/register.dto';
import { LoginDto } from './api/dto/login.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Registro de un nuevo usuario
   */
  async register(dto: RegisterDto) {
    
    this.logger.log(`register usuario con nombre: ${dto.firstName}`);
    // Hashear contraseña
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    // Crear usuario en DB
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
    password: hashedPassword,
    firstName: dto.firstName,
    lastName: dto.lastName,
    alias: dto.alias ?? '',
     ...(dto.birthDate !== undefined && dto.birthDate !== null && dto.birthDate !== ''
      ? { birthDate: new Date(dto.birthDate) } : {}),
      },
    });

    // Retornar sin password
    return { id: user.id, email: user.email };
  }

  /**
   * Validar credenciales de usuario (para LocalStrategy)
   */
  async validateUser(email: string, password: string) {
    this.logger.log(`validar usuario con mmmmm: ${password}`);
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) return null;
      this.logger.log(`validar usuario con nombre: ${JSON.stringify(user, null, 2)}`);
      
    const isPasswordValid = await bcrypt.compare(password, user.password);
    this.logger.log("check point 002");
    if (!isPasswordValid) return null;

    // Retornar sin password
    const { password: _, ...result } = user;
    return result;
  }

  /**
   * Login: devolver JWT si las credenciales son correctas
   */
  async login(dto: LoginDto) {
    this.logger.log(`login email: ${dto.email}`);
    const user = await this.validateUser(dto.email, dto.password);
    if (!user) throw new UnauthorizedException('Credenciales inválidas');

    const payload = { sub: user.id, email: user.email };

    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }
}
