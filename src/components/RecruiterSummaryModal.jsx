import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { C } from '../config';
import './RecruiterSummaryModal.css';

const TOP_STACK = [
  'Node.js',
  'Python / FastAPI',
  'TypeScript',
  'PostgreSQL',
  'Docker',
  'QA / ERP',
  'React'
];

export default function RecruiterSummaryModal({ isOpen, onClose }) {
  const { t, i18n } = useTranslation();
  const [copied, setCopied] = useState(false);

  const isPt = i18n.language === 'pt';
  const topProjects = [
    {
      name: 'PayLedger API',
      stack: 'Python • FastAPI • PostgreSQL',
      summary: isPt
        ? 'Carteira digital ACID em BIGINT, locks contra deadlock, Idempotency-Key e HMAC-SHA256.'
        : 'ACID digital wallet in BIGINT cents, deadlock-safe locks, Idempotency-Key & HMAC-SHA256.',
      url: `https://github.com/${C.githubUser}/payledger-api`
    },
    {
      name: 'Nexus Bridge',
      stack: 'Node.js • Express • PostgreSQL',
      summary: isPt
        ? 'Conciliação ERP com retenção de anomalias em Dead-Letter Queue (DLQ) e telemetria SSE.'
        : 'ERP financial reconciliation with Dead-Letter Queue (DLQ) retention & real-time SSE.',
      url: `https://github.com/${C.githubUser}/nexus-erp-bridge`
    },
    {
      name: 'Axon Workflow Engine',
      stack: 'Node.js • PostgreSQL • React 19',
      summary: isPt
        ? 'Orquestrador de agentes IA e grafos DAG (ordenação topológica de Kahn) com banco Dual-Mode.'
        : 'AI agent orchestrator & DAG execution engine (Kahn topological sort) with Dual-Mode DB.',
      url: `https://github.com/${C.githubUser}/axon-workflow-engine`
    }
  ];

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(C.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSchedule = () => {
    onClose();
    setTimeout(() => {
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const encodedWa = encodeURIComponent(t('contato.waText'));

  return (
    <div
      className="recruiter-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t('recruiterModal.role')}
    >
      <div className="recruiter-modal" onClick={(e) => e.stopPropagation()}>
        <div className="recruiter-top">
          <span className="recruiter-badge">{t('recruiterModal.badge')}</span>
          <button
            type="button"
            className="recruiter-close"
            onClick={onClose}
            aria-label="Close"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <h2 className="recruiter-name">{C.nome}</h2>
        <p className="recruiter-role">{t('recruiterModal.role')}</p>

        <div className="recruiter-avail">
          <span className="recruiter-avail-dot" />
          <span>{t('recruiterModal.availability')}</span>
        </div>

        <div className="recruiter-section">
          <h4>{t('recruiterModal.stackLabel')}</h4>
          <div className="recruiter-chips">
            {TOP_STACK.map((item) => (
              <span key={item} className="recruiter-chip">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="recruiter-section">
          <h4>{t('recruiterModal.projectsLabel')}</h4>
          <div className="recruiter-projects">
            {topProjects.map((proj) => (
              <a
                key={proj.name}
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="recruiter-proj-row"
              >
                <div>
                  <div className="recruiter-proj-title">
                    <strong>{proj.name}</strong>
                    <span className="recruiter-proj-stack">{proj.stack}</span>
                  </div>
                  <p className="recruiter-proj-desc">{proj.summary}</p>
                </div>
                <i className="fas fa-external-link-alt"></i>
              </a>
            ))}
          </div>
        </div>

        <div className="recruiter-section">
          <h4>{t('recruiterModal.experienceLabel')}</h4>
          <p className="recruiter-exp-text">{t('recruiterModal.experienceText')}</p>
        </div>

        <div className="recruiter-actions">
          <button type="button" className="rec-btn rec-btn-primary" onClick={handleCopy}>
            <i className={`fas ${copied ? 'fa-check' : 'fa-copy'}`}></i>
            <span>{copied ? t('contato.copied') : t('contato.btnCopyEmail')}</span>
          </button>
          <button type="button" className="rec-btn rec-btn-secondary" onClick={handleSchedule}>
            <i className="fas fa-calendar-alt"></i>
            <span>{t('recruiterModal.scheduleBtn')}</span>
          </button>
          <a
            href={`https://wa.me/${C.whatsapp}?text=${encodedWa}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rec-btn rec-btn-secondary"
          >
            <i className="fab fa-whatsapp"></i>
            <span>WhatsApp</span>
          </a>
          <a
            href={`https://linkedin.com/in/${C.linkedinUser}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rec-btn rec-btn-secondary"
          >
            <i className="fab fa-linkedin"></i>
            <span>LinkedIn</span>
          </a>
          <a
            href={`https://github.com/${C.githubUser}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rec-btn rec-btn-secondary"
          >
            <i className="fab fa-github"></i>
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
}
