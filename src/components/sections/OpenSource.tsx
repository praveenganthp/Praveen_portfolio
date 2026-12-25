import { motion } from 'framer-motion';
import { GitMerge, GitPullRequest, ArrowUpRight } from 'lucide-react';
import { Section } from '../ui/Section';
import { OPEN_SOURCE } from '../../constants/data';

export const OpenSource = () => {
  return (
    <Section id="opensource" style={{ background: 'var(--color-surface-2)', padding: '90px 0', borderTop: '1px solid var(--color-border-soft)', borderBottom: '1px solid var(--color-border-soft)' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '2.5rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Open Source</div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.8rem, 3.2vw, 2.5rem)',
              fontWeight: 600,
              color: 'var(--color-foreground)',
              margin: '0 0 0.6rem',
              letterSpacing: '-0.02em',
            }}
          >
            Upstream Contributions
          </h2>
          <p style={{ maxWidth: '40rem', color: 'var(--color-muted)', fontSize: '0.96rem', lineHeight: 1.65 }}>
            Pull requests submitted to widely used open-source AI and automation developer tools.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {OPEN_SOURCE.map((pr, index) => {
            const merged = pr.status === 'Merged';
            return (
              <motion.a
                key={`${pr.repo}-${pr.number}`}
                href={pr.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="card-hover"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '1.4rem',
                  borderRadius: '16px',
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  textDecoration: 'none',
                  color: 'inherit',
                  height: '100%',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-foreground)' }}>
                    {pr.repo} <span style={{ color: 'var(--color-muted)', fontWeight: 500 }}>#{pr.number}</span>
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '3px 9px',
                      borderRadius: '999px',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      background: merged ? 'rgba(22, 163, 74, 0.12)' : 'rgba(2, 132, 199, 0.12)',
                      color: merged ? '#15803d' : '#0369a1',
                    }}
                  >
                    {merged ? <GitMerge size={11} /> : <GitPullRequest size={11} />}
                    {pr.status}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    color: 'var(--color-foreground)',
                    lineHeight: 1.4,
                    marginBottom: '0.5rem',
                  }}
                >
                  {pr.title}
                </h3>

                <p style={{ fontSize: '0.82rem', color: 'var(--color-muted)', lineHeight: 1.55, marginBottom: '1rem', flex: 1 }}>
                  {pr.summary}
                </p>

                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: 'var(--color-accent-dark)',
                  }}
                >
                  View Pull Request <ArrowUpRight size={13} />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
