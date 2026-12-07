import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { C } from '../config';
import './CommandPalette.css';

export default function CommandPalette({ isOpen, onClose, theme, onToggleTheme }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [toastMsg, setToastMsg] = useState('');
  const inputRef = useRef(null);

  const commands = useMemo(() => {
    const isPt = i18n.language === 'pt';
    return [
      {
        id: 'sec-hero',
        icon: 'fas fa-terminal',
        label: isPt ? 'Ir para Início & Terminal' : 'Go to Home & Terminal',
        hint: '#hero',
        action: () => {
          navigate('/');
          setTimeout(() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' }), 60);
        }
      },
      {
        id: 'sec-pilares',
        icon: 'fas fa-layer-group',
        label: isPt ? 'Ir para Pilares Backend' : 'Go to Backend Pillars',
        hint: '#pilares',
        action: () => {
          navigate('/');
          setTimeout(() => document.getElementById('pilares')?.scrollIntoView({ behavior: 'smooth' }), 60);
        }
      },
      {
        id: 'sec-projetos',
        icon: 'fas fa-code',
        label: isPt ? 'Ir para Projetos (Stories)' : 'Go to Projects (Stories)',
        hint: '#projetos',
        action: () => {
          navigate('/');
          setTimeout(() => document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' }), 60);
        }
      },
      {
        id: 'sec-trajetoria',
        icon: 'fas fa-sync-alt',
        label: isPt ? 'Ir para Trajetória' : 'Go to Trajectory',
        hint: '#trajetoria',
        action: () => {
          navigate('/');
          setTimeout(() => document.getElementById('trajetoria')?.scrollIntoView({ behavior: 'smooth' }), 60);
        }
      },
      {
        id: 'sec-contato',
        icon: 'fas fa-envelope',
        label: isPt ? 'Ir para Contato & Agenda' : 'Go to Contact & Calendar',
        hint: '#contato',
        action: () => {
          navigate('/');
          setTimeout(() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' }), 60);
        }
      },
      {
        id: 'sec-certs',
        icon: 'fas fa-certificate',
        label: isPt ? 'Abrir Certificações' : 'Open Certifications',
        hint: '/certificados',
        action: () => navigate('/certificados')
      },
      {
        id: 'proj-payledger',
        icon: 'fab fa-github',
        label: 'PayLedger API (Python / FastAPI / PostgreSQL)',
        hint: 'GitHub ↗',
        action: () => window.open(`https://github.com/${C.githubUser}/payledger-api`, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'proj-nexus',
        icon: 'fab fa-github',
        label: 'Nexus Bridge (Node.js / ERP / DLQ)',
        hint: 'GitHub ↗',
        action: () => window.open(`https://github.com/${C.githubUser}/nexus-erp-bridge`, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'ext-github',
        icon: 'fab fa-github',
        label: `GitHub (@${C.githubUser})`,
        hint: 'github.com',
        action: () => window.open(`https://github.com/${C.githubUser}`, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'ext-linkedin',
        icon: 'fab fa-linkedin',
        label: `LinkedIn (${C.linkedinUser})`,
        hint: 'linkedin.com',
        action: () => window.open(`https://linkedin.com/in/${C.linkedinUser}`, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'act-copy-email',
        icon: 'fas fa-copy',
        label: isPt ? `Copiar E-mail (${C.email})` : `Copy Email (${C.email})`,
        hint: isPt ? 'Ação' : 'Action',
        keepOpenForToast: true,
        action: () => {
          navigator.clipboard?.writeText(C.email);
          setToastMsg(t('cmdk.copiedToast'));
          setTimeout(() => {
            setToastMsg('');
            onClose();
          }, 1100);
        }
      },
      {
        id: 'act-theme',
        icon: theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon',
        label: isPt ? 'Alternar Tema (Claro / Escuro)' : 'Toggle Theme (Light / Dark)',
        hint: theme.toUpperCase(),
        action: () => onToggleTheme({ target: { checked: theme !== 'dark' } })
      },
      {
        id: 'act-lang',
        icon: 'fas fa-globe',
        label: isPt ? 'Switch Language to English (EN)' : 'Mudar Idioma para Português (PT)',
        hint: isPt ? 'EN' : 'PT',
        action: () => i18n.changeLanguage(isPt ? 'en' : 'pt')
      }
    ];
  }, [i18n.language, theme, navigate, onClose, onToggleTheme, t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIdx(0);
      setToastMsg('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        e.preventDefault();
        const item = filtered[selectedIdx];
        item.action();
        if (!item.keepOpenForToast) onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, filtered, selectedIdx, onClose]);

  if (!isOpen) return null;

  return (
    <div className="cmdk-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command Palette">
      <div className="cmdk-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmdk-input-row">
          <i className="fas fa-search cmdk-search-icon"></i>
          <input
            ref={inputRef}
            type="text"
            className="cmdk-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('cmdk.placeholder')}
          />
          <kbd className="cmdk-esc">ESC</kbd>
        </div>

        {toastMsg && (
          <div className="cmdk-toast">
            <i className="fas fa-check-circle"></i> {toastMsg}
          </div>
        )}

        <div className="cmdk-list">
          {filtered.length === 0 ? (
            <div className="cmdk-empty">{t('cmdk.empty')}</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`cmdk-item ${idx === selectedIdx ? 'selected' : ''}`}
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => {
                  item.action();
                  if (!item.keepOpenForToast) onClose();
                }}
              >
                <span className="cmdk-item-left">
                  <i className={item.icon}></i>
                  <span>{item.label}</span>
                </span>
                <span className="cmdk-item-hint">{item.hint}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
