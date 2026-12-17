'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '@/lib/store';
import { CLINIC_PHONE, CLINIC_PHONE_HREF } from '@/lib/data';
import ThemeSwitcher from './ThemeSwitcher';

const LINKS: { label: string; view: 'home' | 'services' | 'packages' }[] = [
  { label: 'Home', view: 'home' }, { label: 'Services', view: 'services' }, { label: 'Smile Packages', view: 'packages' },
];

export default function Header() {
  const go = useStore((s) => s.go); const view = useStore((s) => s.view);
  const [scrolled, setScrolled] = useState(false); const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const nav = (v: 'home' | 'services' | 'packages') => { go(v); setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const scrollTo = (id: string) => {
    setOpen(false);
    if (view !== 'home') { go('home'); setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 350); }
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled ? 'bg-page/85 shadow-soft backdrop-blur-xl' : 'bg-transparent'}`}>
      <div className="hidden items-center justify-center gap-2 bg-espresso py-2 text-[11px] font-semibold tracking-wide text-cream sm:flex">
        <MapPin size={13} className="text-brass" /> Multispeciality Dental Clinic · Annanur &amp; Ayappakkam · {CLINIC_PHONE}
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <button onClick={() => nav('home')} className="flex items-center gap-3 text-left" aria-label="Lavanya Dental Care home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/logo.svg`} alt="" className="h-11 w-11 shrink-0 rounded-full bg-page object-contain p-0.5 ring-1 ring-ink/10" />
          <span>
            <span className="block font-serif-luxe text-[1.35rem] font-bold leading-none tracking-tight">Lavanya <span className="text-saffron">Dental</span></span>
            <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.32em] text-muted">Ayappakkam · Chennai</span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <button key={l.view} onClick={() => nav(l.view)}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${view === l.view ? 'text-ink' : 'text-muted hover:text-ink'}`}>
              {l.label}
              {view === l.view && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-sand ring-1 ring-saffron/30" transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} />}
            </button>
          ))}
          <button onClick={() => scrollTo('branches')}
            className="rounded-full px-4 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink">Branches</button>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <a href={CLINIC_PHONE_HREF} aria-label={`Call Lavanya Dental Care at ${CLINIC_PHONE}`}
            className="hidden h-11 w-11 items-center justify-center rounded-full bg-card shadow-soft ring-1 ring-ink/10 transition hover:ring-saffron sm:flex">
            <Phone size={18} />
          </a>
          <button onClick={() => nav('packages')} className="liquid-btn hidden rounded-full bg-espresso px-5 py-2.5 text-xs font-bold text-cream hover:text-ink sm:block">Book Appointment</button>
          <button onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center rounded-full bg-card shadow-soft ring-1 ring-ink/10 md:hidden" aria-label="Menu">
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden bg-page/95 backdrop-blur-xl md:hidden" aria-label="Mobile">
            <div className="space-y-1 px-4 pb-5">
              {LINKS.map((l) => (
                <button key={l.view} onClick={() => nav(l.view)} className="block w-full rounded-xl px-4 py-3 text-left font-serif-luxe text-xl font-semibold hover:bg-sand">{l.label}</button>
              ))}
              <button onClick={() => scrollTo('branches')} className="block w-full rounded-xl px-4 py-3 text-left font-serif-luxe text-xl font-semibold hover:bg-sand">Branches</button>
              <a href={CLINIC_PHONE_HREF} className="mt-2 flex items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3 text-sm font-bold text-cream"><Phone size={16} /> Call {CLINIC_PHONE}</a>
              <ThemeSwitcher inMenu />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
