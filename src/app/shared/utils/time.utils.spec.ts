import { addDays, formatDay, formatTime, parseTime, toDate, toDay } from './time.utils';

describe('time utils', () => {
  it('should convert between dates and days in local time', () => {
    expect(toDay(new Date(2027, 0, 4, 23, 59))).toBe('2027-01-04');
    expect(toDate('2027-01-04')).toEqual(new Date(2027, 0, 4));
  });

  it('should add days across a year boundary', () => {
    expect(toDay(addDays(new Date(2026, 11, 30), 3))).toBe('2027-01-02');
  });

  it('should use 24-hour times', () => {
    expect(formatTime(8 * 60)).toBe('08:00');
    expect(formatTime(17 * 60 + 30)).toBe('17:30');
    expect(parseTime('17:30')).toBe(17 * 60 + 30);
  });

  it('should format a day for display', () => {
    expect(formatDay('2027-01-04')).toMatch(/^Monday,? 4 January 2027$/);
  });
});
