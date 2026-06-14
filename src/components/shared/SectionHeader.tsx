import { ScrollReveal } from './ScrollReveal';

interface SectionHeaderProps {
  overline?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  className?: string;
}

export function SectionHeader({ overline, title, subtitle, align = 'center', className = '' }: SectionHeaderProps) {
  return (
    <ScrollReveal className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : ''} ${className}`}>
      {overline && (
        <p className="text-sm font-medium tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--accent)' }}>
          {overline}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight" style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base md:text-lg max-w-2xl leading-relaxed" style={{
          color: 'var(--ink-muted)',
          fontFamily: 'var(--font-body)',
          margin: align === 'center' ? '1rem auto 0' : '1rem 0 0',
        }}>
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
