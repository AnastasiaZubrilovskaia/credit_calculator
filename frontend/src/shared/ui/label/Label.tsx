import type { LabelHTMLAttributes } from 'react';

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ className, ...props }: LabelProps) {
  const classes = ['shared-label', className].filter(Boolean).join(' ');
  return <label className={classes} {...props} />;
}
