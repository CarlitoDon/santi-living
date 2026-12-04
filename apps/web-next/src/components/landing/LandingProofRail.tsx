'use client';

import type { BenefitItem } from '@/types/landing';
import { resolveLandingIcon } from './LandingIcons';

interface LandingProofRailProps {
  eyebrow: string;
  heading: string;
  benefits: BenefitItem[];
}

export function LandingProofRail({ eyebrow, heading, benefits }: LandingProofRailProps) {
  if (benefits.length === 0) return null;

  const colsClass =
    benefits.length === 2 ? 'cols-2' : benefits.length === 3 ? 'cols-3' : '';

  const getTone = (index: number): 'paper' | 'espresso' | 'forest' => {
    if (index === 1) return 'espresso';
    if (index === 2) return 'forest';
    return 'paper';
  };

  return (
    <section className="lp-proof-rail" aria-labelledby="lp-benefits-heading">
      <div className="container">
        <div className="lp-proof-tray">
          <div className="lp-proof-header" data-reveal="up">
            <div>
              <p className="lp-eyebrow lp-eyebrow-dark">{eyebrow}</p>
              <h2 id="lp-benefits-heading">{heading}</h2>
            </div>
          </div>

          <div className={`lp-proof-grid ${colsClass}`}>
            {benefits.map((benefit, index) => (
              <article
                key={`${benefit.title}-${index}`}
                className="lp-proof-card"
                data-tone={getTone(index)}
                data-reveal="up"
                data-reveal-delay={String((index % 4) * 45)}
              >
                <div className="lp-proof-card-top">
                  <div className="lp-proof-icon">
                    {resolveLandingIcon(benefit.icon, index)}
                  </div>
                  <span className="lp-proof-index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
