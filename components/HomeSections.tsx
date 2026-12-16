'use client';
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence, useMotionValueEvent, useInView } from 'framer-motion';
import { ArrowRight, ArrowDown, Sparkles, Leaf, HandHeart, PackageCheck, ChevronLeft, ChevronRight, Gift, Crown, ShoppingBag } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PRODUCTS, ORIGINS_STORY, inr, type Product } from '@/lib/data';
import { useStore, productLine } from '@/lib/store';
import ProductCard from './ProductCard';
import { Reveal, MagneticButton, TiltCard, Eyebrow, Stars, EASE } from './ui';

gsap.registerPlugin(ScrollTrigger);

/* ---------------- HERO ---------------- */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const go = useStore((s) => s.go);
  const theme = useStore((s) => s.theme);
  const nocturnal = theme === 'nocturnal';
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yImg = useSpring(useTransform(scrollYProgress, [0, 1], [0, 90]), { stiffness: 60, damping: 20 });
  const yText = useSpring(useTransform(scrollYProgress, [0, 1], [0, -60]), { stiffness: 60, damping: 20 });
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);

  const lines = nocturnal
    ? ['EXPERT DENTAL', 'CARE & A GENTLE', 'TOUCH FOR ALL']
    : ['Your Smile', 'Deserves Expert Care', '& A Gentle Touch.'];
  const badges = [
    { text: 'In-clinic RVG Digital X-ray', pos: 'left-[4%] top-[24%]', delay: '0s', r: '-3deg' },
    { text: 'Safe & Sterile Protocols', pos: 'right-[5%] top-[30%]', delay: '0.8s', r: '2deg' },
    { text: 'Kids Friendly Care', pos: 'left-[8%] bottom-[16%]', delay: '1.6s', r: '1.5deg' },
  ];
  return (
    <section ref={ref} className="grain relative overflow-hidden bg-espresso text-cream">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2000&q=80"
        alt="Dental clinic" style={{ y: yImg }} className="absolute inset-0 h-[115%] w-full object-cover opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/45 to-espresso" />
      <div className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-saffron/20 blur-[120px]" />
      <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cardamom/30 blur-[120px]" />

      {badges.map((b, i) => (
        <motion.span key={b.text} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.25, duration: 0.9, ease: EASE }}
          className={`floaty absolute z-10 hidden items-center gap-2 rounded-full bg-page/10 px-4 py-2 text-[11px] font-bold tracking-wide ring-1 ring-page/25 backdrop-blur-md lg:inline-flex ${b.pos}`}
          style={{ animationDelay: b.delay, ['--r' as string]: b.r }}>
          <Sparkles size={13} className="text-brass" />{b.text}
        </motion.span>
      ))}

      <motion.div style={{ y: yText, opacity: fade }} className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 pb-28 pt-40 text-center sm:px-6 sm:pt-48 lg:px-8">
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8, ease: EASE }}
          className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.34em] text-brass">
          <span className="h-px w-10 bg-saffron" /> Lavanya Dental Care · Chennai <span className="h-px w-10 bg-saffron" />
        </motion.p>
        <h1 className="mt-6 font-serif-luxe text-[2.9rem] font-semibold leading-[1.02] sm:text-7xl lg:text-[5.6rem]">
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-1">
              <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 1.05 + i * 0.16, duration: 1, ease: EASE }}
                className={`block ${i === 1 ? 'italic text-brass' : ''}`}>{l}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.9, ease: EASE }}
          className="mt-6 max-w-xl text-balance text-base leading-relaxed text-cream/75 sm:text-lg">
          Comprehensive dental care under one roof — from root canals and implants to kids dentistry and braces. Modern equipment, in-clinic digital X-ray (RVG), and personalised treatment planning for every patient.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.8, duration: 0.9, ease: EASE }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton onClick={() => document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' })}>
            {nocturnal ? 'Enter The Vault' : 'Explore Services'} <ArrowDown size={16} />
          </MagneticButton>
                      <MagneticButton dark onClick={() => { go('studio'); window.scrollTo({ top: 0 }); }} className="!bg-page !text-ink hover:!text-cream">
            {nocturnal ? 'Curate A Gift Box' : 'Book Appointment'} <ArrowRight size={16} />
          </MagneticButton>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 1 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[11px] font-bold uppercase tracking-[0.2em] text-cream/60">
          <span>4.9 ★ · 100+ Happy Patients</span><span className="hidden h-3 w-px bg-page/30 sm:block" />
          <span>RVG Digital X-ray</span><span className="hidden h-3 w-px bg-page/30 sm:block" />
          <span>2 Branches in Chennai</span>
        </motion.div>
      </motion.div>
      <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream/70"><ArrowDown size={20} /></motion.div>
    </section>
  );
}

