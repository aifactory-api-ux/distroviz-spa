import { ChevronDown } from 'lucide-react';
import { tokens } from '../../styles/tokens';

interface SelectProps {
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
}

export function Select({ options, value, onChange, label, placeholder, disabled }: SelectProps) {
  const id = label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: tokens.spacing.xs }}>
      {label && (
        <label htmlFor={id} style={{
          fontFamily: tokens.typography.font_family,
          fontSize: tokens.typography.small.size,
          fontWeight: 500,
          color: tokens.colors.text_primary_light
        }}>
          {label}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          aria-label={label}
          style={{
            width: '100%',
            padding: tokens.spacing.sm,
            paddingRight: tokens.spacing.xl,
            border: `1px solid ${tokens.colors.border_light}`,
            borderRadius: tokens.border_radius.md,
            fontFamily: tokens.typography.font_family,
            fontSize: tokens.typography.body.size,
            color: value ? tokens.colors.text_primary_light : tokens.colors.text_secondary_light,
            backgroundColor: tokens.colors.surface_light,
            cursor: disabled ? 'not-allowed' : 'pointer',
            appearance: 'none',
            boxSizing: 'border-box'
          }}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          strokeWidth={2}
          data-icon="chevron"
          style={{
            position: 'absolute',
            right: tokens.spacing.sm,
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            color: tokens.colors.text_secondary_light
          }}
        />
      </div>
    </div>
  );
}