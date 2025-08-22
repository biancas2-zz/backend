import { IsString, IsNumber, IsDateString, IsNotEmpty, IsPositive } from 'class-validator';

export class CreateInvestmentDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  type: string;

  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  value: number;

  @IsNotEmpty()
  @IsDateString()
  date: string;
}