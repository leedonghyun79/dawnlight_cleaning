'use client';

import { useState } from 'react';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
}

export default function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="border-t border-navy/15">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `accordion-button-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div key={item.id} className="border-b border-navy/15">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="group w-full flex items-center justify-between gap-6 py-6 text-left"
              >
                <span className="text-[20px] font-bold text-text-dark break-keep transition-colors group-hover:text-navy">
                  {item.question}
                </span>

                {/* +/− 아이콘: 세로 막대가 돌아가며 사라지면 − 가 된다 */}
                <span
                  aria-hidden="true"
                  className={`relative shrink-0 w-9 h-9 rounded-full border transition-colors duration-300 ${
                    isOpen ? 'bg-navy border-navy' : 'border-navy/20 group-hover:border-navy'
                  }`}
                >
                  <span
                    className={`absolute left-1/2 top-1/2 w-3.5 h-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-300 ${
                      isOpen ? 'bg-white' : 'bg-text-dark'
                    }`}
                  />
                  <span
                    className={`absolute left-1/2 top-1/2 w-0.5 h-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${
                      isOpen ? 'rotate-90 opacity-0 bg-white' : 'bg-text-dark'
                    }`}
                  />
                </span>
              </button>
            </h3>

            {/* 높이는 grid-rows로, 투명도는 opacity로 함께 바꿔서 부드럽게 열고 닫는다 */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`pb-7 pr-14 text-[18px] text-text-muted leading-[1.5] break-keep transition-opacity duration-300 ease-out ${
                    isOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
