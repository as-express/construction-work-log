import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WorkLog } from './work-log.entity';
import { CreateWorkLogDto } from './dto/create-work-log.dto';
import { UpdateWorkLogDto } from './dto/update-work-log.dto';

@Injectable()
export class WorkLogsService {
  constructor(
    @InjectRepository(WorkLog)
    private readonly repo: Repository<WorkLog>,
  ) {}

  findAll(dateFrom?: string, dateTo?: string, sort: 'ASC' | 'DESC' = 'DESC') {
    const qb = this.repo
      .createQueryBuilder('wl')
      .leftJoinAndSelect('wl.workType', 'wt')
      .orderBy('wl.date', sort);

    if (dateFrom) qb.andWhere('wl.date >= :dateFrom', { dateFrom });
    if (dateTo) qb.andWhere('wl.date <= :dateTo', { dateTo });

    return qb.getMany();
  }

  async create(dto: CreateWorkLogDto): Promise<WorkLog> {
    const entry = this.repo.create(dto);
    return this.repo.save(entry);
  }

  async update(id: number, dto: UpdateWorkLogDto): Promise<WorkLog> {
    const entry = await this.repo.findOneBy({ id });
    if (!entry) throw new NotFoundException('Запись не найдена');
    Object.assign(entry, dto);
    return this.repo.save(entry);
  }

  async remove(id: number): Promise<void> {
    const entry = await this.repo.findOneBy({ id });
    if (!entry) throw new NotFoundException('Запись не найдена');
    await this.repo.remove(entry);
  }
}
