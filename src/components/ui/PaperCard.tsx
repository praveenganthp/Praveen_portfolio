import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase, CheckCircle2, ArrowUpRight, Paperclip } from 'lucide-react';

interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string;
  highlights: string[];
}

interface PaperCardProps {
  experience: ExperienceItem;
  index: number;
}

export const PaperCard: React.FC<PaperCardProps> = ({ experience, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  const skillsMap: Record<number, string[]> = {
    1: ['React.js', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'MUI', 'WCAG 2.2'],
    2: ['React.js', 'Tailwind CSS', 'REST APIs', 'Agile / Scrum', 'UI Components'],
  };

  const techStack = skillsMap[experience.id] || ['React.js', 'TypeScript', 'Frontend'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 45, rotateX: -14, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.75,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        perspective: '1200px',
        marginBottom: '3rem',
        position: 'relative',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Underlying Stacked Paper Layer 2 (Creates physical 3D paper stack effect) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: '#f2eee6',
          borderRadius: '20px',
          border: '1px solid rgba(215, 210, 198, 0.7)',
          transform: index % 2 === 0 ? 'rotate(0.9deg) translate(3px, 4px)' : 'rotate(-0.8deg) translate(-3px, 4px)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Paper Sheet Card */}
      <motion.div
        animate={{
          y: isHovered ? -7 : 0,
          rotateX: isHovered ? -2.5 : 0,
          rotateY: isHovered ? (index % 2 === 0 ? 1.2 : -1.2) : 0,
        }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        style={{
          transformStyle: 'preserve-3d',
          background: 'linear-gradient(180deg, #FCFBF9 0%, #FAF8F5 100%)',
          borderRadius: '20px',
          border: '1px solid rgba(220, 215, 202, 0.85)',
          boxShadow: isHovered
            ? '0 25px 45px -12px rgba(0, 0, 0, 0.14), 0 10px 20px -5px rgba(245, 166, 35, 0.08), inset 0 1px 0 rgba(255,255,255,0.9)'
            : '0 8px 24px -6px rgba(0, 0, 0, 0.06), 0 2px 6px rgba(0, 0, 0, 0.03), inset 0 1px 0 rgba(255,255,255,0.9)',
          padding: '2.5rem 2.25rem 2.25rem 3.25rem', // Extra left padding for notebook binder line
          position: 'relative',
          overflow: 'hidden',
          transition: 'box-shadow 0.35s ease, border-color 0.35s ease',
          borderColor: isHovered ? 'rgba(245, 166, 35, 0.45)' : 'rgba(220, 215, 202, 0.85)',
        }}
      >
        {/* Notebook Lined Paper Background Effect */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(to bottom, transparent 27px, rgba(229, 225, 215, 0.4) 28px)
            `,
            backgroundSize: '100% 28px',
            pointerEvents: 'none',
            opacity: 0.7,
          }}
        />

        {/* Notebook Red Margin Line (Left side paper margin) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '2.4rem',
            width: '1px',
            background: 'rgba(239, 68, 68, 0.25)',
            pointerEvents: 'none',
            zIndex: 3,
          }}
        />

        {/* Notebook Ring Punch Holes (3 Binder Ring Cutouts on Left) */}
        <div
          style={{
            position: 'absolute',
            left: '0.75rem',
            top: 0,
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around',
            alignItems: 'center',
            padding: '2rem 0',
            pointerEvents: 'none',
            zIndex: 4,
          }}
        >
          {[1, 2, 3].map((hole) => (
            <div
              key={hole}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: '#eae6dd',
                boxShadow: 'inset 1px 1px 3px rgba(0,0,0,0.25), 0 1px 0 rgba(255,255,255,0.8)',
                border: '1px solid rgba(180, 175, 160, 0.4)',
              }}
            />
          ))}
        </div>

        {/* Dog-Ear Corner Fold (Top Right Corner Paper Fold) */}
        <motion.div
          animate={{
            borderRightWidth: isHovered ? '28px' : '16px',
            borderTopWidth: isHovered ? '28px' : '16px',
          }}
          transition={{ duration: 0.25 }}
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: 0,
            height: 0,
            borderStyle: 'solid',
            borderColor: 'transparent #e4e0d4 transparent transparent',
            boxShadow: '-3px 3px 6px rgba(0,0,0,0.12)',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        />

        {/* Metallic Paperclip Accent Top-Right */}
        <div
          style={{
            position: 'absolute',
            top: '-4px',
            right: '2.5rem',
            color: '#a3a3a3',
            transform: 'rotate(-10deg)',
            zIndex: 12,
            opacity: 0.8,
          }}
        >
          <Paperclip style={{ width: '20px', height: '20px', filter: 'drop-shadow(0 2px 2px rgba(0,0,0,0.15))' }} />
        </div>

        {/* Document Header Section */}
        <div style={{ position: 'relative', zIndex: 5 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '1.25rem',
              marginBottom: '1.5rem',
            }}
          >
            {/* Title & Metadata */}
            <div style={{ flex: '1 1 300px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: 'rgba(245, 166, 35, 0.12)',
                    color: 'var(--color-accent-dark)',
                    flexShrink: 0,
                  }}
                >
                  <Briefcase style={{ width: '18px', height: '18px' }} />
                </span>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: '#111827',
                    margin: 0,
                    lineHeight: 1.3,
                  }}
                >
                  {experience.role}
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', fontSize: '0.95rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--color-accent-dark)' }}>
                  {experience.company}
                </span>
                <span style={{ color: '#d1d5db' }}>•</span>
                <span style={{ color: '#6b7280', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin style={{ width: '14px', height: '14px', color: '#9ca3af' }} />
                  {experience.location}
                </span>
              </div>
            </div>

            {/* Duration Tag styled as paper badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 16px',
                borderRadius: '999px',
                fontSize: '0.82rem',
                fontWeight: 600,
                background: 'rgba(245, 166, 35, 0.12)',
                color: '#b07d10',
                border: '1px solid rgba(245, 166, 35, 0.3)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.03)',
                whiteSpace: 'nowrap',
              }}
            >
              <Calendar style={{ width: '13px', height: '13px' }} />
              {experience.duration}
            </div>
          </div>

          {/* Description Paragraph */}
          <p
            style={{
              color: '#4b5563',
              fontSize: '0.98rem',
              lineHeight: 1.75,
              margin: '0 0 1.5rem',
              paddingLeft: '1rem',
              borderLeft: '3px solid var(--color-accent)',
            }}
          >
            {experience.description}
          </p>
        </div>

        {/* Deliverables Section */}
        <div style={{ position: 'relative', zIndex: 5, marginBottom: '1.75rem' }}>
          <h4
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#9ca3af',
              margin: '0 0 1rem',
            }}
          >
            Key Accomplishments & Deliverables
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {experience.highlights.map((highlight, hIndex) => (
              <div
                key={hIndex}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  color: '#374151',
                  fontSize: '0.94rem',
                  lineHeight: 1.6,
                }}
              >
                <CheckCircle2
                  style={{
                    width: '16px',
                    height: '16px',
                    color: 'var(--color-accent)',
                    flexShrink: 0,
                    marginTop: '3px',
                  }}
                />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Tech Stack Section */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            paddingTop: '1.25rem',
            borderTop: '1px stroke rgba(229, 225, 215, 0.8)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Tech Stack:
            </span>
            {techStack.map((tech, tIndex) => (
              <span
                key={tIndex}
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 500,
                  padding: '4px 12px',
                  borderRadius: '6px',
                  background: '#F3F0E8',
                  color: '#374151',
                  border: '1px solid rgba(220, 215, 202, 0.8)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.8rem',
              fontWeight: 600,
              color: 'var(--color-accent-dark)',
              cursor: 'default',
            }}
          >
            <span>Archived Record</span>
            <ArrowUpRight style={{ width: '14px', height: '14px' }} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
