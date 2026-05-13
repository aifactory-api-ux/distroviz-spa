import { RefreshCw } from 'lucide-react';
import { tokens } from '../../styles/tokens';
import { PrimaryButton } from './PrimaryButton';

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorBanner({ message, onRetry }: ErrorBannerProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: tokens.spacing.md,
        background: tokens.colors.danger_light,
        borderRadius: tokens.border_radius.md,
        marginBottom: tokens.spacing.md
      }}
    >
      <span style={{ color: tokens.colors.danger, fontSize: tokens.typography.body.size }}>
        {message}
      </span>
      {onRetry && (
        <PrimaryButton onClick={onRetry} disabled={false}>
          <RefreshCw size={16} strokeWidth={2} style={{ marginRight: tokens.spacing.xs }} />
          Reintentar
        </PrimaryButton>
      )}
    </div>
  );
}