export type Lap = {
  id: string;
  lapNumber: number;
  startTime: number;
  finishTime: number;
  durationMs: number;
  gpsAccuracyAtStart?: number | null;
  gpsAccuracyAtFinish?: number | null;
  isValid: boolean;
};
