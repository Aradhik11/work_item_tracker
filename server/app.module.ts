import { Module } from '@nestjs/common';
import { WorkItemsModule } from './work-items/work-items.module';

@Module({
  imports: [WorkItemsModule],
})
export class AppModule {}