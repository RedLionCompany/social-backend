import { IsOptional, IsString, MinLength, IsEmail } from 'class-validator';

export class LoginDto {
  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  alias?: string;

  @IsString() 
  @MinLength(6) 
  password!: string;
  
}
