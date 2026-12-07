import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { C } from '../config';
import RecruiterSummaryModal from './RecruiterSummaryModal';
import '../styles/index.css';
import './HeroInteractive.css';

function getBrtTime() {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export default function Hero() {
  const { t, i18n } = useTranslation();
  const logsStream = t('hero.logs', { returnObjects: true });
  const logs = Array.isArray(logsStream) ? logsStream : [];
  const [visibleLogs, setVisibleLogs] = useState(() => logs.slice(0, 8));
  const [resumeSeconds, setResumeSeconds] = useState(0);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isControlsHovered, setIsControlsHovered] = useState(false);
  const [cmdInput, setCmdInput] = useState('');
  const [brtTime, setBrtTime] = useState(getBrtTime);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const terminalBodyRef = useRef(null);
  const logIndexRef = useRef(Math.min(8, logs.length));

  const isDocked = isControlsHovered || isInputFocused;

  useEffect(() => {
    const clock = setInterval(() => setBrtTime(getBrtTime()), 30000);
    return () => clearInterval(clock);
  }, []);

  // Reset logs only when language changes
  useEffect(() => {
    setVisibleLogs(logs.slice(0, 8));
    logIndexRef.current = Math.min(8, logs.length);
  }, [i18n.language]);

  // 5s countdown before auto-resuming log stream
  useEffect(() => {
    if (resumeSeconds <= 0 || isInputFocused) return;
    const timer = setInterval(() => {
      setResumeSeconds((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resumeSeconds, isInputFocused]);

  // Live log stream (runs whenever not paused by countdown or input focus)
  useEffect(() => {
    if (resumeSeconds > 0 || isInputFocused || logs.length === 0) return;

    const interval = setInterval(() => {
      setVisibleLogs((prev) => {
        const nextLog = logs[logIndexRef.current % logs.length];
        logIndexRef.current = (logIndexRef.current + 1) % logs.length;

        if (prev.length >= 18) {
          return [...prev.slice(1), nextLog];
        }
        return [...prev, nextLog];
      });
    }, 1100);

    return () => clearInterval(interval);
  }, [resumeSeconds, isInputFocused, i18n.language]);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [visibleLogs]);

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setResumeSeconds(0);
      setVisibleLogs(logs.slice(0, 8));
      logIndexRef.current = Math.min(8, logs.length);
      setCmdInput('');
      return;
    }

    setResumeSeconds(5);
    let responseLines = [];

    if (cmd === 'help') {
      responseLines = [
        { text: 'Commands: curl /health | stack | projects | contact | clear', type: 'log-info' }
      ];
    } else if (cmd === 'curl /health' || cmd === 'health') {
      responseLines = [
        {
          text: JSON.stringify(
            {
              status: '200 OK',
              role: 'Backend Jr',
              remote: '100% Mon-Fri',
              timezone: 'BRT (UTC-3)',
              stack: ['Node.js', 'Python', 'PostgreSQL', 'Docker']
            },
            null,
            2
          ),
          type: 'log-json'
        }
      ];
    } else if (cmd === 'stack') {
      responseLines = [
        { text: 'Backend: Node.js, Python (FastAPI), TypeScript, Express', type: 'log-success' },
        { text: 'Data & Infra: PostgreSQL, SQL, Docker, GitHub Actions, QA', type: 'log-info' }
      ];
    } else if (cmd === 'projects') {
      responseLines = [
        { text: '01. PayLedger API (Python/FastAPI/PG - ACID & Idempotency)', type: 'log-json' },
        { text: '02. Nexus Bridge (Node.js/PG - ERP Reconciliation & DLQ)', type: 'log-json' },
        { text: '03. Axon Workflow Engine (DAG & AI Agents)', type: 'log-json' }
      ];
    } else if (cmd === 'contact') {
      responseLines = [
        { text: `Email: ${C.email} | GitHub: @${C.githubUser}`, type: 'log-success' },
        { text: `LinkedIn: linkedin.com/in/${C.linkedinUser}`, type: 'log-info' }
      ];
    } else {
      responseLines = [
        { text: `zsh: command not found: ${cmd}. Try 'help' or 'curl /health'.`, type: 'log-warning' }
      ];
    }

    setVisibleLogs((prev) => [
      ...prev.slice(-14),
      { text: `$ ${raw.trim()}`, type: 'log-cmd' },
      ...responseLines
    ]);
    setCmdInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(cmdInput);
  };

  return (
    <section id="hero" className="hero-section">
      <div className="hero-wrapper">
        <div className="hero-content">
          <div className="hero-live-pill">
            <span className="hero-live-dot" />
            <span>{t('hero.liveRemote')}</span>
            <span className="hero-live-sep">•</span>
            <span>{brtTime} BRT (UTC-3)</span>
          </div>

          <div
            style={{ color: 'var(--accent)', fontFamily: 'var(--mono)', fontSize: '1.2rem', marginBottom: '1rem', fontWeight: 'bold' }}
            id="heroName"
          >
            Aaron Nascimento
          </div>

          <h1
            className="hero-title"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', lineHeight: '1.1', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}
            dangerouslySetInnerHTML={{ __html: t('hero.title') }}
          />

          <p className="hero-desc">
            {t('hero.description')}
          </p>

          <div className="hero-actions">
            <a href="#projetos" className="btn-primary">{t('hero.btnSolutions')}</a>
            <a href="#contato" className="btn-secondary">{t('hero.btnContact')}</a>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsSummaryOpen(true)}
            >
              <i className="fas fa-bolt" style={{ marginRight: '6px' }}></i>
              {t('recruiterModal.triggerBtn')}
            </button>
          </div>

          <div className="hero-metrics">
            <div className="stat-item">
              <h3>{t('hero.metrics.m1Title')}</h3>
              <p>{t('hero.metrics.m1Desc')}</p>
            </div>
            <div className="stat-item">
              <h3>{t('hero.metrics.m2Title')}</h3>
              <p>{t('hero.metrics.m2Desc')}</p>
            </div>
            <div className="stat-item">
              <h3>{t('hero.metrics.m3Title')}</h3>
              <p>{t('hero.metrics.m3Desc')}</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div
            className={`terminal-window ${isDocked ? 'is-docked' : ''}`}
            data-tilt-locked={isDocked ? 'true' : 'false'}
          >
            <div className="terminal-header">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
              <span className="terminal-title">{t('hero.terminalTitle')}</span>
              <span className={`terminal-status-badge ${resumeSeconds > 0 ? 'is-paused' : 'is-live'}`}>
                {resumeSeconds > 0 ? `RESUME ${resumeSeconds}s` : 'LIVE'}
              </span>
            </div>
            <div className="terminal-body" ref={terminalBodyRef}>
              {visibleLogs.map((log, index) => (
                <p key={index} className={log.type}>{log.text}</p>
              ))}
              {resumeSeconds === 0 && !isInputFocused && <span className="terminal-cursor">_</span>}
            </div>
            <div
              className="terminal-chips"
              onMouseEnter={() => setIsControlsHovered(true)}
              onMouseLeave={() => setIsControlsHovered(false)}
            >
              {['curl /health', 'stack', 'projects', 'contact', 'clear'].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className="term-chip"
                  onClick={() => runCommand(chip)}
                >
                  {chip}
                </button>
              ))}
            </div>
            <form
              className="terminal-prompt-form"
              onSubmit={handleSubmit}
              onMouseEnter={() => setIsControlsHovered(true)}
              onMouseLeave={() => setIsControlsHovered(false)}
            >
              <span className="term-prompt-symbol">$</span>
              <input
                type="text"
                className="term-prompt-input"
                value={cmdInput}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                onChange={(e) => setCmdInput(e.target.value)}
                placeholder={t('hero.termPlaceholder')}
                aria-label="Terminal command input"
              />
            </form>
          </div>
        </div>
      </div>

      <RecruiterSummaryModal
        isOpen={isSummaryOpen}
        onClose={() => setIsSummaryOpen(false)}
      />
    </section>
  );
}
