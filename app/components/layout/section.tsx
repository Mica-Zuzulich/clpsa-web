import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type { ComponentProps, ReactNode } from 'react';

import { Container } from '~/components/layout/container';
import { cn } from '~/lib/utils';

type SectionProps = Omit<
  ComponentProps<'section'>,
  'children' | 'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart'
> & {
  /** Anchor target. Also labels the section for assistive tech. */
  id: string;
  eyebrow?: string;
  eyebrowClassName?: string;
  title?: string;
  titleClassName?: string;
  description?: ReactNode;
  muted?: boolean;
  children?: ReactNode;
  /** Centers the eyebrow/title/description block instead of the default left-aligned layout. */
  centered?: boolean;
};

// No `opacity` and no `y` offset here on purpose: sections must render in
// their final position immediately, with correct background/content, even
// if `whileInView` never fires. A prior `opacity: 0` initial state caused a
// stuck IntersectionObserver to leave whole sections invisible; a later
// `y: 16` initial offset caused a brief white gap at section seams on load,
// exposing the body background before the spring settled to y: 0 (#315).
const sectionVariants: Variants = {
  hidden: { y: 0 },
  visible: { y: 0, transition: { type: 'spring', stiffness: 120, damping: 20 } },
};

export function Section({
  id,
  eyebrow,
  eyebrowClassName,
  title,
  titleClassName,
  description,
  muted = false,
  centered = false,
  className,
  children,
  ...props
}: SectionProps) {
  const headingId = title ? `${id}-heading` : undefined;
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      aria-labelledby={headingId}
      className={cn('scroll-mt-20 py-20 sm:py-28', muted && 'bg-surface', className)}
      variants={sectionVariants}
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="visible"
      // `amount: 0` fires as soon as any part enters the viewport — higher
      // thresholds (0.2+) require that fraction of the section simultaneously
      // visible, which tall sections (e.g. Work's sticky scroll panel) can
      // fail to ever satisfy, leaving `whileInView` permanently unfired.
      viewport={{ once: true, amount: 0 }}
      {...props}
    >
      <Container>
        {(eyebrow || title || description) && (
          <div className={cn('max-w-2xl', centered && 'mx-auto text-center')}>
            {eyebrow && (
              <p
                className={cn(
                  'text-sm font-semibold tracking-widest text-primary uppercase',
                  eyebrowClassName
                )}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                id={headingId}
                className={cn('mt-3 text-3xl font-bold sm:text-4xl', titleClassName)}
              >
                {title}
              </h2>
            )}
            {description && <p className="mt-4 text-lg text-muted-foreground">{description}</p>}
          </div>
        )}
        {children}
      </Container>
    </motion.section>
  );
}
