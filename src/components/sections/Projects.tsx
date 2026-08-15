import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { ExternalLink } from 'lucide-react';
import { Section } from '../ui/Section';
import { PROJECTS } from '../../constants/data';

// Color map per project type
const typeColors: Record<string, { bg: string; text: string; accent: string }> = {
  'Healthcare Platform': { bg: 'rgba(76, 175, 80, 0.12)', text: '#2e7d32', accent: '#4caf50' },
  'AI / SaaS':          { bg: 'rgba(63, 81, 181, 0.12)', text: '#1a237e', accent: '#3f51b5' },
  'SaaS Platform':      { bg: 'rgba(245, 166, 35, 0.12)', text: '#b76e00', accent: '#F5A623' },
  'Full Stack':         { bg: 'rgba(233, 30, 99, 0.12)', text: '#880e4f', accent: '#e91e63' },
};

const illustrationColors = [
  { bg: '#e8f4e8', dot: '#4caf50', line: '#a5d6a7' },
  { bg: '#e8eaf6', dot: '#3f51b5', line: '#9fa8da' },
  { bg: '#fff3e0', dot: '#F5A623', line: '#ffe082' },
  { bg: '#fce4ec', dot: '#e91e63', line: '#f48fb1' },
];

interface ProjectCardProps {
  project: (typeof PROJECTS)[0];
  index: number;
  total: number;
  progress: any;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, total, progress }) => {
  const color = typeColors[project.type] || typeColors['SaaS Platform'];
  const illus = illustrationColors[index % illustrationColors.length];

  // Card only begins scaling down when the next card enters the stack
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scaleStart = (index + 1) / total;
  
  const scale = useTransform(
    progress,
    [0, scaleStart, 1],
    [1, 1, targetScale]
  );

  // Soft depth dim (max 0.12) activates only when covered by subsequent cards
  const maxOverlay = index === total - 1 ? 0 : 0.12;
  const overlayOpacity = useTransform(
    progress,
    [0, scaleStart, 1],
    [0, 0, maxOverlay]
  );

  return (
    <div
      className="project-card-wrapper"
      style={{
        position: 'sticky',
        top: `calc(90px + ${index * 26}px)`,
        zIndex: index + 1,
        marginBottom: index === total - 1 ? '0' : '6rem',
      }}
    >
      <motion.div
        className="card-hover project-grid project-card-motion"
        style={{
          scale,
          transformOrigin: 'top center',
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: '24px',
          overflow: 'hidden',
          boxShadow: `0 ${10 + index * 6}px 40px rgba(0, 0, 0, 0.15)`,
          position: 'relative',
        }}
      >
        {/* Darkening depth overlay as card gets covered */}
        {index < total - 1 && (
          <motion.div
            className="project-card-overlay"
            style={{
              position: 'absolute',
              inset: 0,
              background: '#000',
              opacity: overlayOpacity,
              pointerEvents: 'none',
              zIndex: 20,
              borderRadius: '24px',
            }}
          />
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            width: '100%',
          }}
          className="project-grid-inner"
        >
          {/* Visual side */}
          <div
            style={{
              background: illus.bg,
              padding: '2.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '280px',
              order: index % 2 === 0 ? 2 : 1,
            }}
            className="project-visual"
          >
            {/* Abstract project illustration */}
            <div
              style={{
                width: '100%',
                maxWidth: '280px',
                background: 'white',
                borderRadius: '16px',
                padding: '22px',
                boxShadow: '0 12px 36px rgba(0,0,0,0.08)',
                transition: 'transform 0.3s ease',
              }}
            >
              {/* Mock browser bar */}
              <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
                <div style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#ff5f57' }} />
                <div style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#febc2e' }} />
                <div style={{ width: '9px', height: '9px', borderRadius: '50%', background: '#28c840' }} />
              </div>
              {/* Content bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                <div style={{ height: '11px', borderRadius: '6px', background: illus.line, width: '60%' }} />
                <div style={{ height: '8px', borderRadius: '4px', background: illus.line, opacity: 0.6, width: '90%' }} />
                <div style={{ height: '8px', borderRadius: '4px', background: illus.line, opacity: 0.4, width: '75%' }} />
                <div
                  style={{
                    height: '44px',
                    borderRadius: '10px',
                    background: illus.bg,
                    border: `1px solid ${illus.line}`,
                    marginTop: '8px',
                  }}
                />
                <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                  <div style={{ height: '26px', borderRadius: '6px', background: illus.dot, flex: 1 }} />
                  <div style={{ height: '26px', borderRadius: '6px', background: illus.line, flex: 2 }} />
                </div>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div
            style={{
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              order: index % 2 === 0 ? 1 : 2,
            }}
          >
            {/* Type badge */}
            <span
              style={{
                display: 'inline-block',
                padding: '5px 14px',
                borderRadius: '999px',
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                background: color.bg,
                color: color.text,
                marginBottom: '1rem',
                alignSelf: 'flex-start',
              }}
            >
              {project.type}
            </span>

            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.65rem',
                fontWeight: 400,
                color: 'var(--color-foreground)',
                margin: '0 0 0.3rem',
              }}
            >
              {project.title}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.82rem',
                color: 'var(--color-accent)',
                fontWeight: 600,
                marginBottom: '1rem',
              }}
            >
              {project.subtitle}
            </p>

            <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
              {project.description}
            </p>

            {/* Tech tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
              {project.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    padding: '3px 10px',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    background: 'var(--color-surface-2)',
                    color: 'var(--color-muted)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Highlights */}
            <ul style={{ margin: '0 0 1.5rem', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {project.highlights.slice(0, 2).map((h, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', color: 'var(--color-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: color.accent, marginTop: '7px', flexShrink: 0 }} />
                  {h}
                </li>
              ))}
            </ul>

            {/* Links */}
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              {project.linkLive ? (
                <a
                  href={project.linkLive}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 20px',
                    borderRadius: '8px',
                    background: 'var(--color-accent)',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    textDecoration: 'none',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-accent-dark)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--color-accent)')}
                >
                  View Project <ExternalLink size={14} />
                </a>
              ) : (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 20px',
                    borderRadius: '8px',
                    background: 'var(--color-surface-2)',
                    color: 'var(--color-muted)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  Confidential
                </span>
              )}
              {project.linkGithub && (
                <a
                  href={project.linkGithub}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    background: 'var(--color-surface-2)',
                    color: 'var(--color-muted)',
                    border: '1px solid var(--color-border)',
                    transition: 'all 0.2s',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-foreground)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-muted)';
                  }}
                >
                  <FaGithub size={18} />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const Projects = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <Section id="projects" style={{ background: 'var(--color-background)', padding: '100px 0 140px' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '4rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Featured Work</div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
              fontWeight: 400,
              color: 'var(--color-foreground)',
              margin: 0,
            }}
          >
            Projects
          </h2>
          <div style={{ width: '48px', height: '4px', background: 'var(--color-accent)', borderRadius: '2px', marginTop: '1rem' }} />
        </motion.div>

        {/* Stacked Cards Container */}
        <div ref={containerRef} style={{ position: 'relative' }}>
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              total={PROJECTS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .project-card-wrapper {
            position: relative !important;
            top: auto !important;
            margin-bottom: 2rem !important;
          }
          .project-card-motion {
            transform: none !important;
          }
          .project-card-overlay {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .project-grid-inner { grid-template-columns: 1fr !important; }
          .project-visual { order: 1 !important; min-height: 200px !important; }
        }
      `}</style>
    </Section>
  );
};

