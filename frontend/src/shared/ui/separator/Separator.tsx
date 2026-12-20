import './Separator.scss';

export interface SeparatorProps {
  className?: string;
}

export function Separator({ className }: SeparatorProps) {
  const classes = ['shared-separator', className].filter(Boolean).join(' ');
  return <span className={classes} aria-hidden="true" />;
}
