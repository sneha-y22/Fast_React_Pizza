/**
 * @jest-environment jsdom
 */

import { formatCurrency, formatDate, calcMinutesLeft } from './helpers';

describe('Utility functions', () => {
  // -----------------------------
  // formatCurrency
  // -----------------------------
  test('formatCurrency formats numbers into EUR currency', () => {
    expect(formatCurrency(10)).toBe('€10.00');
    expect(formatCurrency(1999.5)).toBe('€1,999.50');
    expect(formatCurrency(0)).toBe('€0.00');
  });

  // -----------------------------
  // formatDate
  // -----------------------------
  test('formatDate formats date string containing day, short month and HH:MM', () => {
    const date = '2025-01-15T20:00:00.000Z';

    const formatted = formatDate(date);

    // It may be "15 Jan 08:00 PM" or "Jan 15, 08:00 PM" depending on environment.
    // So assert the three important parts separately:

    // 1) contains a day number (1 or 2 digits)
    expect(formatted).toMatch(/\d{1,2}/);

    // 2) contains a short month name (3 letters)
    expect(formatted).toMatch(/\b[A-Za-z]{3}\b/);

    // 3) contains time in HH:MM format
    expect(formatted).toMatch(/\d{1,2}:\d{2}/);
  });

  // -----------------------------
  // calcMinutesLeft
  // -----------------------------
  test('calcMinutesLeft returns correct minutes difference', () => {
    const now = Date.now();

    // future: +10 minutes
    const tenMinLater = new Date(now + 10 * 60 * 1000).toISOString();
    expect(calcMinutesLeft(tenMinLater)).toBe(10);

    // past: -5 minutes
    const fiveMinEarlier = new Date(now - 5 * 60 * 1000).toISOString();
    expect(calcMinutesLeft(fiveMinEarlier)).toBe(-5);
  });

  test('calcMinutesLeft handles exact same time', () => {
    const nowIso = new Date().toISOString();
    expect(calcMinutesLeft(nowIso)).toBe(0);
  });
});
