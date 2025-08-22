import { Module } from '@nestjs/common';
import { InvestmentsModule } from './investments/investments.module';

@Module({
  imports: [InvestmentsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
