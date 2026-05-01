import { createInitialTimingContext, processPosition } from '../app/services/timingService';
import { Course } from '../app/types/course';

const baseCourse: Course = {
  id: 'c1',
  name: 'test',
  startPoint: { latitude: 59.0, longitude: 10.0, accuracy: 5, timestamp: Date.now() },
  finishPoint: { latitude: 59.0005, longitude: 10.0, accuracy: 5, timestamp: Date.now() },
  startRadiusMeters: 20,
  finishRadiusMeters: 20,
  createdAt: Date.now(),
};

function gp(lat: number, lon: number, acc = 5, ts = Date.now()) {
  return { latitude: lat, longitude: lon, accuracy: acc, timestamp: ts } as any;
}

describe('timingService.processPosition', () => {
  test('starts when entering start zone with good accuracy', () => {
    const ctx = createInitialTimingContext();
    const pos = gp(59.0, 10.0, 3, 1000);
    const next = processPosition(ctx, pos, baseCourse);
    expect(next.state).toBe('running');
    expect(next.activeLapStartTime).toBe(1000);
  });

  test('does not start when accuracy is poor', () => {
    const ctx = createInitialTimingContext();
    const pos = gp(59.0, 10.0, 100, 2000); // poor accuracy
    const next = processPosition(ctx, pos, baseCourse);
    expect(next.state).toBe('waiting_for_start');
  });

  test('finishes lap only after minimum duration and sets cooldown', () => {
    const ctx = createInitialTimingContext();
    // start
    let next = processPosition(ctx, gp(59.0, 10.0, 3, 1000), baseCourse);
    expect(next.state).toBe('running');

    // try finishing too early (below minimum -> should not finish)
    const beforeFinish = processPosition(next, gp(59.0005, 10.0, 3, 1000 + 1000), baseCourse);
    expect(beforeFinish.state).toBe('running');

    // finish at acceptable duration
    const finishTs = 1000 + 9000; // > minimumLapDurationMs (8000)
    const finished = processPosition(next, gp(59.0005, 10.0, 3, finishTs), baseCourse);
    expect(finished.state).toBe('finished_lap');
    expect(finished.laps.length).toBe(1);
    expect(finished.laps[0].durationMs).toBeGreaterThanOrEqual(8000);
    expect(finished.cooldownUntil).toBeGreaterThan(finishTs);
  });

  test('moves from finished_lap to waiting_for_start after cooldown', () => {
    const ctx = createInitialTimingContext();
    // start and finish
    let next = processPosition(ctx, gp(59.0, 10.0, 3, 1000), baseCourse);
    next = processPosition(next, gp(59.0005, 10.0, 3, 1000 + 9000), baseCourse);
    expect(next.state).toBe('finished_lap');

    // simulate time after cooldown
    const afterCooldownTs = (next.cooldownUntil ?? 0) + 1;
    const after = processPosition(next, gp(59.1, 10.1, 3, afterCooldownTs), baseCourse);
    expect(after.state).toBe('waiting_for_start');
  });
});
