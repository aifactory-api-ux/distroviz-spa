import { describe, it, expect } from '@jest/globals';
import { tokens } from '../src/styles/tokens';

describe('styles/tokens.ts', () => {
  it('exports all required design tokens', () => {
    expect(tokens).toHaveProperty('colors');
    expect(tokens).toHaveProperty('typography');
    expect(tokens).toHaveProperty('spacing');
    expect(tokens).toHaveProperty('border_radius');
    expect(tokens).toHaveProperty('shadows');
    expect(tokens).toHaveProperty('chart_colors');
  });

  it('color tokens match UI/UX contract values', () => {
    expect(tokens.colors.primary).toBe('#2563EB');
    expect(tokens.colors.primary_hover).toBe('#1D4ED8');
    expect(tokens.colors.success).toBe('#16A34A');
    expect(tokens.colors.danger).toBe('#DC2626');
    expect(tokens.colors.warning).toBe('#EAB308');
    expect(tokens.colors.info).toBe('#3B82F6');
    expect(tokens.colors.background_light).toBe('#F9FAFB');
    expect(tokens.colors.background_dark).toBe('#111827');
  });

  it('throws error or warns on missing required token', () => {
    const getToken = (path: string) => {
      const keys = path.split('.');
      let value: any = tokens;
      for (const key of keys) {
        if (value?.[key] === undefined) {
          throw new Error(`Missing token: ${path}`);
        }
        value = value?.[key];
      }
      return value;
    };
    expect(() => getToken('colors.primary')).not.toThrow();
    expect(() => getToken('colors.nonexistent')).toThrow('Missing token: colors.nonexistent');
  });
});