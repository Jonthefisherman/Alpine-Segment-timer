import { GpsPoint } from './location';

export type Course = {
  id: string;
  name?: string;
  startPoint: GpsPoint;
  finishPoint: GpsPoint;
  startRadiusMeters: number;
  finishRadiusMeters: number;
  createdAt: number;
};
