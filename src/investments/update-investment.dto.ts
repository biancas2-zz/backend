import { PartialType } from '@nestjs/mapped-types';
import { CreateInvestmentDto } from './dto/create-investment.dto';

export class UpdateInvestmentDto extends PartialType(CreateInvestmentDto) { }