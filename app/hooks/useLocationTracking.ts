import { useEffect, useRef, useState } from 'react';
import * as Location from 'expo-location';
import { GpsPoint } from '../types/location';

type UseLocationState = {
  current?: GpsPoint | null;
  error?: string | null;
  isWatching: boolean;
  startWatching: () => Promise<void>;
  stopWatching: () => void;
};

export function useLocationTracking(intervalMs = 1000): UseLocationState {
  const [current, setCurrent] = useState<GpsPoint | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isWatching, setIsWatching] = useState(false);
  const subscriptionRef = useRef<Location.LocationSubscription | null>(null);

  useEffect(() => {
    return () => {
      if (subscriptionRef.current) {
        subscriptionRef.current.remove();
        subscriptionRef.current = null;
      }
    };
  }, []);

  async function startWatching() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setError('Location permission not granted');
        return;
      }

      const sub = await Location.watchPositionAsync(
        {
          accuracy: Location.LocationAccuracy.Balanced,
          timeInterval: intervalMs,
          distanceInterval: 0,
        },
        (loc) => {
          const gp: GpsPoint = {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
            accuracy: loc.coords.accuracy ?? null,
            altitude: loc.coords.altitude ?? null,
            speed: loc.coords.speed ?? null,
            heading: loc.coords.heading ?? null,
            timestamp: loc.timestamp ?? Date.now(),
          };
          setCurrent(gp);
        }
      );

      subscriptionRef.current = sub;
      setIsWatching(true);
    } catch (e: any) {
      setError(String(e));
    }
  }

  function stopWatching() {
    if (subscriptionRef.current) {
      subscriptionRef.current.remove();
      subscriptionRef.current = null;
    }
    setIsWatching(false);
  }

  return { current, error, isWatching, startWatching, stopWatching };
}
