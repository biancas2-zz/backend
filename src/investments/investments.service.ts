import { Injectable, BadRequestException } from '@nestjs/common';
import { Investment } from './dto/investment.entity';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { UpdateInvestmentDto } from './update-investment.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class InvestmentsService {
  private investments: Investment[] = [];

  create(createInvestmentDto: CreateInvestmentDto): Investment {
    const { name, type, value, date } = createInvestmentDto;
    const investmentDate = new Date(date);
    if (investmentDate > new Date()) {
      throw new BadRequestException('A data não pode estar no futuro.');
    }

    const newInvestment = new Investment(
      uuidv4(),
      name,
      type,
      value,
      investmentDate,
    );
    console.log({ newInvestment })
    this.investments.push(newInvestment);
    return newInvestment;
  }

  findAll(): Investment[] {
    return this.investments;
  }

  findOne(id: string): Investment {
    const investment = this.investments.find((inv) => inv.id === id);
    if (!investment) {
      throw new BadRequestException(`Investimento com ID "${id}" não encontrado.`);
    }
    return investment;
  }

  update(id: string, updateInvestmentDto: UpdateInvestmentDto): Investment {
    const investmentIndex = this.investments.findIndex((inv) => inv.id === id);

    if (investmentIndex === -1) {
      throw new BadRequestException(`Investimento com ID "${id}" não encontrado.`);
    }

    const existingInvestment = this.investments[investmentIndex];

    const updatedInvestment = new Investment(
      existingInvestment.id,
      updateInvestmentDto.name !== undefined ? updateInvestmentDto.name : existingInvestment.name,
      updateInvestmentDto.type !== undefined ? updateInvestmentDto.type : existingInvestment.type,
      updateInvestmentDto.value !== undefined ? updateInvestmentDto.value : existingInvestment.value,
      existingInvestment.date 
    );

    if (updateInvestmentDto.date !== undefined) {
      const newDate = new Date(updateInvestmentDto.date);
      if (isNaN(newDate.getTime())) { 
        throw new BadRequestException('Data invalida.');
      }
      if (newDate > new Date()) {
        throw new BadRequestException('A data não pode estar no futuro.');
      }
      updatedInvestment.date = newDate;
    }

    this.investments[investmentIndex] = updatedInvestment;
    return updatedInvestment;
  }

  remove(id: string): void {
    const initialLength = this.investments.length;
    this.investments = this.investments.filter((inv) => inv.id !== id);
    if (this.investments.length === initialLength) {
      throw new BadRequestException(`Investimento com ID "${id}" não encontrado.`);
    }
  }
}