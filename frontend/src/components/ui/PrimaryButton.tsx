import { Loader2 } from 'lucide-react';
import { tokens } from '../../styles/tokens';

interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export function PrimaryButton({ children, onClick, disabled, loading, type = 'button' }: PrimaryButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        backgroundColor: disabled || loading ? tokens.colors.primary : tokens.colors.primary_hover,
        color: tokens.colors.text_primary_dark,
        padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
        border: 'none',
        borderRadius: tokens.border_radius.md,
        fontFamily: tokens.typography.font_family,
        fontSize: tokens.typography.body.size,
        fontWeight: 600,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: tokens.spacing.sm,
        transition: 'all 300ms'
      }}
      onMouseEnter={(e) => {
        if (!disabled && !loading) {
          e.currentTarget.style.backgroundColor = tokens.colors.primary_hover;
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = disabled || loading ? tokens.colors.primary : tokens.colors.primary_hover;
      }}
    >
      {loading && <Loader2 size={16} strokeWidth={2} style={{ animation: 'spin 1s linear infinite' }} />}
      {children}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </button>
  );
}