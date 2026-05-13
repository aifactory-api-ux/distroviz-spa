import { describe, it, expect, beforeEach } from '@jest/globals';
import { renderHook, act } from '@testing-library/react';

jest.useFakeTimers();

describe('hooks/useToast.ts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows toast with correct message and variant', async () => {
    const { useToast } = await import('../src/hooks/useToast');
    const { result } = renderHook(() => useToast());
    act(() => {
      result.current.showToast('Test toast', 'success');
    });
    expect(result.current.toasts.length).toBeGreaterThan(0);
    expect(result.current.toasts[0].message).toBe('Test toast');
    expect(result.current.toasts[0].variant).toBe('success');
  });

  it('hides toast when hide is called', async () => {
    const { useToast } = await import('../src/hooks/useToast');
    const { result } = renderHook(() => useToast());
    act(() => {
      result.current.showToast('Test toast', 'success');
    });
    const toastId = result.current.toasts[0].id;
    act(() => {
      result.current.removeToast(toastId);
    });
    expect(result.current.toasts.find(t => t.id === toastId)).toBeUndefined();
  });

  it('auto-dismisses toast after 5 seconds', async () => {
    const { useToast } = await import('../src/hooks/useToast');
    const { result } = renderHook(() => useToast());
    act(() => {
      result.current.showToast('Auto-dismiss', 'info');
    });
    const toastId = result.current.toasts[0].id;
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(result.current.toasts.find(t => t.id === toastId)).toBeUndefined();
  });

  it('handles multiple toasts in sequence', async () => {
    const { useToast } = await import('../src/hooks/useToast');
    const { result } = renderHook(() => useToast());
    act(() => {
      result.current.showToast('First', 'success');
    });
    act(() => {
      result.current.showToast('Second', 'error');
    });
    expect(result.current.toasts.length).toBe(2);
    expect(result.current.toasts[0].message).toBe('First');
    expect(result.current.toasts[1].message).toBe('Second');
  });
});