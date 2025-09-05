import { Type } from 'class-transformer';
import { IsInt, Min, IsOptional } from 'class-validator';
export class PaginationDto {
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) page = 1;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) size = 10;
}
