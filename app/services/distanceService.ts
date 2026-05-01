import { GpsPoint } from '../types/location';

/**
 * Haversine formula to compute distance between two GPS points in meters.
 * Inputs are lat/lon in decimal degrees.
 */
export function haversineDistanceMeters(a: { latitude: number; longitude: number }, b: { latitude: number; longitude: number }): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371000; // Earth's radius in meters
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);

  const sinDLat = Math.sin(dLat / 2);
  const sinDLon = Math.sin(dLon / 2);

  const x = sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon;
  const c = 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  return R * c;
}

/**
 * Checks whether `current` is within `radiusMeters` of `target` using haversineDistanceMeters.
 */
export function isInsideZone(current: { latitude: number; longitude: number }, target: { latitude: number; longitude: number }, radiusMeters: number): boolean {
  const d = haversineDistanceMeters(current, target);
  return d <= radiusMeters;
}
