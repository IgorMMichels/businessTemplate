import { MapPin, Clock, Phone, MessageCircle, Navigation } from 'lucide-react';
import { ScrollReveal } from '../shared/ScrollReveal';
import type { BusinessConfig } from '../../types';

const WEEKDAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

function getTodayIndex(): number {
  return new Date().getDay();
}

function getCurrentDayLabel(): string | null {
  const day = getTodayIndex();
  const label = WEEKDAYS[day];
  // Map our hours day strings
  if (label === 'segunda' || label === 'terça' || label === 'quarta' || label === 'quinta' || label === 'sexta') return 'Seg–Sex';
  if (label === 'sábado') return 'Sáb–Dom';
  if (label === 'domingo') return 'Sáb–Dom';
  return null;
}

export function Location({ cfg }: { cfg: BusinessConfig }) {
  const todayLabel = getCurrentDayLabel();

  return (
    <section id="location" className="py-24">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-stretch">
        {/* Map */}
        <ScrollReveal variant="slideInLeft" className="relative rounded-2xl overflow-hidden min-h-[400px] lg:h-full">
          <iframe
            title="Localização La Napoli"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(cfg.address)}&output=embed`}
            className="w-full h-full min-h-[400px] border-0"
            loading="lazy"
            allowFullScreen
          />
          <div className="absolute top-4 left-4 bg-white rounded-full shadow-lg px-4 py-2 text-sm font-medium text-zinc-700">
            📍 Estamos aqui!
          </div>
        </ScrollReveal>

        {/* Info */}
        <ScrollReveal variant="slideInRight" className="flex flex-col gap-4">
          <span className="text-brand-primary text-sm font-semibold tracking-[0.2em] uppercase">Como Nos Encontrar</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-zinc-900 leading-tight">Venha Nos Visitar</h2>

          {/* Address Card */}
          <div className="bg-white border border-zinc-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <MapPin size={20} className="text-brand-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-zinc-900 font-medium">{cfg.address}</p>
                <a
                  href={cfg.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-primary text-sm hover:underline mt-1 inline-block"
                >
                  Ver no Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Hours Card */}
          <div className="bg-white border border-zinc-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-4">
              <Clock size={18} className="text-brand-primary" />
              <span className="font-semibold text-zinc-900">Horários de Funcionamento</span>
            </div>
            <div className="space-y-2">
              {cfg.hours.map((h) => {
                const isToday = h.day === todayLabel;
                return (
                  <div
                    key={h.day}
                    className={`flex items-center justify-between py-1.5 px-3 rounded-lg ${
                      isToday ? 'bg-brand-primary/10 font-medium' : ''
                    }`}
                  >
                    <span className={`text-sm ${isToday ? 'text-brand-primary' : 'text-zinc-600'}`}>
                      {h.day}
                    </span>
                    <span className={`text-sm ${isToday ? 'text-brand-primary' : 'text-zinc-700'}`}>
                      {h.hours}
                    </span>
                    {isToday && (
                      <span className="ml-2 flex items-center gap-1 text-[10px] font-semibold text-green-600 bg-green-50 rounded-full px-2 py-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse-dot" />
                        Aberto Agora
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Row */}
          <div className="grid grid-cols-2 gap-3">
            <a
              href={`tel:${cfg.phone}`}
              className="flex items-center gap-3 bg-white border border-zinc-100 rounded-2xl p-4 hover:bg-brand-primary/5 transition-colors"
            >
              <Phone size={20} className="text-brand-primary flex-shrink-0" />
              <div>
                <p className="text-xs text-zinc-500">Ligue agora</p>
                <p className="text-sm font-semibold text-zinc-900">{cfg.phone}</p>
              </div>
            </a>
            <a
              href={`https://wa.me/${cfg.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-white border border-zinc-100 rounded-2xl p-4 hover:bg-brand-primary/5 transition-colors"
            >
              <MessageCircle size={20} className="text-green-500 flex-shrink-0" />
              <div>
                <p className="text-xs text-zinc-500">WhatsApp</p>
                <p className="text-sm font-semibold text-zinc-900">{cfg.phone}</p>
              </div>
            </a>
          </div>

          {/* CTA */}
          <a
            href={cfg.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-brand-primary text-white font-semibold rounded-xl h-12 hover:bg-brand-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-brand-primary/30"
          >
            <Navigation size={18} />
            Abrir no Google Maps
          </a>

          {/* Parking */}
          <p className="text-sm text-zinc-500 flex items-center gap-2">
            <span className="text-base">🅿️</span> {cfg.parkingInfo}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
