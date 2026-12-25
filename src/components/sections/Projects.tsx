import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { ExternalLink, Lock, Sparkles } from 'lucide-react';
import { Section } from '../ui/Section';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../../constants/data';

const typeColors: Record<string, { bg: string; text: string; accent: string; softBg: string; line: string }> = {
  'AI & Security':       { bg: 'rgba(15, 118, 110, 0.12)', text: '#0f766e', accent: '#0f766e', softBg: '#e6f4f1', line: '#99d5cc' },
  'Security / Full Stack': { bg: 'rgba(63, 81, 181, 0.12)', text: '#1a237e', accent: '#3f51b5', softBg: '#e8eaf6', line: '#9fa8da' },
  'AI & Desktop':        { bg: 'rgba(124, 58, 237, 0.12)', text: '#5b21b6', accent: '#7c3aed', softBg: '#f1ebff', line: '#c4b5fd' },
  'Enterprise SaaS':     { bg: 'rgba(245, 166, 35, 0.14)', text: '#92400e', accent: '#d97706', softBg: '#fff5e0', line: '#fcd34d' },
  'AI / Healthcare':     { bg: 'rgba(16, 185, 129, 0.12)', text: '#065f46', accent: '#10b981', softBg: '#e6f7f0', line: '#86efac' },
  'AI / Web':            { bg: 'rgba(14, 165, 233, 0.12)', text: '#075985', accent: '#0284c7', softBg: '#e6f4fb', line: '#7dd3fc' },
  'Healthcare Platform': { bg: 'rgba(76, 175, 80, 0.12)', text: '#2e7d32', accent: '#4caf50', softBg: '#e8f4e8', line: '#a5d6a7' },
  'Desktop App':         { bg: 'rgba(100, 116, 139, 0.14)', text: '#334155', accent: '#475569', softBg: '#f1f5f9', line: '#cbd5e1' },
  'Mobile / Edge AI':    { bg: 'rgba(234, 88, 12, 0.12)', text: '#9a3412', accent: '#ea580c', softBg: '#ffefe6', line: '#fdba74' },
  'Full Stack':          { bg: 'rgba(233, 30, 99, 0.12)', text: '#880e4f', accent: '#e91e63', softBg: '#fce4ec', line: '#f48fb1' },
  'SaaS Platform':       { bg: 'rgba(245, 166, 35, 0.12)', text: '#b76e00', accent: '#F5A623', softBg: '#fff3e0', line: '#ffe082' },
};

