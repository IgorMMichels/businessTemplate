import { Star } from 'lucide-react';
import { SectionHeader } from '../shared/SectionHeader';
import type { BusinessConfig, TestimonialEntry } from '../../types';

const sourceColors: Record<string, string> = {
  Google: 'bg-blue-500',
  TripAdvisor: 'bg-green-600',
  iFood: 'bg-red-500',
};

function ReviewCard({ name, avatar, text, rating, source, date }: { name: string; avatar: string; text: string; rating: number; source: string; date?: string }) {
  return (
    <div className="bg-zinc-900 rounded-2xl p-6 w-80 flex-shrink-0 mx-3">
      {/* Stars */}
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < rating ? 'text-amber-400 fill-amber-400' : 'text-zinc-600'}
          />
        ))}
      </div>
      {/* Text */}
      <p className="text-zinc-300 text-sm leading-relaxed italic mt-3 line-clamp-4">
        &ldquo;{text}&rdquo;
      </p>
      {/* Bottom */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-brand-primary/20 flex items-center justify-center">
            <span className="text-brand-primary font-semibold text-sm">{avatar}</span>
          </div>
          <div>
            <p className="text-white font-medium text-sm">{name}</p>
            {date && <p className="text-zinc-500 text-xs">{date}</p>}
          </div>
        </div>
        <span className={`text-[10px] font-semibold text-white rounded-full px-2 py-0.5 ${sourceColors[source] || 'bg-zinc-700'}`}>
          {source}
        </span>
      </div>
    </div>
  );
}

function ScrollRow({ items, direction = 'left' }: { items: TestimonialEntry[]; direction?: 'left' | 'right' }) {
  const duration = 30;
  return (
    <div className="relative overflow-hidden">
      <div
        className="flex gap-0 py-4"
        style={{
          animation: `scroll-${direction} ${duration}s linear infinite`,
          width: 'fit-content',
        }}
        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.animationPlayState = 'paused'; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.animationPlayState = 'running'; }}
      >
        {[...items, ...items].map((t, i) => (
          <ReviewCard key={i} {...t} />
        ))}
      </div>
    </div>
  );
}

export function Testimonials({ cfg }: { cfg: BusinessConfig }) {
  const mid = Math.ceil(cfg.testimonials.length / 2);
  const row1 = cfg.testimonials.slice(0, mid);
  const row2 = cfg.testimonials.slice(mid);

  return (
    <section className="py-24 bg-zinc-950 overflow-hidden">
      <div className="px-6">
        <SectionHeader
          overline="Depoimentos"
          title="O Que Nossos Clientes Dizem"
          subtitle="A opinião de quem viveu a experiência La Napoli"
          light
        />

        <div className="relative mt-8">
          {/* Gradient fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />

          <ScrollRow items={row1} direction="left" />
          <ScrollRow items={row2} direction="right" />
        </div>
      </div>
    </section>
  );
}
