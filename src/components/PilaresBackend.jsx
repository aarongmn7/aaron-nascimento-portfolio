import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './PilaresBackend.css';

export default function PilaresBackend() {
  const { t } = useTranslation();
  const items = t('pilares.items', { returnObjects: true }) || [];
  const [stepCounts, setStepCounts] = useState({});
  const timersRef = useRef({});

  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach((timerId) => clearInterval(timerId));
    };
  }, []);

  const runSimulation = (cardIdx, totalSteps) => {
    if (timersRef.current[cardIdx]) {
      clearInterval(timersRef.current[cardIdx]);
    }
    setStepCounts((prev) => ({ ...prev, [cardIdx]: 1 }));

    let current = 1;
    timersRef.current[cardIdx] = setInterval(() => {
      current += 1;
      setStepCounts((prev) => ({ ...prev, [cardIdx]: current }));
      if (current >= totalSteps) {
        clearInterval(timersRef.current[cardIdx]);
        delete timersRef.current[cardIdx];
      }
    }, 420);
  };

  return (
    <section id="pilares" className="pilares-section fi">
      <div className="pilares-header">
        <span className="pilares-badge">{t('pilares.badge')}</span>
        <h2 className="sec-title">{t('pilares.title')}</h2>
        <p className="sec-subtitle">{t('pilares.subtitle')}</p>
      </div>

      <div className="pilares-grid">
        {Array.isArray(items) &&
          items.map((item, idx) => {
            const steps = Array.isArray(item.simSteps) ? item.simSteps : [];
            const shown = stepCounts[idx] || 0;
            const isRunning = shown > 0 && shown < steps.length;
            const isDone = shown >= steps.length && steps.length > 0;

            return (
              <article key={idx} className="pilar-card">
                <div className="pilar-icon-box">
                  <i className={item.icon}></i>
                </div>
                <h3 className="pilar-title">{item.title}</h3>
                <p className="pilar-desc">{item.desc}</p>

                <div className="pilar-tags">
                  {Array.isArray(item.tags) &&
                    item.tags.map((tag) => (
                      <span key={tag} className="pilar-tag">
                        {tag}
                      </span>
                    ))}
                </div>

                {shown > 0 && (
                  <div className="pilar-sim-console" aria-live="polite">
                    {steps.slice(0, shown).map((step, sIdx) => (
                      <div key={sIdx} className={`pilar-sim-line tone-${step.tone || 'info'}`}>
                        {step.text}
                      </div>
                    ))}
                  </div>
                )}

                <div className="pilar-sim-footer">
                  <button
                    type="button"
                    className={`pilar-sim-btn ${isDone ? 'is-done' : ''}`}
                    onClick={() => runSimulation(idx, steps.length)}
                    disabled={isRunning}
                  >
                    <i className={`fas ${isRunning ? 'fa-spinner fa-spin' : isDone ? 'fa-redo' : 'fa-play'}`}></i>
                    <span>
                      {isRunning
                        ? t('pilares.simRunning')
                        : isDone
                        ? t('pilares.simReplay')
                        : item.simLabel}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
      </div>
    </section>
  );
}
