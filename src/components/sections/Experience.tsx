import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '../ui/Section';
import { EXPERIENCE } from '../../constants/data';
import { PaperCard } from '../ui/PaperCard';
import { FileText, Layers } from 'lucide-react';

export const Experience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number | 'all'>('all');

  const filteredExperience =
    activeTab === 'all'
      ? EXPERIENCE
      : EXPERIENCE.filter((exp) => exp.id === activeTab);

  return (
    <Section
      id="experience"
      style={{
        background: 'var(--color-surface)',
        padding: '100px 0',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>
            Work Experience
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
              fontWeight: 700,
              color: 'var(--color-foreground)',
              margin: '0 0 1rem',
              letterSpacing: '-0.02em',
            }}
          >
            Where I've Worked
          </h2>
          <p
            style={{
              maxWidth: '38rem',
              color: 'var(--color-muted)',
              fontSize: '1.05rem',
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            A paper-inspired timeline of full stack roles, enterprise platforms, and production engineering impact.
          </p>
        </motion.div>

        {/* Clean Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '3.5rem',
          }}
        >
          <button
            onClick={() => setActiveTab('all')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 18px',
              borderRadius: '999px',
              border: '1px solid',
              borderColor: activeTab === 'all' ? 'var(--color-foreground)' : 'var(--color-border)',
              background: activeTab === 'all' ? 'var(--color-foreground)' : 'transparent',
              color: activeTab === 'all' ? '#ffffff' : 'var(--color-muted)',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'all 0.22s ease',
            }}
          >
            <Layers style={{ width: '14px', height: '14px' }} />
            All Roles ({EXPERIENCE.length})
          </button>

          {EXPERIENCE.map((exp) => (
            <button
              key={exp.id}
              onClick={() => setActiveTab(exp.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 18px',
                borderRadius: '999px',
                border: '1px solid',
                borderColor: activeTab === exp.id ? 'var(--color-accent)' : 'var(--color-border)',
                background: activeTab === exp.id ? 'rgba(245, 166, 35, 0.12)' : 'transparent',
                color: activeTab === exp.id ? 'var(--color-accent-dark)' : 'var(--color-muted)',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
                transition: 'all 0.22s ease',
              }}
            >
              <FileText style={{ width: '14px', height: '14px' }} />
              {exp.company}
            </button>
          ))}
        </motion.div>

        {/* Paper Stream Timeline Layout */}
        <div style={{ position: 'relative', paddingLeft: '1.75rem', borderLeft: '2px dashed var(--color-border)' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              {filteredExperience.map((exp, index) => (
                <div key={exp.id} style={{ position: 'relative' }}>
                  {/* Timeline Dot Indicator */}
                  <div
                    style={{
                      position: 'absolute',
                      left: '-2.35rem',
                      top: '28px',
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      background: 'var(--color-accent)',
                      border: '3px solid var(--color-surface)',
                      boxShadow: '0 0 0 2px var(--color-accent), 0 2px 8px rgba(245, 166, 35, 0.4)',
                      zIndex: 3,
                    }}
                  />

                  <PaperCard experience={exp} index={index} />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
};
