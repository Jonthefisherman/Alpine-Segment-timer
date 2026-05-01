import { haversineDistanceMeters, isInsideZone } from '../app/services/distanceService';

describe('distanceService', () => {
  test('haversineDistanceMeters returns ~0 for identical points', () => {
    const a = { latitude: 59.0, longitude: 10.0 };
    const b = { latitude: 59.0, longitude: 10.0 };
    expect(haversineDistanceMeters(a, b)).toBeCloseTo(0, 5);
  });

  test('isInsideZone returns true when within radius', () => {
    const a = { latitude: 59.0, longitude: 10.0 };
    // small offset ~11 meters at this latitude
    const b = { latitude: 59.0001, longitude: 10.0 };
    expect(isInsideZone(a, b, 20)).toBe(true);
  });
});
