import { Controller, Get } from '@nestjs/common';
import { WorkTypesService } from './work-types.service';

@Controller('work-types')
export class WorkTypesController {
  constructor(private readonly service: WorkTypesService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