/* ---------------- MARQUEE + BENTO ---------------- */
export function Marquee() {
  const theme = useStore((s) => s.theme);
  const items = theme === 'swiss'
    ? ['IN-CLINIC RVG X-RAY', 'SAFE & STERILE PROTOCOLS', 'PERSONALISED TREATMENT PLANS', 'TWO CONVENIENT BRANCHES']
    : theme === 'royal'
    ? ['Gentle Care', 'Expert Surgeons', 'Modern Equipment', 'Family Dentistry', 'Painless Procedures']
    : theme === 'nocturnal'
    ? ['ROOT CANAL TREATMENT', 'DENTAL IMPLANTS', 'KIDS DENTISTRY', 'BRACES & INVISALIGN', 'TEETH WHITENING']
    : ['Root Canal Treatment', 'Dental Implants', 'Kids Dentistry', 'Braces & Invisalign', 'Teeth Whitening', 'Oral Surgery', 'Dental Checkups'];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-saffron/25 bg-sand py-3.5" aria-hidden>
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {row.map((t, i) => <span key={i} className="flex items-center gap-10 text-xs font-bold uppercase tracking-[0.3em] text-ink/70">{t}<Sparkles size={12} className="text-saffron" /></span>)}
      </div>
    </div>
  );
}

export function Bento() {
  const go = useStore((s) => s.go);
  const tiles = [
    { title: 'Root Canal Treatment', sub: 'Painless single-visit RCT · from ₹4,500', img: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80', cls: 'md:col-span-2 md:row-span-2 min-h-[320px]', cat: 'Root Canal' },
    { title: 'Dental Implants', sub: 'Permanent tooth replacement · from ₹25,000', img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80', cls: 'min-h-[240px]', cat: 'Implants' },
    { title: 'Kids Dentistry', sub: 'Gentle care for children · from ₹800', img: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80', cls: 'min-h-[240px]', cat: 'Kids Dentistry' },
    { title: 'Braces & Invisalign', sub: 'Orthodontic treatment · from ₹35,000', img: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1600&q=80', cls: 'md:col-span-2 min-h-[220px]', cat: 'Orthodontics' },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <Reveal><Eyebrow>Our Dental Services</Eyebrow></Reveal>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <Reveal delay={0.08}><h2 className="max-w-xl font-serif-luxe text-4xl font-semibold leading-tight sm:text-5xl">Comprehensive care, <em className="text-saffronDark">under one roof</em></h2></Reveal>
        <Reveal delay={0.16}><MagneticButton onClick={() => { go('shop'); window.scrollTo({ top: 0 }); }}>View Services <ArrowRight size={16} /></MagneticButton></Reveal>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {tiles.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.08} className={t.cls.split(' ')[0].includes('col-span-2') ? 'md:col-span-2' : ''}>
            <button onClick={() => { go('shop'); window.scrollTo({ top: 0 }); }}
              className={`group relative block w-full overflow-hidden rounded-[1.6rem] text-left shadow-soft ${t.cls.replace(/md:col-span-2|md:row-span-2/g, '')}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.img} alt={t.title} loading="lazy" className="slow-zoom-img absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110" />
              <span className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/15 to-transparent transition-opacity duration-700 group-hover:from-espresso/85" />
              <span className="absolute inset-x-0 bottom-0 p-6 text-cream">
                <span className="block font-serif-luxe text-3xl font-semibold">{t.title}</span>
                <span className="mt-1 block text-sm text-cream/75">{t.sub}</span>
                <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brass opacity-0 transition-all duration-500 group-hover:opacity-100">Discover <ArrowRight size={14} /></span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- ORIGIN EXPLORER (GSAP pinned) ---------------- */
export function OriginExplorer() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const go = useStore((s) => s.go);

  // useLayoutEffect (not useEffect) so cleanup runs before React removes the
  // pinned section from the DOM: GSAP wraps it in a pin-spacer, and removing
  // the section while the spacer holds it crashes React's removeChild.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current; if (!track) return;
      const getX = () => -(track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: getX, ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current, start: 'top top', end: () => `+=${track.scrollWidth - window.innerWidth}`,
          scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.min(ORIGINS_STORY.length - 1, Math.floor(self.progress * ORIGINS_STORY.length))),
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="origins" ref={sectionRef} className="grain relative overflow-hidden bg-cardamom text-cream">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <svg viewBox="0 0 1200 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#FAF7F2" strokeWidth="1.2">
          <circle cx="200" cy="300" r="180" /><circle cx="560" cy="260" r="130" /><circle cx="900" cy="320" r="200" />
          <path d="M0 420 Q 300 300 600 400 T 1200 340" /><path d="M0 180 Q 400 260 1200 160" />
        </svg>
      </div>
      <div className="relative z-10 px-4 pt-20 sm:px-6 lg:px-8">
        <Eyebrow light>Our Branches & Specialists — scroll to explore</Eyebrow>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif-luxe text-4xl font-semibold sm:text-5xl">From two <em className="text-brass">branches</em> to your smile</h2>
          <div className="flex items-center gap-2 pb-1">
            {ORIGINS_STORY.map((o, i) => (
              <span key={o.id} className={`h-1.5 rounded-full transition-all duration-700 ${i === active ? 'w-10 bg-saffron' : 'w-4 bg-page/35'}`} />
            ))}
            <span className="ml-3 text-xs font-bold uppercase tracking-widest text-cream/80">{ORIGINS_STORY[active].region}</span>
          </div>
        </div>
      </div>
      <div ref={trackRef} className="relative z-10 flex w-max gap-6 px-4 py-12 sm:px-6 lg:px-8">
        {ORIGINS_STORY.map((o, i) => (
          <article key={o.id} className="group w-[82vw] max-w-[560px] shrink-0 overflow-hidden rounded-[1.6rem] bg-page text-ink shadow-luxe sm:w-[52vw] lg:w-[38vw]">
            <div className="relative h-64 overflow-hidden sm:h-72">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={o.image} alt={`${o.region} — ${o.product}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] group-hover:scale-105" />
              <span className="absolute left-5 top-5 rounded-full bg-espresso/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-cream backdrop-blur">{o.country}</span>
              <span className="absolute bottom-5 right-5 text-right">
                <span className="block font-serif-luxe text-4xl font-bold text-cream drop-shadow-lg">{o.stat}</span>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-cream/85">{o.statLabel}</span>
              </span>
            </div>
            <div className="p-6 sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-saffron">Stop 0{i + 1} · {o.region}</p>
              <h3 className="mt-2 font-serif-luxe text-[1.7rem] font-semibold leading-tight">{o.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{o.body}</p>
              <button onClick={() => { go('shop'); window.scrollTo({ top: 0 }); }} className="mt-5 inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-xs font-bold text-cream transition hover:bg-saffron hover:text-ink">
                View {o.product} <ArrowRight size={14} />
              </button>
            </div>
          </article>
        ))}
        <div className="flex w-[70vw] shrink-0 items-center justify-center sm:w-[36vw]">
          <div className="max-w-xs text-center">
            <Leaf size={36} className="mx-auto text-brass" />
            <p className="mt-4 font-serif-luxe text-3xl font-semibold">Traceable to your care.</p>
            <p className="mt-2 text-sm text-cream/75">Every treatment is planned with care. In-clinic RVG digital X-ray, safe & sterile protocols and personalised treatment plans.</p>
          </div>
        </div>
      </div>
      <div className="relative z-10 px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 rounded-[1.4rem] bg-espresso/35 p-6 ring-1 ring-page/15 backdrop-blur sm:grid-cols-3">
          {[
            { icon: Leaf, t: 'In-clinic RVG X-ray', s: 'Quick, accurate diagnostics' },
            { icon: ShieldCheckIcon, t: 'Safe & sterile protocols', s: 'Strict hygiene standards' },
            { icon: PackageCheck, t: 'Personalised treatment plans', s: 'Tailored to every patient' },
          ].map((x) => (
            <div key={x.t} className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron/20 text-brass"><x.icon size={19} /></span><span><span className="block text-sm font-bold">{x.t}</span><span className="mt-0.5 block text-xs text-cream/70">{x.s}</span></span></div>
          ))}
        </div>
      </div>
    </section>
  );
}
function ShieldCheckIcon(props: { size?: number }) { return <PackageCheck {...props} />; }

/* ---------------- BESTSELLERS CAROUSEL ---------------- */
export function Bestsellers() {
  const track = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * 380, behavior: 'smooth' });
  return (
    <section id="bestsellers" className="bg-sand/60 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Reveal><Eyebrow>Our Services</Eyebrow></Reveal>
            <Reveal delay={0.08}><h2 className="mt-3 font-serif-luxe text-4xl font-semibold sm:text-5xl">Trusted by <em className="text-saffronDark">100+ happy patients</em></h2></Reveal>
          </div>
          <Reveal delay={0.14}>
            <div className="flex gap-2">
              <button onClick={() => scrollBy(-1)} aria-label="Scroll bestsellers left" className="flex h-12 w-12 items-center justify-center rounded-full bg-card shadow ring-1 ring-ink/10 transition hover:bg-espresso hover:text-cream"><ChevronLeft size={19} /></button>
              <button onClick={() => scrollBy(1)} aria-label="Scroll bestsellers right" className="flex h-12 w-12 items-center justify-center rounded-full bg-card shadow ring-1 ring-ink/10 transition hover:bg-espresso hover:text-cream"><ChevronRight size={19} /></button>
            </div>
          </Reveal>
        </div>
      </div>
      <div ref={track} data-lenis-prevent className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {PRODUCTS.slice(0, 5).map((p, i) => (
          <div key={p.id} className="w-[300px] shrink-0 snap-start sm:w-[340px]"><ProductCard p={p} index={i} /></div>
        ))}
      </div>
      <p className="mt-4 text-center text-xs font-semibold text-muted">Drag or scroll sideways · indicative prices in ₹</p>
    </section>
  );
}

