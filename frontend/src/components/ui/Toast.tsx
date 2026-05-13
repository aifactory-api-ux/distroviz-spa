import { useEffect } from 'react';
import { CheckCircle, XCircle, Info } from 'lucide-react';
import { ToastType } from '../../hooks/useToast';
import { tokens } from '../../styles/tokens';

interface ToastProps {
  message: string;
  type: ToastType;
  onClose: () => void;
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle size={20} strokeWidth={2} data-icon="success" />,
    error: <XCircle size={20} strokeWidth={2} data-icon="error" />,
    info: <Info size={20} strokeWidth={2} data-icon="info" />
  };

  const styles = {
    success: { background: tokens.colors.success_light, color: tokens.colors.success },
    error: { background: tokens.colors.danger_light, color: tokens.colors.danger },
    info: { background: tokens.colors.info_light, color: tokens.colors.info }
  };

  return (
    <div
      className={`toast-${type}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: tokens.spacing.sm,
        padding: `${tokens.spacing.sm} ${tokens.spacing.md}`,
        borderRadius: tokens.border_radius.md,
        ...styles[type],
        transition: 'opacity 200ms ease'
      }}
    >
      {icons[type]}
      <span style={{ fontSize: tokens.typography.body.size }}>{message}</span>
      <button onClick={onClose} data-testid="toast-close" style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0 }}>
        <XCircle size={16} strokeWidth={2} />
      </button>
    </div>
  );
}