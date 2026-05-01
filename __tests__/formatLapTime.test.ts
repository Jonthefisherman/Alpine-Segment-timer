import { formatLapTime } from '../app/utils/formatLapTime';

describe('formatLapTime', () => {
  test('formats 64230ms as 01:04.23', () => {
    expect(formatLapTime(64230)).toBe('01:04.23');
  });

  test('formats 9870ms as 00:09.87', () => {
    expect(formatLapTime(9870)).toBe('00:09.87');
  });
});
