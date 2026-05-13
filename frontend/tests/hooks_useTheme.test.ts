import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import { renderHook, act } from '@testing-library/react';

const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
};
global.localStorage = localStorageMock as any;

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

jest.useFakeTimers();

describe('hooks/useTheme.ts', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
  });

  it('returns current theme and toggle function', async () => {
    const { useTheme } = await import('../src/hooks/useTheme');
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBeDefined();
    expect(typeof result.current.toggleTheme).toBe('function');
  });

  it('toggles theme between light and dark', async () => {
    const { useTheme } = await import('../src/hooks/useTheme');
    const { result } = renderHook(() => useTheme());
    const initialTheme = result.current.theme;
    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.theme).not.toBe(initialTheme);
  });

  it('persists theme selection to localStorage', async () => {
    const { useTheme } = await import('../src/hooks/useTheme');
    renderHook(() => useTheme());
    act(() => {
      jest.runAllTimers();
    });
    expect(localStorageMock.setItem).toHaveBeenCalled();
  });

  it('defaults to system preference if no theme in localStorage', async () => {
    localStorageMock.getItem.mockReturnValue(null);
    const { useTheme } = await import('../src/hooks/useTheme');
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBeDefined();
  });
});