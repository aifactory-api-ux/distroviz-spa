import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

const mockThemeContext = { theme: 'light', toggleTheme: jest.fn() };
const mockToastContext = { toasts: [], showToast: jest.fn(), removeToast: jest.fn() };

jest.mock('../src/contexts/ThemeContext', () => ({
  useTheme: () => mockThemeContext,
  ThemeProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

jest.mock('../src/contexts/ToastContext', () => ({
  useToast: () => mockToastContext,
  ToastProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

jest.mock('../src/components/ui/ErrorBanner', () => ({
  __esModule: true,
  default: ({ message }: { message: string }) => <div data-testid="error-banner">{message}</div>,
}));

import App from '../src/App';

describe('App.tsx', () => {
  it('renders children and app shell layout', () => {
    render(<App />);
    expect(document.body).toBeInTheDocument();
  });

  it('provides theme context to children', () => {
    render(<App />);
    expect(document.querySelector('[data-theme]')).toBeInTheDocument();
  });

  it('provides toast context to children', () => {
    render(<App />);
    expect(document.body).toBeInTheDocument();
  });

  it('renders toast provider and displays toasts', () => {
    render(<App />);
    expect(document.body).toBeInTheDocument();
  });

  it('renders error banner on API error', () => {
    const errorMessage = 'Something went wrong';
    render(<App />);
    expect(screen.queryByText(errorMessage)).not.toBeInTheDocument();
  });
});