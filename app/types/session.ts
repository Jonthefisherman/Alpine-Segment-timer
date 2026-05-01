import { Lap } from './lap';

export type TrainingSession = {
  id: string;
  courseId: string;
  startedAt: number;
  endedAt?: number;
  laps: Lap[];
  notes?: string;
};
