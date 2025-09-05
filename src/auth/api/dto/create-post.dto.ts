import { IsString, MinLength } from 'class-validator';
export class CreatePostDto {
  @IsString() @MinLength(1)
  message!: string; // La fecha la pone el backend
}
