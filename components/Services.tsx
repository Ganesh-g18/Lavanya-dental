'use client';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { SERVICES, CATEGORIES, BENEFITS, type Service } from '@/lib/data';
import { useStore } from '@/lib/store';
import ProductCard from './ProductCard';
import { Eyebrow, Stars } from './ui';

export default function Services() {
  const theme = useStore((s) => s.theme);
  const swiss = theme === 'swiss';
  const [cat, setCat] = useState('All');
  const [benefit, setBenefit] = useState('All Concerns');
  const [q, setQ] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [ledgerView, setLedgerView] = useState(false);

  const filtered = useMemo(() => SERVICES.filter((p) => {
    const matchesCat = cat === 'All' || p.category === cat;
    const matchesBen = benefit === 'All Concerns' || p.benefit.includes(benefit);
    const matchesQ = !q || `${p.name} ${p.tagline} ${p.category} ${p.description}`.toLowerCase().includes(q.toLowerCase());
    return matchesCat && matchesBen && matchesQ;
  }), [cat, benefit, q]);

  const clear = () => { setCat('All'); setBenefit('All Concerns'); setQ(''); };

  const filterPanel = (
    <div className="space-y-7">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-muted">Category</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
              className={`rounded-full px-3.5 py-2 text-xs font-bold transition-all ${cat === c ? 'bg-espresso text-cream shadow' : 'bg-card text-muted ring-1 ring-ink/10 hover:ring-saffron'}`}>{c}</button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-muted">Your concern</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {BENEFITS.map((b) => (
            <button key={b} onClick={() => setBenefit(b)} aria-pressed={benefit === b}
              className={`rounded-full px-3.5 py-2 text-xs font-bold transition-all ${benefit === b ? 'bg-cardamom text-onaccent shadow' : 'bg-card text-muted ring-1 ring-ink/10 hover:ring-cardamom'}`}>{b}</button>
          ))}
        </div>
      </div>
      <button onClick={clear} className="flex items-center gap-1.5 text-xs font-bold text-saffronDark hover:underline"><X size={13} /> Clear all filters</button>
    </div>
  );

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 pt-36 sm:px-6 lg:px-8 lg:pt-44">
      <Eyebrow>Our Services</Eyebrow>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-serif-luxe text-4xl font-semibold sm:text-5xl">{swiss ? <>Service <em>index</em></> : <>Our <em className="text-saffronDark">services</em></>}</h1>
        <div className="relative w-full max-w-xs">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search services…" aria-label="Search dental services"
            className="w-full rounded-full bg-card py-3 pl-11 pr-4 text-sm shadow-soft ring-1 ring-ink/10 focus:outline-none focus:ring-saffron" />
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <p className="text-sm text-muted">{swiss ? <><span className="font-mono font-bold tabular-nums text-ink">{filtered.length}/{SERVICES.length}</span> services listed</> : <><b className="text-ink">{filtered.length}</b> of {SERVICES.length} services</>}</p>
        {swiss && (
          <div className="flex border border-ink/25 font-mono text-[11px] font-bold uppercase tracking-[0.14em]" role="group" aria-label="Services view">
            <button onClick={() => setLedgerView(false)} aria-pressed={!ledgerView} className={`px-3.5 py-2 transition-colors ${!ledgerView ? 'bg-ink text-cream' : 'bg-card text-muted hover:text-ink'}`}>Grid</button>
            <button onClick={() => setLedgerView(true)} aria-pressed={ledgerView} className={`px-3.5 py-2 transition-colors ${ledgerView ? 'bg-ink text-cream' : 'bg-card text-muted hover:text-ink'}`}>Index Ledger</button>
          </div>
        )}
        <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-xs font-bold shadow-soft ring-1 ring-ink/10 lg:hidden">
          <SlidersHorizontal size={14} /> Filters
        </button>
      </div>

      <AnimatePresence initial={false}>
        {showFilters && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden lg:hidden">
            <div className="mt-4 rounded-3xl bg-sand/70 p-5 ring-1 ring-ink/5">{filterPanel}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="sticky top-36 hidden rounded-[1.4rem] bg-sand/70 p-6 ring-1 ring-ink/5 lg:block">{filterPanel}</aside>
        <div>
          {filtered.length === 0 ? (
            <div className="rounded-[1.6rem] bg-card px-6 py-20 text-center shadow-soft">
              <p className="font-serif-luxe text-3xl font-semibold">No services match that search — yet</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted">Try clearing a filter or call us to ask about a treatment.</p>
              <button onClick={clear} className="mt-5 rounded-full bg-saffron px-6 py-3 text-sm font-bold text-onaccent">Clear filters</button>
            </div>
          ) : swiss && ledgerView ? (
            <SwissLedgerRows items={filtered} />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                    <ProductCard p={p} index={i} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function SwissLedgerRows({ items }: { items: Service[] }) {
  const setQuickView = useStore((s) => s.setQuickView);
  const [hover, setHover] = useState<{ id: string; y: number } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = wrapRef.current?.getBoundingClientRect();
    if (r) setHover((h) => (h ? { id: h.id, y: e.clientY - r.top } : h));
  };
  const active = items.find((p) => p.id === hover?.id);
  return (
    <div ref={wrapRef} className="relative border border-ink/20 bg-card" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
      <div aria-hidden className="pointer-events-none absolute right-[176px] top-0 z-0 hidden h-full w-px bg-ink/10 lg:block" />
      <div className="grid grid-cols-[52px_1fr_auto] items-center gap-3 border-b border-ink bg-sand/80 px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted sm:grid-cols-[64px_1fr_150px_180px]">
        <span>Idx</span><span>Service</span><span className="hidden sm:inline">Duration</span><span className="text-right">Details</span>
      </div>
      <AnimatePresence initial={false}>
        {items.map((p, i) => (
          <motion.div key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            onMouseEnter={() => setHover({ id: p.id, y: 90 })}
            className={`grid cursor-pointer grid-cols-[52px_1fr_auto] items-center gap-3 px-4 py-3.5 transition-colors sm:grid-cols-[64px_1fr_150px_180px] ${hover?.id === p.id ? 'bg-saffron/15' : ''} ${i < items.length - 1 ? 'border-b border-ink/10' : ''}`}
            onClick={() => setQuickView(p)}>
            <span className="font-mono text-xs font-bold tabular-nums text-saffronDark">{String(i + 1).padStart(2, '0')}</span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold">{p.name}</span>
              <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                <span>{p.category}</span><span className="inline-flex items-center gap-1 normal-case tracking-normal"><Stars n={p.rating} /><span className="font-bold text-ink">{p.rating.toFixed(1)}</span></span>
              </span>
            </span>
            <span className="hidden font-mono text-[11px] text-muted sm:inline">{p.duration}</span>
            <span className="flex items-center justify-end">
              <button aria-label={`View details for ${p.name}`} onClick={(e) => { e.stopPropagation(); setQuickView(p); }}
                className="h-9 shrink-0 bg-saffron px-3.5 font-mono text-[11px] font-bold uppercase text-ink transition-colors hover:bg-ink hover:text-cream">View</button>
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
      {active && (
        <motion.div aria-hidden initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute right-4 z-20 hidden w-40 border-2 border-ink bg-card shadow-[6px_6px_0_#141413] lg:block"
          style={{ top: hover?.y ?? 90, transform: 'translateY(-50%)' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={active.image} alt="" className="aspect-[4/3] w-full object-cover" />
          <p className="truncate px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">{active.name}</p>
        </motion.div>
      )}
    </div>
  );
}
