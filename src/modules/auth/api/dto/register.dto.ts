import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString, IsDateString } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'user@mail.com' })
  @IsEmail() 
  email: string;
  
  @ApiProperty({ minLength: 6, example: '123456' })
  @IsString()
  password: string;

  @ApiProperty({ example: 'Ada' })
  @IsString()
  firstName: string;
  
  @ApiProperty({ example: 'Thomas' })
  @IsString()
  lastName: string;

  @ApiPropertyOptional({ example: 'adal' })
  @IsOptional()
  @IsString()
  alias?: string;

  @ApiPropertyOptional({ example: '1990-01-31' })
  @IsOptional()
  @IsDateString()
  birthDate?: string;
}
