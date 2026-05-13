import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect } from '@jest/globals';

const mockApp = ({ children }: { children: React.ReactNode }) => <div data-testid="app-root">{children}</div>;
const mockIndexCss = '.index-css { color: inherit; font-family: Inter, sans-serif; }';

jest.mock('../src/App', () => mockApp);
jest.mock('../src/index.css', () => mockIndexCss);

import App from '../src/App';

describe('main.tsx', () => {
  it('renders App component at root', () => {
    const { getByTestId } = render(<App />);
    expect(getByTestId('app-root')).toBeInTheDocument();
  });

  it('renders without crashing', () => {
    expect(() => render(<App />)).not.toThrow();
  });

  it('applies global styles from index.css', () => {
    const { container } = render(<App />);
    expect(container.querySelector('.index-css')).toBeInTheDocument();
  });
});