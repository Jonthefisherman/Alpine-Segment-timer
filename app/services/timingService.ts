// timingService.ts
// This file will contain pure logic for detecting start/finish based on position and timing rules.
// For now we export types and a scaffolded function to be implemented next.

import { GpsPoint } from '../types/location';
import { Course } from '../types/course';
import { TIMING_CONFIG } from '../constants/timingConfig';
import { isInsideZone } from './distanceService';

export type TimingState = 'idle' | 'waiting_for_start' | 'running' | 'finished_lap' | 'paused' | 'error';

export type TimingContext = {
  state: TimingState;
  activeLapStartTime?: number | null;
  lastLap?: { startTime: number; finishTime: number; durationMs: number } | null;
  laps: Array<{ startTime: number; finishTime: number; durationMs: number }>;
  cooldownUntil?: number | null;
};

export function createInitialTimingContext(): TimingContext {
  return {
    state: 'waiting_for_start',
    activeLapStartTime: null,
    lastLap: null,
    laps: [],
    cooldownUntil: null,
  };
}

// processPosition is a pure function which, given the current timing context, GPS point, and course,
// returns an updated TimingContext. Implementation will follow the rules in the playbook.
export function processPosition(context: TimingContext, current: GpsPoint, course: Course): TimingContext {
  // create a shallow copy to keep function pure
  const now = current.timestamp ?? Date.now();
  const ctx: TimingContext = { ...context };

  // Ignore points with poor accuracy
  if (current.accuracy != null && current.accuracy > TIMING_CONFIG.maxAllowedGpsAccuracyMeters) {
    return ctx;
  }

  // If we're in cooldown, ignore triggers until cooldown expires
  if (ctx.cooldownUntil && now < ctx.cooldownUntil) {
    // still in cooldown; if state is finished_lap we keep it until cooldown passes
    return ctx;
  }

  switch (ctx.state) {
    case 'waiting_for_start': {
      const startRadius = course.startRadiusMeters ?? TIMING_CONFIG.startRadiusMeters;
      if (isInsideZone(current, course.startPoint, startRadius)) {
        // Start a new lap
        ctx.activeLapStartTime = now;
        ctx.state = 'running';
      }
      break;
    }

    case 'running': {
      // Ensure we have a start time
      if (!ctx.activeLapStartTime) {
        // Recover by setting the start time to now and remain running
        ctx.activeLapStartTime = now;
        return ctx;
      }

      const finishRadius = course.finishRadiusMeters ?? TIMING_CONFIG.finishRadiusMeters;
      if (isInsideZone(current, course.finishPoint, finishRadius)) {
        const duration = now - ctx.activeLapStartTime;
        if (duration >= TIMING_CONFIG.minimumLapDurationMs) {
          const lap = {
            startTime: ctx.activeLapStartTime,
            finishTime: now,
            durationMs: duration,
          };
          ctx.laps = [...ctx.laps, lap];
          ctx.lastLap = lap;
          ctx.activeLapStartTime = null;
          ctx.state = 'finished_lap';
          ctx.cooldownUntil = now + TIMING_CONFIG.cooldownAfterFinishMs;
        }
      }
      break;
    }

    case 'finished_lap': {
      // after cooldown, move back to waiting_for_start
      if (!ctx.cooldownUntil || now >= ctx.cooldownUntil) {
        ctx.state = 'waiting_for_start';
        ctx.cooldownUntil = null;
      }
      break;
    }

    default:
      break;
  }

  return ctx;
}
