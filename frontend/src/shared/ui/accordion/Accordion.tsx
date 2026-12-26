import type { ReactNode } from 'react';
import './Accordion.scss';

export interface AccordionProps {
  id: string;
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export function Accordion({ id, title, open, onToggle, children }: AccordionProps) {
  const panelId = `${id}-panel`;

  return (
    <li className="shared-accordion">
      <h3 className="shared-accordion__heading">
        <button
          className="shared-accordion__trigger"
          id={`${id}-trigger`}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          {title}
        </button>
      </h3>
      <div
        className="shared-accordion__panel"
        id={panelId}
        role="region"
        aria-labelledby={`${id}-trigger`}
        hidden={!open}
      >
        {children}
      </div>
    </li>
  );
}
