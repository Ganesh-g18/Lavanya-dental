'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, MapPin, CalendarClock, ShieldCheck, CalendarCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CLINIC_BRANCHES } from '@/lib/data';
import { useStore } from '@/lib/store';
import { Stars } from './ui';

export default function QuickView() {
  const p = useStore((s) => s.quickView); const setQ = useStore((s) => s.setQuickView);
  const go = useStore((s) => s.go); const setBookedPackage = useStore((s) => s.setBookedPackage);
  const theme = useStore((s) => s.theme);
  const swiss = theme === 'swiss';
  const [details, setDetails] = useState(true);

  useEffect(() => { if (p) setDetails(true); }, [p]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setQ(null); };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  }, [setQ]);

  const book = () => {
    if (!p) return;
    setBookedPackage(p.name);
    setQ(null);
    go('packages');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {p && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setQ(null)}
            className="fixed inset-0 z-[60] bg-espresso/60 backdrop-blur-sm" />
          <div className="fixed inset-0 z-[61] flex items-end justify-center p-0 sm:items-center sm:p-6" onClick={() => setQ(null)}>
            <motion.div role="dialog" aria-label={p.name} onClick={(e) => e.stopPropagation()}
              initial={{ y: 60, opacity: 0, scale: 0.98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 40, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 240, damping: 28 }}
              className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[1.6rem] bg-page shadow-luxe sm:rounded-[1.6rem]" data-lenis-prevent>
              <div className="grid md:grid-cols-2">
                <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[540px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/45 to-transparent" />
                  {p.badge && <span className="absolute left-5 top-5 rounded-full bg-saffron px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-onaccent">{p.badge}</span>}
                  <span className="absolute bottom-5 left-5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-cream"><MapPin size={13} /> {CLINIC_BRANCHES}</span>
                </div>
                <div className="relative p-6 sm:p-8">
                  <button onClick={() => setQ(null)} aria-label="Close service details" className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-card shadow ring-1 ring-ink/10 transition-transform duration-500 hover:rotate-90"><X size={16} /></button>
                  <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-saffron">{p.category}</p>
                  <h2 className="mt-2 pr-10 font-serif-luxe text-3xl font-bold leading-tight">{p.name}</h2>
                  <p className="mt-1.5 text-sm text-muted">{p.tagline}</p>
                  <p className="mt-2.5 flex items-center gap-2 text-xs text-muted"><Stars n={p.rating} /><b className="text-ink">{p.rating.toFixed(1)}</b> · {p.reviews.toLocaleString('en-IN')} patient reviews</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{p.description}</p>
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-bold text-cardamom"><CalendarClock size={14} /> {p.duration}</p>
                  {swiss && (
                    <div className="mt-4 grid grid-cols-3 border border-ink/20 text-center font-mono">
                      {[['BRANCHES', '2'], ['CARE', p.category.toUpperCase()], ['VISIT', p.duration.split('·')[0].trim().toUpperCase()]].map(([k, v], i) => (
                        <div key={k} className={`px-2 py-2.5 ${i > 0 ? 'border-l border-ink/15' : ''}`}>
                          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted">{k}</p>
                          <p className="mt-0.5 truncate text-[11px] font-bold tabular-nums">{v}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <button onClick={() => setDetails(!details)} className="mt-6 flex w-full items-center justify-between border-t border-espresso/10 pt-4 text-sm font-bold" aria-expanded={details}>
                    Treatment details <ChevronDown size={16} className={`transition-transform duration-500 ${details ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {details && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        <div className="grid grid-cols-2 gap-2 pt-3">
                          {p.details.map((n) => (
                            <div key={n.label} className="rounded-xl bg-card px-3.5 py-2.5 ring-1 ring-ink/5">
                              <p className="text-[10px] font-bold uppercase tracking-widest text-muted">{n.label}</p>
                              <p className="text-sm font-extrabold">{n.value}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button onClick={book}
                    className="liquid-btn mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-saffron py-4 text-sm font-bold text-onaccent transition-colors hover:text-ink">
                    <CalendarCheck size={17} /> Book Appointment
                  </button>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-muted">
                    {p.notes.map((n) => <span key={n} className="flex items-center gap-1"><ShieldCheck size={12} className="text-cardamom" />{n}</span>)}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
