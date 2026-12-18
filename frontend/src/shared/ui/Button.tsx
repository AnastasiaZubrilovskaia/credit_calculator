import type { ButtonHTMLAttributes } from 'react';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ className, ...props }: ButtonProps) {
  const classes = ['shared-button', className].filter(Boolean).join(' ');
  return <button className={classes} {...props} />;
}