const ProjectCard: React.FC<{ project: ProjectItem; index: number }> = ({ project, index }) => {
  const color = typeColors[project.type] || typeColors['SaaS Platform'];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
      className="card-hover"
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-surface)',
        border: project.featured ? `1px solid ${color.line}` : '1px solid var(--color-border)',
        borderRadius: '20px',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      {/* Top accent strip */}
      <div
        style={{
          height: '6px',
          width: '100%',
          background: `linear-gradient(90deg, ${color.accent}, ${color.line})`,
        }}
      />

      <div
        style={{
          padding: '1.5rem 1.6rem 1.6rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
        }}
      >
        {/* Badges row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.5rem',
            marginBottom: '0.9rem',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              padding: '4px 12px',
              borderRadius: '999px',
              fontSize: '0.7rem',
              fontWeight: 700,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              background: color.bg,
              color: color.text,
            }}
          >
            {project.type}
          </span>

          {project.featured && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.7rem',
                fontWeight: 600,
                color: 'var(--color-accent-dark)',
              }}
            >
              <Sparkles size={12} /> Featured
            </span>
          )}
        </div>

        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.3rem',
            fontWeight: 600,
            color: 'var(--color-foreground)',
            margin: '0 0 0.25rem',
            lineHeight: 1.25,
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.8rem',
            color: 'var(--color-accent-dark)',
            fontWeight: 600,
            marginBottom: '0.8rem',
          }}
        >
          {project.subtitle}
        </p>

        <p
          style={{
            color: 'var(--color-muted)',
            fontSize: '0.875rem',
            lineHeight: 1.65,
            marginBottom: '1rem',
          }}
        >
          {project.description}
        </p>

        {/* Highlights */}
        <ul
          style={{
            margin: '0 0 1.1rem',
            padding: 0,
            listStyle: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.45rem',
          }}
        >
          {project.highlights.map((h, i) => (
            <li
              key={i}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                color: 'var(--color-muted)',
                fontSize: '0.81rem',
                lineHeight: 1.55,
              }}
            >
              <span
                style={{
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  background: color.accent,
                  marginTop: '7px',
                  flexShrink: 0,
                }}
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem', marginTop: 'auto' }}>
          {project.tech.slice(0, 7).map((t) => (
            <span
              key={t}
              style={{
                padding: '3px 9px',
                borderRadius: '999px',
                fontSize: '0.72rem',
                fontWeight: 600,
                background: 'var(--color-surface-2)',
                color: 'var(--color-foreground)',
                border: '1px solid var(--color-border)',
              }}
            >
              {t}
            </span>
          ))}
          {project.tech.length > 7 && (
            <span
              style={{
                padding: '3px 8px',
                borderRadius: '999px',
                fontSize: '0.72rem',
                fontWeight: 600,
                color: 'var(--color-muted)',
              }}
            >
              +{project.tech.length - 7}
            </span>
          )}
        </div>

        {/* Footer links */}
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap', paddingTop: '0.85rem', borderTop: '1px solid var(--color-border-soft)' }}>
          {project.linkLive && (
            <a
              href={project.linkLive}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '8px',
                background: 'var(--color-accent)',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.8rem',
                textDecoration: 'none',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-accent-dark)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-accent)')}
            >
              Live Demo <ExternalLink size={13} />
            </a>
          )}

          {project.linkGithub && (
            <a
              href={project.linkGithub}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '8px',
                background: project.linkLive ? 'var(--color-surface-2)' : 'var(--color-foreground)',
                color: project.linkLive ? 'var(--color-foreground)' : '#fff',
                border: '1px solid var(--color-border)',
                fontWeight: 600,
                fontSize: '0.8rem',
                textDecoration: 'none',
                transition: 'opacity 0.2s',
              }}
            >
              <FaGithub size={15} /> Source Code
            </a>
          )}

          {!project.linkLive && !project.linkGithub && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 13px',
                borderRadius: '8px',
                background: 'var(--color-surface-2)',
                color: 'var(--color-muted)',
                fontWeight: 600,
                fontSize: '0.78rem',
                border: '1px solid var(--color-border)',
              }}
            >
              <Lock size={12} /> {project.statusLabel || 'Confidential'}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <Section id="projects" style={{ background: 'var(--color-background)', padding: '100px 0' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '2.5rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Featured Work</div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
              fontWeight: 600,
              color: 'var(--color-foreground)',
              margin: '0 0 0.75rem',
              letterSpacing: '-0.02em',
            }}
          >
            Projects &amp; Production Systems
          </h2>
          <p style={{ maxWidth: '42rem', color: 'var(--color-muted)', fontSize: '0.98rem', lineHeight: 1.65 }}>
            A curated mix of applied AI platforms, security tooling, end-to-end encrypted messaging, desktop/mobile apps, and enterprise systems shipped at work.
          </p>
          <div style={{ width: '48px', height: '4px', background: 'var(--color-accent)', borderRadius: '2px', marginTop: '1rem' }} />
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginBottom: '2.5rem',
          }}
        >
          {PROJECT_CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '999px',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--color-foreground)' : 'var(--color-border)',
                  background: isActive ? 'var(--color-foreground)' : 'var(--color-surface)',
                  color: isActive ? '#ffffff' : 'var(--color-muted)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {category} <span style={{ opacity: 0.7, marginLeft: '4px' }}>({count})</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Project Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '1.5rem',
          }}
          className="projects-responsive-grid"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .projects-responsive-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </Section>
  );
};
