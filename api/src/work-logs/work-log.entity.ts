import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { WorkType } from '../work-types/work-type.entity';

@Entity('work_logs')
export class WorkLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: string;

  @ManyToOne(() => WorkType, { eager: true, onDelete: 'RESTRICT' })
  workType: WorkType;

  @Column()
  workTypeId: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  volume: number;

  @Column({ length: 50 })
  unit: string;

  @Column({ length: 200 })
  executor: string;

  @CreateDateColumn()
  createdAt: Date;
}
