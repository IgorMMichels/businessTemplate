import { ScrollReveal } from './ScrollReveal';

interface SectionHeaderProps {
  overline?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export function SectionHeader({ overline, title, subtitle, centered = true, light = false, className = '' }: SectionHeaderProps) {
  return (
    <ScrollReveal className={`mb-14 ${centered ? 'text-center' : ''} ${className}`}>
      {overline && (
        <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''} mb-3`}>
          <span className="h-px w-6 bg-brand-primary" />
          <span className={`text-xs font-semibold tracking-[0.2em] uppercase ${light ? 'text-brand-primary' : 'text-brand-primary'}`}>
            {overline}
          </span>
          <span className="h-px w-6 bg-brand-primary" />
        </div>
      )}
      <h2 className={`font-display text-4xl md:text-5xl font-bold leading-tight ${light ? 'text-white' : 'text-zinc-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg max-w-2xl mx-auto mt-4 ${light ? 'text-zinc-400' : 'text-zinc-500'}`}>
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
