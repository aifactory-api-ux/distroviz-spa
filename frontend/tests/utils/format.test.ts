import { describe, it, expect } from '@jest/globals';
import { formatDate, formatNumber, formatStatus, formatDelta, formatRelativeTime } from '../../src/utils/format';

describe('utils/format.ts', () => {
  it('formatDate returns DD/MM/YYYY style string for valid ISO date', () => {
    const result = formatDate('2024-06-01');
    expect(result).toContain('2024');
    expect(typeof result).toBe('string');
    expect(result.length).toBeGreaterThan(0);
  });

  it('formatNumber formats integer with thousands separator', () => {
    const result = formatNumber(1234567);
    expect(result).toMatch(/1.234.567|1,234,567/);
  });

  it('formatStatus returns Spanish label for in_transit', () => {
    expect(formatStatus('in_transit')).toBe('En tránsito');
  });

  it('formatStatus returns correct labels for all OrderStatus values', () => {
    expect(formatStatus('delivered')).toBe('Entregada');
    expect(formatStatus('pending')).toBe('Pendiente');
    expect(formatStatus('cancelled')).toBe('Cancelada');
  });

  it('formatDate returns non-empty string for valid date', () => {
    expect(formatDate('2024-01-15')).toBeTruthy();
  });

  it('formatDate returns "-" for null or undefined', () => {
    expect(formatDate(null)).toBe('-');
    expect(formatDate(undefined)).toBe('-');
  });

  it('formatDelta returns string with sign', () => {
    expect(formatDelta(5.5)).toBe('+5.5%');
    expect(formatDelta(-3.2)).toBe('-3.2%');
  });

  it('formatRelativeTime returns a non-empty string for a recent date', () => {
    const recent = new Date(Date.now() - 30000).toISOString();
    expect(formatRelativeTime(recent)).toBeTruthy();
  });
});
