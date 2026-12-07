import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './Trajetoria.css';

export default function Trajetoria() {
  const { t } = useTranslation();
  const items = t('trajetoria.items', { returnObjects: true }) || [];
  const total = Array.isArray(items) ? items.length : 0;

  const [activeIdx, setActiveIdx] = useState(0);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);

  const isPaused = isCardHovered || isManualPaused;

  const nextItem = () => {
    if (total <= 1) return;
    setActiveIdx((prev) => (prev + 1) % total);
  };

  const prevItem = () => {
    if (total <= 1) return;
    setActiveIdx((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    if (isCardHovered || isManualPaused || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 3800);
    return () => clearInterval(timer);
  }, [isCardHovered, isManualPaused, total, activeIdx]);

  return (
    <section id="trajetoria" className="fi">
      <div className="traj-header">
        <h2 className="sec-title">{t('trajetoria.title')}</h2>
        <div className="traj-hint-pill">
          <i className="fas fa-sync-alt"></i>
          <span>{t('trajetoria.hint')}</span>
        </div>
      </div>

      <div className="traj-wheel-shell">
        <div className="traj-wheel-stage">
          {Array.isArray(items) &&
            items.map((item, idx) => {
              let positionClass = 'is-hidden';
              let onCardClick;
              const isActive = idx === activeIdx;

              if (isActive) {
                positionClass = 'is-active';
              } else if (idx === (activeIdx - 1 + total) % total) {
                positionClass = 'is-prev';
                onCardClick = prevItem;
              } else if (idx === (activeIdx + 1) % total) {
                positionClass = 'is-next';
                onCardClick = nextItem;
              }

              const statusType = item.statusType || 'current';

              return (
                <article
                  key={idx}
                  className={`traj-wheel-card ${positionClass} status-${statusType}`}
                  onClick={onCardClick}
                  onMouseEnter={isActive ? () => setIsCardHovered(true) : undefined}
                  onMouseLeave={isActive ? () => setIsCardHovered(false) : undefined}
                  aria-hidden={!isActive}
                >
                  <div className="traj-card-top">
                    <div className="traj-card-meta-left">
                      <span className={`traj-status-pill pill-${statusType}`}>
                        {statusType === 'current' && <span className="traj-live-dot" />}
                        {statusType === 'academic' && <i className="fas fa-graduation-cap" />}
                        {statusType === 'past' && <i className="fas fa-history" />}
                        <span>{item.statusLabel}</span>
                      </span>
                      <span className="traj-card-date">{item.date}</span>
                    </div>
                    {item.tag && <span className="traj-card-tag">{item.tag}</span>}
                  </div>

                  <h4 className="traj-card-role">{item.role}</h4>
                  <p className="traj-card-desc">{item.desc}</p>

                  {isActive && (
                    <div className="traj-progress-track">
                      <div
                        key={activeIdx}
                        className={`traj-progress-fill ${isPaused ? 'is-paused' : ''}`}
                      />
                    </div>
                  )}
                </article>
              );
            })}
        </div>

        <div className="traj-wheel-controls">
          <button
            type="button"
            className="traj-ctrl-btn"
            onClick={prevItem}
            aria-label="Anterior"
            title="Anterior"
          >
            <i className="fas fa-chevron-up"></i>
          </button>

          <div className="traj-dots">
            {Array.isArray(items) &&
              items.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`traj-dot ${idx === activeIdx ? 'active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Item ${idx + 1}`}
                />
              ))}
          </div>

          <button
            type="button"
            className="traj-ctrl-btn"
            onClick={() => setIsManualPaused((p) => !p)}
            aria-label={isManualPaused ? t('trajetoria.play') : t('trajetoria.pause')}
            title={isManualPaused ? t('trajetoria.play') : t('trajetoria.pause')}
          >
            <i className={`fas ${isManualPaused ? 'fa-play' : 'fa-pause'}`}></i>
          </button>

          <button
            type="button"
            className="traj-ctrl-btn"
            onClick={nextItem}
            aria-label="Próximo"
            title="Próximo"
          >
            <i className="fas fa-chevron-down"></i>
          </button>

          <span className="traj-counter">
            {String(activeIdx + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
}
