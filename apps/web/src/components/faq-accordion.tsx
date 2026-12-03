import { useId, useState } from 'react';

export function FaqAccordion({
  items,
  defaultOpenCount = 1,
}: {
  items: readonly (readonly string[])[];
  defaultOpenCount?: number;
}) {
  const baseId = useId();
  const [openSet, setOpenSet] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    for (let i = 0; i < defaultOpenCount && i < items.length; i++) {
      initial[i] = true;
    }
    return initial;
  });

  const toggle = (idx: number) => {
    setOpenSet((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="home-faq-grid">
      {items.map(([question, answer], idx) => {
        const isOpen = Boolean(openSet[idx]);
        const buttonId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div key={question} className={`home-faq-item ${isOpen ? 'is-open' : ''}`}>
            <button
              id={buttonId}
              type="button"
              className="home-faq-question home-faq-button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(idx)}
            >
              <span>{question}</span>
              <span className="home-faq-toggle" aria-hidden="true">+</span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
            >
              <p className="home-faq-answer">{answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
