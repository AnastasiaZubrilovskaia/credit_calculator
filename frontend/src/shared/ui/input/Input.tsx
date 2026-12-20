import type { InputHTMLAttributes } from 'react';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  const classes = ['shared-input', className].filter(Boolean).join(' ');
  return <input className={classes} {...props} />;
}
