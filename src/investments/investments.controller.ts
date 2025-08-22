import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { InvestmentsService } from './investments.service';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { UpdateInvestmentDto } from './update-investment.dto';
import { Investment } from './dto/investment.entity';

@Controller('investments')
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
export class InvestmentsController {
  constructor(private readonly investmentsService: InvestmentsService) { }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createInvestmentDto: CreateInvestmentDto): Investment {
    return this.investmentsService.create(createInvestmentDto);
  }

  @Get()
  findAll(): Investment[] {
    return this.investmentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Investment {
    return this.investmentsService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateInvestmentDto: UpdateInvestmentDto,
  ): Investment {
    return this.investmentsService.update(id, updateInvestmentDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): void {
    this.investmentsService.remove(id);
  }
}