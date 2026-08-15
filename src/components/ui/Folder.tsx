import { useState, useRef, useEffect, type FC } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Award, GraduationCap, X, CheckCircle2 } from 'lucide-react';

export interface CredentialItem {
  id?: string | number;
  title: string;
  issuer: string;
  duration: string;
  description?: string;
  type?: 'certification' | 'education';
  score?: string;
}

interface FolderProps {
  items: CredentialItem[];
  color?: string;
  size?: number;
  className?: string;
  title?: string;
  icon?: 'award' | 'graduation';
  onItemClick?: (item: CredentialItem) => void;
}

export const Folder: FC<FolderProps> = ({
  items,
  color = '#e91e63',
  size = 1,
  className = '',
  title = 'Folder',
  icon = 'award',
  onItemClick,
}) => {
  const [isFolderHovered, setIsFolderHovered] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<CredentialItem | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Automatically detects when the folder is scrolled into view
  const isInView = useInView(containerRef, { margin: '-60px 0px -60px 0px' });

  // Reset folder hover state whenever modal is opened or closed
  const closeModal = () => {
    setSelectedItem(null);
    setIsFolderHovered(false);
    setHoveredCard(null);
  };

  useEffect(() => {
    if (!selectedItem) {
      setIsFolderHovered(false);
      setHoveredCard(null);
    }
  }, [selectedItem]);

  // Dynamic fan-out parameters per card index
  const getCardTransform = (index: number, total: number) => {
    const middle = (total - 1) / 2;
    const offset = index - middle;

    // 1. Single card hovered (focused)
    if (hoveredCard === index && !selectedItem) {
      return {
        x: offset * (total > 2 ? 160 : 180) * size,
        y: -185 * size,
        rotate: 0,
        scale: 1.08,
        opacity: 1,
      };
    }

    // 2. Folder hovered (fully expanded)
    if (isFolderHovered && !selectedItem) {
      return {
        x: offset * (total > 2 ? 150 : 170) * size,
        y: -150 * size + Math.abs(offset) * 16,
        rotate: offset * (total > 2 ? 10 : 14),
        scale: 1,
        opacity: 1,
      };
    }

    // 3. Scrolled into view (partial peek)
    if (isInView) {
      return {
        x: offset * (total > 2 ? 65 : 75) * size,
        y: -75 * size + Math.abs(offset) * 8,
        rotate: offset * 5,
        scale: 0.94,
        opacity: 1,
      };
    }

    // 4. Default / out of view (closed)
    return {
      x: 0,
      y: 35,
      rotate: 0,
      scale: 0.85,
      opacity: 0,
    };
  };

  const handleCardClick = (item: CredentialItem) => {
    setIsFolderHovered(false);
    setHoveredCard(null);
    if (onItemClick) {
      onItemClick(item);
    } else {
      setSelectedItem(item);
    }
  };

  const FolderIcon = icon === 'graduation' ? GraduationCap : Award;
  const flapRotateX = isFolderHovered && !selectedItem ? -25 : isInView ? -14 : 0;
  const flapY = isFolderHovered && !selectedItem ? 12 : isInView ? 5 : 0;

  return (
    <>
      <div
        ref={containerRef}
        className={`folder-container ${className}`}
        style={{
          position: 'relative',
          width: `${340 * size}px`,
          height: `${240 * size}px`,
          margin: '110px auto 30px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          perspective: '1000px',
        }}
        onMouseEnter={() => {
          if (!selectedItem) setIsFolderHovered(true);
        }}
        onMouseLeave={() => {
          setIsFolderHovered(false);
          setHoveredCard(null);
        }}
      >
        {/* Folder Back Tab */}
        <div
          style={{
            position: 'absolute',
            top: '-22px',
            left: '20px',
            width: `${120 * size}px`,
            height: `${30 * size}px`,
            background: color,
            borderRadius: '14px 14px 0 0',
            opacity: 0.88,
            zIndex: 1,
          }}
        />

        {/* Folder Back Body */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: color,
            borderRadius: '22px',
            boxShadow: '0 14px 36px rgba(0,0,0,0.22)',
            zIndex: 1,
          }}
        />

        {/* Cards Container */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            pointerEvents: isInView || isFolderHovered ? 'auto' : 'none',
          }}
        >
          {items.map((item, index) => {
            const transform = getCardTransform(index, items.length);
            const isHovered = hoveredCard === index;
            const isEdu = item.type === 'education';

            return (
              <motion.div
                key={item.title + index}
                className="credential-card"
                animate={transform}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 22,
                  delay: index * 0.04,
                }}
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  setHoveredCard(index);
                }}
                onMouseLeave={(e) => {
                  e.stopPropagation();
                  setHoveredCard(null);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardClick(item);
                }}
                style={{
                  position: 'absolute',
                  width: `${260 * size}px`,
                  minHeight: `${155 * size}px`,
                  background: 'var(--color-surface)',
                  border: isHovered ? `2px solid ${color}` : '1px solid var(--color-border)',
                  borderRadius: '18px',
                  padding: '1.25rem',
                  boxShadow: isHovered
                    ? `0 22px 45px rgba(0,0,0,0.28), 0 0 24px ${color}40`
                    : '0 10px 25px rgba(0,0,0,0.15)',
                  zIndex: isHovered ? 50 : index + 10,
                  cursor: 'pointer',
                  transformOrigin: 'bottom center',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '8px',
                        background: `${color}20`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <FolderIcon size={16} style={{ color }} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'var(--color-muted)',
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {item.duration}
                    </span>
                  </div>

                  <span
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: `${color}18`,
                      color: color,
                    }}
                  >
                    {isEdu ? 'Education' : 'Certification'}
                  </span>
                </div>

                <h4
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    color: 'var(--color-foreground)',
                    margin: '0 0 4px',
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </h4>

                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.82rem',
                    color: color,
                    fontWeight: 600,
                    margin: '0 0 8px',
                  }}
                >
                  {item.issuer}
                </p>

                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.78rem',
                    color: 'var(--color-muted)',
                    margin: 0,
                    lineHeight: 1.45,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {item.description || item.score}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Folder Front Flap */}
        <motion.div
          animate={{
            rotateX: flapRotateX,
            y: flapY,
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(135deg, ${color} 0%, ${color}DD 100%)`,
            borderRadius: '22px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.2)',
            zIndex: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transformOrigin: 'bottom center',
            borderTop: '1px solid rgba(255,255,255,0.25)',
          }}
        >
          <div style={{ textAlign: 'center', color: '#ffffff', padding: '1rem' }}>
            <FolderIcon size={38} style={{ marginBottom: '8px', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.25))' }} />
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.25rem',
                fontWeight: 500,
                margin: '0 0 4px',
                letterSpacing: '0.02em',
                color: '#ffffff',
              }}
            >
              {title}
            </h3>
            <span
              style={{
                fontSize: '0.76rem',
                opacity: 0.9,
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              {items.length} Items Inside
            </span>
          </div>
        </motion.div>
      </div>

      {/* Detail Pop-up Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              background: 'rgba(0, 0, 0, 0.65)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="modal-content"
              style={{
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: '24px',
                padding: 'clamp(1.25rem, 5vw, 2.25rem)',
                maxWidth: '520px',
                width: '100%',
                boxSizing: 'border-box',
                boxShadow: '0 25px 60px rgba(0,0,0,0.35)',
                position: 'relative',
              }}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  right: '1.25rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'var(--color-surface-2)',
                  border: '1px solid var(--color-border)',
                  color: 'var(--color-foreground)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>

              {/* Modal Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: `${color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FolderIcon size={22} style={{ color }} />
                </div>
                <div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color,
                    }}
                  >
                    {selectedItem.type === 'education' ? 'Academic Credential' : 'Verified Certification'}
                  </span>
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-muted)', fontWeight: 600 }}>
                    {selectedItem.duration}
                  </div>
                </div>
              </div>

              {/* Title & Issuer */}
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.25rem, 4vw, 1.5rem)',
                  fontWeight: 500,
                  color: 'var(--color-foreground)',
                  margin: '0 0 0.4rem',
                  lineHeight: 1.3,
                  wordBreak: 'break-word',
                }}
              >
                {selectedItem.title}
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.95rem',
                  color,
                  fontWeight: 600,
                  margin: '0 0 1.25rem',
                  wordBreak: 'break-word',
                }}
              >
                {selectedItem.issuer}
              </p>

              {/* Description */}
              {selectedItem.description && (
                <div style={{ marginBottom: '1.25rem' }}>
                  <h4 style={{ fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--color-muted)', letterSpacing: '0.04em', margin: '0 0 6px' }}>
                    Overview & Details
                  </h4>
                  <p
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.92rem',
                      color: 'var(--color-foreground)',
                      lineHeight: 1.65,
                      margin: 0,
                      opacity: 0.9,
                    }}
                  >
                    {selectedItem.description}
                  </p>
                </div>
              )}

              {/* Score */}
              {selectedItem.score && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 14px',
                    borderRadius: '10px',
                    background: 'var(--color-surface-2)',
                    border: '1px solid var(--color-border)',
                    marginBottom: '1.25rem',
                  }}
                >
                  <CheckCircle2 size={16} style={{ color }} />
                  <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-foreground)' }}>
                    Grade / Performance: {selectedItem.score}
                  </span>
                </div>
              )}

              {/* Footer */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                <button
                  onClick={closeModal}
                  style={{
                    padding: '9px 24px',
                    borderRadius: '8px',
                    background: color,
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                  }}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
