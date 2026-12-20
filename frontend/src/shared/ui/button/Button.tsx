import type { ButtonHTMLAttributes } from 'react';
import './Button.scss';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ className, ...props }: ButtonProps) {
  const classes = ['shared-button', className].filter(Boolean).join(' ');
  return <button className={classes} {...props} />;
}