/* ---------------- GIFTING BANNER + RITUAL ---------------- */
export function GiftingBanner() {
  const go = useStore((s) => s.go);
  const theme = useStore((s) => s.theme);
  return (
    <section className="grain relative overflow-hidden bg-espresso py-24 text-cream lg:py-32">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1800&q=80" alt="Ready for a healthier smile" loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/85 to-espresso/40" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <Reveal><Eyebrow light>{theme === 'swiss' ? 'Architectural Care — Matte Carbon & Brushed Aluminium' : theme === 'royal' ? 'Wedding & Festive Concierge' : 'Ready for a Healthier Smile'}</Eyebrow></Reveal>
          <Reveal delay={0.1}><h2 className="mt-4 font-serif-luxe text-4xl font-semibold leading-tight sm:text-6xl">Ready for a Healthier, <em className="text-brass">Brighter Smile</em></h2></Reveal>
          <Reveal delay={0.18}>
            <p className="mt-5 max-w-lg leading-relaxed text-cream/75">Walk in or call us today — our friendly team will guide you through every step of your dental journey with care and comfort.</p>
          </Reveal>
          <Reveal delay={0.26}>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton onClick={() => { go('studio'); window.scrollTo({ top: 0 }); }}>Book Appointment <Gift size={16} /></MagneticButton>
              <MagneticButton light onClick={() => { go('shop'); window.scrollTo({ top: 0 }); }}>View Services</MagneticButton>
            </div>
          </Reveal>
          <Reveal delay={0.34}>
            <div className="mt-10 flex flex-wrap gap-2">
              {['Root Canal', 'Dental Implants', 'Kids Dentistry', 'Braces & Invisalign'].map((t) => (
                <span key={t} className="rounded-full bg-page/10 px-3.5 py-1.5 text-[11px] font-bold ring-1 ring-page/20">{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.2} y={40}>
          <TiltCard className="mx-auto max-w-md">
            <div className="rounded-[1.8rem] bg-page p-3 text-ink shadow-luxe">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1000&q=80" alt="Dental care" className="aspect-[4/3] w-full rounded-[1.3rem] object-cover" />
              <div className="flex items-center justify-between px-3 py-4">
                <div><p className="font-serif-luxe text-xl font-bold">Lavanya Dental Care</p><p className="text-xs text-muted">Annanur & Ayappakkam · Chennai</p></div>
                <p className="text-right"><span className="block text-lg font-extrabold">+91 93453 07232</span><span className="block text-[11px] font-semibold text-muted">Call / WhatsApp</span></p>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

export function Ritual() {
  const steps = [
    { icon: HandHeart, n: '01', t: 'Consultation', s: 'Detailed exam, digital RVG X-ray and personalised treatment plan.' },
    { icon: Sparkles, n: '02', t: 'Gentle treatment', s: 'Painless procedures by specialist doctors with modern equipment.' },
    { icon: PackageCheck, n: '03', t: 'Follow-up care', s: 'Clear communication and aftercare for lasting healthy smiles.' },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <Reveal><Eyebrow>Our Approach</Eyebrow></Reveal>
      <Reveal delay={0.08}><h2 className="mt-3 max-w-2xl font-serif-luxe text-4xl font-semibold leading-tight sm:text-5xl">Gentle care, <em className="text-saffronDark">lasting smiles</em></h2></Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.1}>
            <div className="group h-full rounded-[1.5rem] bg-card p-7 shadow-soft ring-1 ring-ink/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-luxe">
              <span className="font-serif-luxe text-5xl font-bold text-saffron/25 transition-colors group-hover:text-saffron/50">{s.n}</span>
              <span className="mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-sand text-saffronDark"><s.icon size={22} /></span>
              <h3 className="mt-4 font-serif-luxe text-2xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.s}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.15} className="mt-12">
        <div className="relative overflow-hidden rounded-[1.8rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1800&q=80" alt="Dental care team at work" loading="lazy" className="h-64 w-full object-cover sm:h-80" />
          <div className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-espresso/80 via-transparent p-7 text-cream sm:p-10">
            <p className="font-serif-luxe text-3xl font-semibold sm:text-4xl">“Smile, let happiness begin.”</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-cream/80"><Crown size={15} className="text-brass" /> Lavanya Dental Care — comprehensive dental care under one roof.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* Counter for hero-adjacent stats (used in Home) */
export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now(); const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{val.toLocaleString('en-IN')}{suffix}</span>;
}

export function StatsBar() {
  const stats = [
    { v: 100, s: '+', l: 'Happy patients' },
    { v: 4, s: '+', l: 'Specialist doctors' },
    { v: 7, s: '+', l: 'Dental services' },
    { v: 2, s: '', l: 'Branches in Chennai' },
  ];
  return (
    <section className="border-y border-saffron/20 bg-sand/70">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((x) => (
          <div key={x.l}>
            <p className="font-serif-luxe text-4xl font-bold text-ink"><Counter to={x.v} suffix={x.s} /></p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">{x.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- NEO-MUGHAL ROYAL HERO ---------------- */
export function RoyalHero() {
  const go = useStore((s) => s.go);
  const addToCart = useStore((s) => s.addToCart);
  const picks = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[2]];
  const [idx, setIdx] = useState(0);
  const active = picks[idx];
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 16 });
  const badgeX = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), { stiffness: 90, damping: 18 });
  const badgeY = useSpring(useTransform(my, [-0.5, 0.5], [-10, 10]), { stiffness: 90, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section onMouseMove={onMove} className="grain relative overflow-hidden bg-page text-ink">
      <svg viewBox="0 0 100 100" aria-hidden className="absolute -right-10 top-32 hidden h-56 w-56 rotate-12 text-saffron/25 md:block" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M50 96 C18 62 18 28 50 4 C82 28 82 62 50 96Z" /><path d="M50 96 C38 66 38 36 50 8" /><path d="M50 96 C62 66 62 36 50 8" />
      </svg>
      <svg viewBox="0 0 100 100" aria-hidden className="absolute -left-16 bottom-10 hidden h-48 w-48 -rotate-12 text-cardamom/25 md:block" fill="none" stroke="currentColor" strokeWidth="1.4">
        <path d="M50 96 C18 62 18 28 50 4 C82 28 82 62 50 96Z" /><path d="M50 96 V10" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-24 pt-36 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pt-44">
        <div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.8, ease: EASE }}
            className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.34em] text-saffronDark">
            <span className="h-px w-10 bg-saffron" /> Lavanya Dental Care · Chennai <span className="h-px w-10 bg-saffron" />
          </motion.p>
          <h1 className="mt-6 font-serif-luxe text-[2.8rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[4.4rem]">
            {['From Royal Orchards', 'to Your Table'].map((l, i) => (
              <span key={l} className="block overflow-hidden pb-1">
                <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 1.3 + i * 0.16, duration: 1, ease: EASE }}
                  className={`block ${i === 1 ? 'italic text-saffronDark' : ''}`}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.9, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Comprehensive dental care under one roof — root canals, implants, kids dentistry, braces and whitening by specialist doctors.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.9, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton onClick={() => document.getElementById('wellness')?.scrollIntoView({ behavior: 'smooth' })}>
              Shop the Harvest <ArrowDown size={16} />
            </MagneticButton>
            <MagneticButton dark onClick={() => { go('studio'); window.scrollTo({ top: 0 }); }}>
              Build a Shagun Box <Gift size={16} />
            </MagneticButton>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 1 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
            <span>4.9 ★ · 100+ Happy Patients</span><span className="hidden h-3 w-px bg-ink/20 sm:block" />
            <span>RVG Digital X-ray</span><span className="hidden h-3 w-px bg-ink/20 sm:block" />
            <span>2 Branches in Chennai</span>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.45, duration: 1, ease: EASE }} className="relative mx-auto w-full max-w-md">
          <div className="royal-spin absolute -left-8 -top-10 z-20 hidden h-32 w-32 sm:block" aria-hidden>
            <svg viewBox="0 0 100 100" className="h-full w-full">
              <defs><path id="crestcirc" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
              <text className="fill-saffronDark text-[8px] font-bold uppercase" style={{ letterSpacing: '2.5px' }}>
                <textPath href="#crestcirc">Lavanya Dental Care · Chennai · </textPath>
              </text>
            </svg>
            <Leaf size={22} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-cardamom" />
          </div>

          <motion.div style={{ rotateX, rotateY, transformPerspective: 900 }}>
            <div className="rounded-b-[2rem] rounded-t-[999px] border-2 border-brass/50 bg-sand/70 p-3 shadow-luxe">
              <div className="relative aspect-[4/5] overflow-hidden rounded-b-[1.6rem] rounded-t-[999px] bg-sand">
                <AnimatePresence mode="wait">
                  <motion.img key={active.id} src={active.image} alt={active.name}
                    initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE }} className="absolute inset-0 h-full w-full object-cover" />
                </AnimatePresence>
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/70 px-5 pb-4 pt-10 text-cream">
                  <span className="block font-serif-luxe text-xl font-semibold leading-tight">{active.name}</span>
                  <span className="mt-0.5 block text-xs text-cream/80">{active.origin} · {active.harvest}</span>
                </span>
              </div>
            </div>
          </motion.div>

          <motion.span style={{ x: badgeX, y: badgeY }} className="absolute -right-3 top-16 z-10 hidden rotate-3 items-center gap-2 rounded-full bg-card px-4 py-2 text-[11px] font-bold shadow-luxe ring-1 ring-ink/10 sm:inline-flex">
            <Sparkles size={13} className="text-saffron" /> Expert Care
          </motion.span>
          <motion.span style={{ x: badgeY, y: badgeX }} className="absolute -left-3 bottom-36 z-10 hidden -rotate-2 items-center gap-2 rounded-full bg-card px-4 py-2 text-[11px] font-bold shadow-luxe ring-1 ring-ink/10 sm:inline-flex">
            <Leaf size={13} className="text-cardamom" /> Sterile
          </motion.span>

          <div className="mt-6 flex items-end justify-between gap-3">
            <div className="flex gap-2.5">
              {picks.map((p, i) => (
                <button key={p.id} onClick={() => setIdx(i)} aria-pressed={idx === i} aria-label={`Preview ${p.name}`}
                  className={`h-20 w-16 overflow-hidden rounded-b-xl rounded-t-[999px] shadow transition-all duration-500 ${idx === i ? 'ring-[3px] ring-saffron' : 'opacity-70 hover:opacity-100'}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <div className="text-right">
              <p className="text-xl font-extrabold tabular-nums">{inr(active.prices['500g'])}<span className="ml-1.5 text-sm font-semibold text-muted line-through">{inr(active.mrp['500g'])}</span></p>
              <button onClick={() => addToCart(productLine(active, '500g'))}
                className="liquid-btn mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-saffron px-4 py-2.5 text-xs font-bold text-onaccent transition-colors hover:text-ink">
                <ShoppingBag size={14} /> Add
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- WELLNESS & OCCASION PILLS ---------------- */
const WELLNESS_PILLS: { label: string; test: (p: Product) => boolean }[] = [
  { label: 'Daily Immunity', test: (p) => p.benefit.includes('Immunity') },
  { label: 'Brain & Kids', test: (p) => ['shilajit-trail-mix', 'mamra-almonds', 'hazelnuts'].includes(p.id) },
  { label: 'Keto & Fitness', test: (p) => p.benefit.includes('Keto') },
  { label: 'Shagun & Wedding Gifting', test: (p) => p.benefit.includes('Festive Gifting') },
  { label: 'Festive Specials', test: (p) => p.category === 'Saffron & Berries' },
];

export function WellnessShowcase() {
  const [pill, setPill] = useState(WELLNESS_PILLS[0].label);
  const active = WELLNESS_PILLS.find((x) => x.label === pill) ?? WELLNESS_PILLS[0];
  const list = PRODUCTS.filter(active.test);
  return (
    <section id="wellness" className="bg-sand/60 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal><Eyebrow>Shop by Wellness & Occasion</Eyebrow></Reveal>
        <Reveal delay={0.08}><h2 className="mt-3 max-w-2xl font-serif-luxe text-4xl font-semibold leading-tight sm:text-5xl">Pick a ritual, <em className="text-saffronDark">we fill the jar</em></h2></Reveal>
        <Reveal delay={0.14}>
          <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Shop by wellness and occasion">
            {WELLNESS_PILLS.map((x) => (
              <button key={x.label} role="tab" aria-selected={pill === x.label} onClick={() => setPill(x.label)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${pill === x.label ? 'text-onaccent' : 'bg-card text-muted shadow-soft hover:text-ink'}`}>
                {pill === x.label && <motion.span layoutId="wellness-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} className="absolute inset-0 rounded-full bg-saffron" />}
                <span className="relative z-10">{x.label}</span>
              </button>
            ))}
          </div>
        </Reveal>
        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.5, ease: EASE }}>
                <ProductCard p={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-6 text-center text-xs font-semibold text-muted">{list.length} picks for {pill.toLowerCase()}</p>
      </div>
    </section>
  );
}


