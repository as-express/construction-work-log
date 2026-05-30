import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkType } from './work-type.entity';

const SEED_TYPES = [
  'Кладка перегородок',
  'Монтаж опалубки',
  'Заливка бетона',
  'Штукатурные работы',
  'Устройство стяжки',
  'Монтаж кровли',
  'Армирование конструкций',
  'Монтаж перекрытий',
  'Гидроизоляция',
  'Монтаж окон и дверей',
];

@Injectable()
export class WorkTypesService implements OnModuleInit {
  constructor(
    @InjectRepository(WorkType)
    private readonly repo: Repository<WorkType>,
  ) {}

  async onModuleInit() {
    const count = await this.repo.count();
    if (count === 0) {
      await this.repo.save(SEED_TYPES.map((name) => this.repo.create({ name })));
    }
  }

  findAll(): Promise<WorkType[]> {
    return this.repo.find({ order: { name: 'ASC' } });
  }
}
