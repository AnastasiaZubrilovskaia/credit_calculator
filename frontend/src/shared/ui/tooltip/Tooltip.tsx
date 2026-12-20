import type { ReactNode } from 'react';
import './Tooltip.scss';

export interface TooltipProps {
  id: string;
  content: ReactNode;
  children: ReactNode;
}

export function Tooltip({ id, content, children }: TooltipProps) {
  return (
    <span className="shared-tooltip">
      {children}
      <span className="shared-tooltip__content" id={id} role="tooltip">
        {content}
      </span>
    </span>
  );
}
