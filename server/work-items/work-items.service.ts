import { Injectable } from '@nestjs/common';
import { WorkItem } from './work-item.entity';
import { CreateWorkItemDto } from './create-work-item.dto';

@Injectable()
export class WorkItemsService {
  private workItems: WorkItem[] = [
    { id: 1, title: 'Sample Task', description: 'This is a sample work item', createdAt: new Date().toISOString() }
  ];
  private nextId = 2;

  findAll(): WorkItem[] {
    return this.workItems;
  }

  create(createWorkItemDto: CreateWorkItemDto): WorkItem {
    const workItem: WorkItem = {
      id: this.nextId++,
      ...createWorkItemDto,
      createdAt: new Date().toISOString(),
    };
    this.workItems.push(workItem);
    return workItem;
  }
}