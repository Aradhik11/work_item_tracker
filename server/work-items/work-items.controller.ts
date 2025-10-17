import { Controller, Get, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { WorkItemsService } from './work-items.service';
import { CreateWorkItemDto } from './create-work-item.dto';
import { WorkItem } from './work-item.entity';

@Controller('work-items')
export class WorkItemsController {
  constructor(private readonly workItemsService: WorkItemsService) {}

  @Get()
  findAll(): WorkItem[] {
    return this.workItemsService.findAll();
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createWorkItemDto: CreateWorkItemDto): WorkItem {
    return this.workItemsService.create(createWorkItemDto);
  }
}