/* ---------------- SWISS EDITORIAL: HERO + GOAL MATRIX + HARVEST LEDGER ---------------- */
const SWISS_HOTSPOTS = [
  { label: 'OIL 49.9%', note: 'Mamra kernels test at 49.9% natural oil — no added oil, ever.', pos: 'left-[18%] top-[26%]' },
  { label: 'ALT 1,800M', note: 'Picked at 1,800 m in Pulwama, then sun-dried on kitchen rooftops.', pos: 'right-[14%] top-[42%]' },
  { label: 'BATCH K01', note: 'Lot K01 traces to one valley harvest, lab-tested before sealing.', pos: 'left-[30%] bottom-[20%]' },
];

export function SwissHero() {
  const go = useStore((s) => s.go);
  const addToCart = useStore((s) => s.addToCart);
  const active = PRODUCTS[0];
  const [loupe, setLoupe] = useState<{ x: number; y: number } | null>(null);
  const [hot, setHot] = useState(0);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setLoupe({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  return (
    <section className="relative overflow-hidden bg-page text-ink">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{
        backgroundImage: 'linear-gradient(to right, rgb(20 20 19 / 0.07) 1px, transparent 1px)',
        backgroundSize: 'calc(100% / 12) 100%',
      }} />
      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-36 sm:px-6 lg:px-8 lg:pt-44">
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.7, ease: EASE }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-muted">
          <span className="inline-flex items-center gap-2"><span className="h-2 w-2 animate-pulse bg-saffron" /> Lavanya Dental Care · Annanur & Ayappakkam</span>
          <span className="hidden sm:inline">+91 93453 07232</span>
        </motion.p>
        <div className="mt-6 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[3.4rem] font-bold leading-[0.98] sm:text-7xl lg:text-[5.8rem]">
              {['Raw harvest,', 'precisely', 'indexed.'].map((l, i) => (
                <span key={l} className="block overflow-hidden pb-1">
                  <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 1.3 + i * 0.14, duration: 0.9, ease: EASE }}
                    className={`block ${i === 1 ? 'font-accent normal-case italic font-normal text-saffronDark' : ''}`}>{l}</motion.span>
                </span>
              ))}
            </h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.75, duration: 0.8, ease: EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Every treatment is planned with care — exam, digital RVG X-ray and a personalised plan. Hover the photograph to explore our clinic.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.8, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3">
              <button onClick={() => document.getElementById('swiss-matrix')?.scrollIntoView({ behavior: 'smooth' })}
                className="liquid-btn inline-flex items-center gap-2 bg-espresso px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-cream transition-colors hover:text-ink">
                Open the index <ArrowDown size={15} />
              </button>
              <button onClick={() => { go('studio'); window.scrollTo({ top: 0 }); }}
                className="inline-flex items-center gap-2 border border-ink/25 bg-card px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:bg-saffron hover:text-ink">
                Build a tin <Gift size={15} />
              </button>
              <span className="font-mono text-sm font-bold tabular-nums">{inr(active.prices['500g'])}<span className="ml-2 text-muted line-through">{inr(active.mrp['500g'])}</span></span>
              <button onClick={() => addToCart(productLine(active, '500g'))}
                className="inline-flex items-center gap-1.5 bg-saffron px-4 py-2.5 font-mono text-xs font-bold uppercase text-ink transition-colors hover:bg-espresso hover:text-cream">
                <ShoppingBag size={14} /> Add
              </button>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1, duration: 0.8 }}
              className="mt-10 grid max-w-lg grid-cols-3 border border-ink/15 font-mono">
              {[['12,400+', 'HOMES'], ['40+', 'FARMS'], ['28', 'STATES']].map(([v, l], i) => (
                <div key={l} className={`px-4 py-3 ${i > 0 ? 'border-l border-ink/15' : ''}`}>
                  <p className="text-lg font-bold tabular-nums">{v}</p>
                  <p className="text-[9px] uppercase tracking-[0.24em] text-muted">{l}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.9, ease: EASE }} className="lg:col-span-5">
            <div className="border border-ink/20 bg-card p-2">
              <div className="relative aspect-[4/5] cursor-crosshair overflow-hidden bg-sand sm:aspect-[4/4.4]"
                onMouseMove={onMove} onMouseLeave={() => setLoupe(null)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={active.image} alt="Macro photograph of Kashmiri Mamra almonds" className="absolute inset-0 h-full w-full object-cover" />
                {loupe && (
                  <div aria-hidden className="swiss-loupe pointer-events-none absolute z-20 hidden h-48 w-48 border-2 border-ink shadow-luxe md:block"
                    style={{
                      left: `${loupe.x}%`, top: `${loupe.y}%`, transform: 'translate(-50%, -50%)',
                      backgroundImage: `url(${active.image})`, backgroundSize: '220% 220%',
                      backgroundPosition: `${loupe.x}% ${loupe.y}%`, backgroundColor: '#EAE8E1',
                    }} />
                )}
                {SWISS_HOTSPOTS.map((h, i) => (
                  <button key={h.label} onClick={() => setHot(i)} aria-pressed={hot === i} aria-label={`Specimen note: ${h.label}`}
                    className={`absolute z-10 flex items-center gap-1.5 border px-2 py-1 font-mono text-[9px] font-bold tracking-[0.14em] backdrop-blur transition-colors ${h.pos} ${hot === i ? 'border-ink bg-saffron text-ink' : 'border-ink/30 bg-page/85 text-ink hover:bg-saffron'}`}>
                    <span className="h-1.5 w-1.5 bg-ink" />{h.label}
                  </button>
                ))}
                <span className="absolute bottom-0 inset-x-0 flex items-center justify-between bg-ink px-4 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-cream">
                  <span>Lavanya Dental Care · Annanur</span><span className="tabular-nums">13.12°N 80.13°E</span>
                </span>
              </div>
            </div>
            <p className="mt-3 border border-ink/15 bg-sand/70 px-4 py-3 font-mono text-xs leading-relaxed" aria-live="polite">
              <span className="font-bold text-saffronDark">{SWISS_HOTSPOTS[hot].label}</span> — {SWISS_HOTSPOTS[hot].note}
            </p>
            <p className="mt-2 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted md:block">Hover photograph: macro loupe · tap a pin: lab note</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const SWISS_GOALS: { label: string; test: (p: Product) => boolean }[] = [
  { label: 'High-Protein & Keto', test: (p) => p.benefit.includes('Keto') },
  { label: 'Cognitive & Daily Focus', test: (p) => ['shilajit-trail-mix', 'mamra-almonds', 'afghani-figs'].includes(p.id) },
  { label: 'Antioxidant & Skin', test: (p) => ['zafran-pistachios', 'kashmir-saffron', 'afghani-figs', 'medjool-dates'].includes(p.id) },
  { label: 'Artisanal Spiced', test: (p) => ['zafran-pistachios', 'medjool-dates', 'hazelnuts'].includes(p.id) },
  { label: 'Curated Gift Sets', test: (p) => p.benefit.includes('Festive Gifting') },
];

export function SwissGoalMatrix() {
  const [goal, setGoal] = useState(SWISS_GOALS[0].label);
  const activeGoal = SWISS_GOALS.find((x) => x.label === goal) ?? SWISS_GOALS[0];
  const list = PRODUCTS.filter(activeGoal.test);
  return (
    <section id="swiss-matrix" className="border-t border-ink/15 bg-page py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-saffronDark">
          <span className="inline-block h-px w-10 bg-ink" /> Goal &amp; Macro Matrix
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">Filter by <em>goal,</em> not guesswork</h2>
        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Shop by goal and macro">
          {SWISS_GOALS.map((x) => (
            <button key={x.label} role="tab" aria-selected={goal === x.label} onClick={() => setGoal(x.label)}
              className={`relative shrink-0 border px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${goal === x.label ? 'border-ink text-ink' : 'border-ink/20 bg-card text-muted hover:border-ink hover:text-ink'}`}>
              {goal === x.label && <motion.span layoutId="swiss-goal-pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} className="absolute inset-0 bg-saffron" />}
              <span className="relative z-10">{x.label}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.45, ease: EASE }}>
                <ProductCard p={p} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-6 font-mono text-xs text-muted">{list.length} specimens · {goal} · prices in ₹, weight pills update live</p>
      </div>
    </section>
  );
}

const LEDGER_SPECS = [
  { coords: '34.08° N / 74.80° E', altitude: '1,800 M', moisture: '4.2%', oil: '49.9%', batch: 'IND-2026-K01' },
  { coords: '15.77° N / 73.62° E', altitude: '12 M · SEA LEVEL', moisture: '3.1%', oil: '43.9%', batch: 'IND-2026-G02' },
  { coords: '31.60° N / 65.58° E', altitude: '1,000 M', moisture: '18.5%', oil: '—', batch: 'IND-2026-A03' },
  { coords: '30.40° N / 56.01° E', altitude: '1,200 M', moisture: '4.8%', oil: '45.3%', batch: 'IND-2026-I04' },
];

export function SwissLedger() {
  const go = useStore((s) => s.go);
  const [active, setActive] = useState(0);
  const blocksRef = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight / 2;
      blocksRef.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) setActive(i);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const story = ORIGINS_STORY[active];
  const spec = LEDGER_SPECS[active];
  const rows: [string, string][] = [
    ['Origin', story.region],
    ['Coordinates', spec.coords],
    ['Altitude', spec.altitude],
    ['Moisture', spec.moisture],
    ['Oil content', spec.oil],
    ['Branch ID', spec.batch],
  ];
  return (
    <section id="swiss-ledger" className="border-t border-ink/15 bg-sand/60">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
        <div className="relative">
          <div className="sticky top-24 border-b border-ink/15 bg-page px-4 py-10 sm:px-6 lg:top-28 lg:border-b-0 lg:border-r lg:px-8">
            <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-saffronDark">
              <span className="inline-block h-px w-10 bg-ink" /> Care Ledger · Live Spec Sheet
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl">{story.title}</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{story.body}</p>
            <dl className="mt-8 border border-ink/20 font-mono">
              {rows.map(([k, v], i) => (
                <div key={k} className={`flex items-center justify-between px-4 py-2.5 ${i > 0 ? 'border-t border-ink/15' : ''} ${i % 2 ? 'bg-sand/50' : 'bg-card'}`}>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted">{k}</dt>
                  <dd className="text-sm font-bold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Spec sheet updates as you scroll · Licence 10012043001234</p>
            <button onClick={() => { go('shop'); window.scrollTo({ top: 0 }); }}
              className="mt-6 inline-flex items-center gap-2 bg-espresso px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-saffron hover:text-ink">
              Shop {story.product} <ArrowRight size={14} />
            </button>
          </div>
        </div>
        <div>
          {ORIGINS_STORY.map((o, i) => (
            <article key={o.id} ref={(el) => { blocksRef.current[i] = el; }}
              className={`border-b border-ink/15 px-4 py-14 transition-opacity duration-500 sm:px-6 lg:px-8 ${active === i ? 'opacity-100' : 'opacity-60'}`}>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-saffronDark">Entry 0{i + 1} · {o.region} · {o.country}</p>
              <div className="mt-4 overflow-hidden border border-ink/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={o.image} alt={`${o.region} — ${o.product}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </div>
              <h3 className="mt-5 font-display text-3xl font-bold leading-tight">{o.title}</h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">{o.body}</p>
              <p className="mt-4 font-mono text-xs"><span className="text-xl font-bold tabular-nums">{o.stat}</span> <span className="uppercase tracking-[0.18em] text-muted">{o.statLabel}</span></p>
            </article>
          ))}
          <div className="px-4 py-14 sm:px-6 lg:px-8">
            <p className="font-accent text-3xl italic">Traceable to your care.</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">Cold-chain storage, slow-air roasting with zero palm oil, and direct farmer partnerships from Kashmir to Kerman.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
