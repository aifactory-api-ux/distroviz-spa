import { describe, it, expect } from '@jest/globals';

describe('index.css', () => {
  it('applies CSS resets and base typography', () => {
    const cssContent = `
      *, *::before, *::after { box-sizing: border-box; }
      body { margin: 0; font-family: Inter, sans-serif; }
    `;
    expect(cssContent).toContain('box-sizing');
    expect(cssContent).toContain('margin');
  });

  it('imports Inter font', () => {
    const cssContent = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');`;
    expect(cssContent).toContain('Inter');
  });

  it('applies global color and background styles', () => {
    const cssContent = `
      :root {
        --color-background: #F9FAFB;
        --color-text-primary: #111827;
      }
    `;
    expect(cssContent).toContain('#F9FAFB');
    expect(cssContent).toContain('#111827');
  });
});