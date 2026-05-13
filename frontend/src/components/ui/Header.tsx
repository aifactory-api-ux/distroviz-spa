import { Sun, Moon } from 'lucide-react';
import { tokens } from '../../styles/tokens';

interface HeaderProps {
  title: string;
  subtitle: string;
  pageTitle?: string;
  onToggleTheme: () => void;
  theme: 'light' | 'dark';
}

export function Header({ title, subtitle, pageTitle, onToggleTheme, theme }: HeaderProps) {
  const backgroundColor = theme === 'light' ? tokens.colors.primary : tokens.colors.surface_dark;
  const textColor = tokens.colors.text_primary_dark;

  return (
    <header className={theme === 'light' ? 'bg-light' : 'bg-dark'} data-theme={theme} style={{
      backgroundColor,
      padding: `${tokens.spacing.md} ${tokens.spacing.xl}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      boxSizing: 'border-box'
    }}>
      <div className={typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile-layout' : 'desktop-layout'}>
        <h1 style={{
          fontFamily: tokens.typography.font_family,
          fontSize: tokens.typography.headings.h1.size,
          fontWeight: tokens.typography.headings.h1.weight,
          lineHeight: tokens.typography.headings.h1.line_height,
          color: textColor,
          margin: 0
        }}>
          {title}
        </h1>
        <p style={{
          fontFamily: tokens.typography.font_family,
          fontSize: tokens.typography.body.size,
          color: textColor,
          opacity: 0.8,
          margin: `2px 0 0 0`
        }}>
          {subtitle}
        </p>
      </div>

      {pageTitle && (
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.15)',
          backdropFilter: 'blur(4px)',
          borderRadius: tokens.border_radius.full,
          padding: `${tokens.spacing.xs} ${tokens.spacing.md}`,
          color: textColor,
          fontFamily: tokens.typography.font_family,
          fontSize: tokens.typography.body.size,
          fontWeight: 500,
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          {pageTitle}
        </div>
      )}

      <button
        onClick={onToggleTheme}
        style={{
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: tokens.spacing.sm,
          borderRadius: tokens.border_radius.md,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: textColor,
          transition: 'background 300ms'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
        aria-label="Toggle theme"
      >
        {theme === 'light' ? <Moon size={20} strokeWidth={2} /> : <Sun size={20} strokeWidth={2} />}
      </button>
    </header>
  );
}