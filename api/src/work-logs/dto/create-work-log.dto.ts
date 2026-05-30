import {
  IsDateString,
  IsInt,
  IsNumber,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateWorkLogDto {
  @IsDateString()
  date: string;

  @IsInt()
  workTypeId: number;

  @IsNumber()
  @Min(0.01)
  volume: number;

  @IsString()
  @MaxLength(50)
  unit: string;

  @IsString()
  @MaxLength(200)
  executor: string;
}
