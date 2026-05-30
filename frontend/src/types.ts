export interface WorkType {
  id: number;
  name: string;
}

export interface WorkLog {
  id: number;
  date: string;
  workType: WorkType;
  workTypeId: number;
  volume: number;
  unit: string;
  executor: string;
  createdAt: string;
}

export interface WorkLogPayload {
  date: string;
  workTypeId: number;
  volume: number;
  unit: string;
  executor: string;
}
