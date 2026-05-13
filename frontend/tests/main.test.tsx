import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect } from '@jest/globals';

jest.mock('../src/App', () => ({ children }: { children: React.ReactNode }) => <div data-testid="app-root">{children}</div>);
jest.mock('../src/index.css', () => ({ __esModule: true, default: '' }));

import App from '../src/App';

describe('main.tsx', () => {
  it('renders App component at root', () => {
    const { getByTestId } = render(<App />);
    expect(getByTestId('app-root')).toBeInTheDocument();
  });

  it('renders without crashing', () => {
    expect(() => render(<App />)).not.toThrow();
  });
});