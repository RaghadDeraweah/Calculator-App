import { IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class CalcDto {
  @Type(() => Number)
  @IsNumber()
  num1: number;

  @Type(() => Number)
  @IsNumber()
  num2: number;
}