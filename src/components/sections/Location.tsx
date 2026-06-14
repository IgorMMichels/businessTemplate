import { motion } from 'framer-motion';
import { ScrollReveal } from '../shared/ScrollReveal';
import { SectionHeader } from '../shared/SectionHeader';
import { MapPin, Clock, Phone, Mail } from '../shared/Icons';
import type { BusinessConfig } from '../../types';

export function Location({ cfg }: { cfg: BusinessConfig }) {
  const todayKey = new Date().toLocaleDateString('en-US', { weekday: 'short' });

  return (
    <section id="location" className="py-20 md:py-28" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader overline="Visite-Nos" title="Encontre a Bella Napoli" subtitle="Estamos no coração da Little Italy, esperando para recebê-lo." />

        <div className="flex flex-col md:flex-row gap-10 md:gap-16">
          {/* Map */}
          <ScrollReveal direction="left" className="flex-1">
            <div className="rounded-2xl overflow-hidden shadow-lg h-full min-h-[300px]" style={{ border: '1px solid var(--border)' }}>
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=-74.003,40.718,-73.997,40.722&layer=mapnik&marker=40.720,-74.000"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block', minHeight: '360px' }}
                allowFullScreen
                loading="lazy"
                title="Location"
              />
            </div>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal direction="right" className="flex-1">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold" style={{ background: '#16a34a15', color: '#16a34a' }}>
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Open Now
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="mt-1" style={{ color: 'var(--accent)' }}><MapPin size={18} /></div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--ink)' }}>Address</p>
                  <p className="text-sm mt-0.5" style={{ color: 'var(--ink-muted)' }}>{cfg.address}</p>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border)' }} />

              {/* Hours */}
              <div className="flex items-start gap-3">
                <div className="mt-1" style={{ color: 'var(--accent)' }}><Clock size={18} /></div>
                <div className="flex-1">
                  <p className="font-semibold text-sm mb-2" style={{ color: 'var(--ink)' }}>Hours</p>
                  {cfg.hours.map((h, i) => {
                    const isToday = h.day.startsWith(todayKey);
                    return (
                      <div key={i} className="flex justify-between text-sm py-1.5" style={{
                        color: isToday ? 'var(--accent)' : 'var(--ink-muted)',
                        fontWeight: isToday ? 600 : 400,
                      }}>
                        <span>{h.day}</span>
                        <span>{h.hours}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border)' }} />

              {/* Contact */}
              <div className="flex items-start gap-3">
                <div className="mt-1" style={{ color: 'var(--accent)' }}><Phone size={18} /></div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--ink)' }}>Phone</p>
                  <a href={`tel:${cfg.phone}`} className="text-sm no-underline transition-opacity hover:opacity-70" style={{ color: 'var(--ink-muted)' }}>{cfg.phone}</a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1" style={{ color: 'var(--accent)' }}><Mail size={18} /></div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--ink)' }}>Email</p>
                  <a href={`mailto:${cfg.email}`} className="text-sm no-underline transition-opacity hover:opacity-70" style={{ color: 'var(--ink-muted)' }}>{cfg.email}</a>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border)' }} />

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--ink-muted)' }}>Getting Here</p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>{cfg.parkingInfo}</p>
              </div>

              <motion.a
                href={cfg.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white no-underline mt-2"
                style={{ background: 'var(--accent)' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MapPin size={16} /> Get Directions
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
