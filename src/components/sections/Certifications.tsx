import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { CERTIFICATIONS, EDUCATION } from '../../constants/data';
import { Award, GraduationCap } from 'lucide-react';
import { Folder, type CredentialItem } from '../ui/Folder';

export const Certifications = () => {
  const certItems: CredentialItem[] = CERTIFICATIONS.map((c) => ({
    title: c.title,
    issuer: c.issuer,
    duration: c.duration,
    description: c.description,
    type: 'certification' as const,
  }));

  const eduItems: CredentialItem[] = EDUCATION.map((e) => ({
    title: e.degree,
    issuer: e.institution,
    duration: e.duration,
    description: `Graduated with ${e.degree} from ${e.institution} (${e.duration}) achieving ${e.score}.`,
    score: e.score,
    type: 'education' as const,
  }));

  return (
    <Section id="certifications" style={{ background: 'var(--color-surface)', padding: '100px 0 140px' }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1.5rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '2rem' }}
        >
          <div className="section-label" style={{ marginBottom: '0.75rem' }}>Credentials</div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
              fontWeight: 400,
              color: 'var(--color-foreground)',
              margin: 0,
            }}
          >
            Certifications & Education
          </h2>
        </motion.div>

        {/* Grid with 2 distinct Folders */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'flex-start' }} className="cred-grid">
          {/* Folder 1: Certifications */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.5rem' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'rgba(233,30,99,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Award size={18} style={{ color: '#e91e63' }} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '1.1rem', margin: 0, color: 'var(--color-foreground)' }}>
                Certifications Folder
              </h3>
            </div>

            <div style={{ width: '100%', minHeight: '440px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Folder
                items={certItems}
                color="#e91e63"
                title="Certifications"
                icon="award"
              />
            </div>
          </div>

          {/* Folder 2: Academic Background */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.5rem' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'rgba(245,166,35,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <GraduationCap size={18} style={{ color: '#F5A623' }} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 700, fontSize: '1.1rem', margin: 0, color: 'var(--color-foreground)' }}>
                Academic Background Folder
              </h3>
            </div>

            <div style={{ width: '100%', minHeight: '440px', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Folder
                items={eduItems}
                color="#F5A623"
                title="Academic Background"
                icon="graduation"
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .cred-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>
  );
};



