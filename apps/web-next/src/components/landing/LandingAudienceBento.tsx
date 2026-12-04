'use client';

import type { AudienceItem } from '@/types/landing';
import { resolveLandingIcon } from './LandingIcons';

interface LandingAudienceBentoProps {
  eyebrow: string;
  title: string;
  items: AudienceItem[];
}

export function LandingAudienceBento({ eyebrow, title, items }: LandingAudienceBentoProps) {
  if (items.length === 0) return null;

  return (
    <section className="lp-section" aria-labelledby="lp-audience-heading">
      <div className="container">
        <div className="lp-section-head centered" data-reveal="up">
          <p className="lp-eyebrow lp-eyebrow-dark">{eyebrow}</p>
          <h2 id="lp-audience-heading">{title}</h2>
        </div>

        <div className="lp-bento-grid">
          {items.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className="lp-bento-card"
              data-reveal="up"
              data-reveal-delay={String((index % 2) * 50)}
            >
              <div className="lp-bento-icon">
                {resolveLandingIcon(item.icon, index)}
              </div>
              <div>
                <span className="lp-bento-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
