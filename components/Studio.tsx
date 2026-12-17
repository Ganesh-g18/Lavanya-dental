'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, CalendarCheck, MapPin, Phone, Clock, User, Sparkles, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PACKAGES, PRODUCTS, BRANCH_LIST, CLINIC_HOURS, CLINIC_PHONE, CLINIC_PHONE_HREF } from '@/lib/data';
import { useStore } from '@/lib/store';
import { Eyebrow, Reveal } from './ui';

const TIME_SLOTS = ['10:00 AM – 12:00 PM', '12:00 PM – 3:00 PM', '3:00 PM – 6:00 PM', '6:00 PM – 8:30 PM'];
const INTERESTS = [...PACKAGES.map((p) => p.name), ...PRODUCTS.map((p) => p.name), 'General Consultation'];

export default function Studio() {
  const theme = useStore((s) => s.theme);
  const swiss = theme === 'swiss';
  const bookedPackage = useStore((s) => s.bookedPackage);
  const setBookedPackage = useStore((s) => s.setBookedPackage);
  const [chosen, setChosen] = useState(PACKAGES[0].id);
  const [form, setForm] = useState({
    name: '', phone: '', branch: BRANCH_LIST[0], interest: PACKAGES[0].name, date: '', slot: TIME_SLOTS[0], notes: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!bookedPackage) return;
    if (INTERESTS.includes(bookedPackage)) setForm((f) => ({ ...f, interest: bookedPackage }));
    const pkg = PACKAGES.find((p) => p.name === bookedPackage);
    if (pkg) setChosen(pkg.id);
    setBookedPackage(null);
  }, [bookedPackage, setBookedPackage]);

  const pickPackage = (id: string) => {
    const pkg = PACKAGES.find((p) => p.id === id);
    if (!pkg) return;
    setChosen(id);
    setForm((f) => ({ ...f, interest: pkg.name }));
    setSubmitted(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = form.phone.replace(/\D/g, '');
    if (form.name.trim().length < 2) { setError('Please enter your name.'); return; }
    if (!/^\d{10}$/.test(phone)) { setError('Please enter a valid 10-digit mobile number.'); return; }
    if (!form.date) { setError('Please choose a preferred date.'); return; }
    setError('');
    setSubmitted(true);
  };

  const update = (key: keyof typeof form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setSubmitted(false);
  };

  const activePackage = PACKAGES.find((p) => p.id === chosen) ?? PACKAGES[0];

  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 pt-36 sm:px-6 lg:px-8 lg:pt-44">
      <Eyebrow>Smile Packages &amp; Appointments</Eyebrow>
      <h1 className="mt-3 max-w-2xl font-serif-luxe text-4xl font-semibold leading-tight sm:text-6xl">
        Complete care for your <em className="text-saffronDark">smile</em>
      </h1>
      <p className="mt-4 max-w-xl text-muted">
        Choose a smile package, then book a visit at Annanur or Ayappakkam. Our team will confirm your slot by phone. Indicative package cost is shared at consultation.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PACKAGES.map((pkg, i) => {
          const active = chosen === pkg.id;
          return (
            <Reveal key={pkg.id} delay={i * 0.06}>
              <button onClick={() => pickPackage(pkg.id)} aria-pressed={active}
                className={`flex h-full w-full flex-col overflow-hidden rounded-[1.4rem] bg-card text-left shadow-soft ring-2 transition-all duration-500 ${active ? 'ring-saffron shadow-luxe' : 'ring-ink/5 hover:ring-saffron/50'}`}>
                <span className="relative block aspect-[4/3] overflow-hidden bg-sand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pkg.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                  {pkg.badge && <span className="absolute left-3 top-3 rounded-full bg-saffron px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-onaccent">{pkg.badge}</span>}
                  {active && <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-espresso text-cream"><Check size={15} strokeWidth={3} /></span>}
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className={`font-serif-luxe text-xl font-semibold leading-tight ${swiss ? 'font-bold' : ''}`}>{pkg.name}</span>
                  <span className="mt-1.5 block text-[13px] leading-relaxed text-muted">{pkg.tagline}</span>
                  <span className="mt-4 block text-[10px] font-bold uppercase tracking-[0.2em] text-saffronDark">Best for</span>
                  <span className="block text-xs font-semibold text-ink">{pkg.bestFor}</span>
                  <span className="mt-4 block text-[11px] font-bold uppercase tracking-[0.2em] text-muted">Includes</span>
                  <span className="mt-2 block space-y-1.5">
                    {pkg.includes.slice(0, 3).map((x) => (
                      <span key={x} className="flex items-start gap-1.5 text-xs leading-snug text-muted"><Check size={13} className="mt-0.5 shrink-0 text-cardamom" />{x}</span>
                    ))}
                    {pkg.includes.length > 3 && <span className="block text-[11px] font-semibold text-muted">+ {pkg.includes.length - 3} more inclusions</span>}
                  </span>
                  <span className={`mt-5 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold transition-colors ${active ? 'bg-espresso text-cream' : 'bg-sand text-ink'}`}>
                    {active ? 'Selected — book below' : 'Choose this package'}
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>

      <div id="book" className="mt-16 grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em] text-saffron">
              <span className="inline-block h-px w-10 bg-saffron" /> Book an appointment
            </p>
            <h2 className="mt-3 font-serif-luxe text-3xl font-semibold leading-tight sm:text-4xl">Book a visit at your <em className="text-saffronDark">nearest branch</em></h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Share your details and we will call you back to confirm the date and time. For urgent pain or same-day care, please call us directly.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-7 space-y-4 rounded-[1.5rem] bg-sand/70 p-6 ring-1 ring-ink/5">
              <p className="flex items-start gap-3 text-sm"><MapPin size={17} className="mt-0.5 shrink-0 text-saffron" /><span><b className="block">Annanur (Main Branch)</b><span className="text-muted">2771, TNHB Rd, Rajammal Nagar, TNHB Colony, Annanur, Ayappakkam, Chennai 600077</span></span></p>
              <p className="flex items-start gap-3 text-sm"><MapPin size={17} className="mt-0.5 shrink-0 text-saffron" /><span><b className="block">Ayappakkam Branch</b><span className="text-muted">No: 5, Thiruverkadu Main Road, Near Sri Amman Traders, Ayappakkam, Chennai 600077</span></span></p>
              <p className="flex items-center gap-3 text-sm"><Clock size={17} className="shrink-0 text-saffron" /><span className="text-muted">{CLINIC_HOURS}</span></p>
              <a href={CLINIC_PHONE_HREF} className="flex items-center gap-3 text-sm font-bold hover:text-saffronDark"><Phone size={17} className="shrink-0 text-saffron" />{CLINIC_PHONE}</a>
              <p className="flex items-center gap-3 text-xs text-muted"><ShieldCheck size={15} className="shrink-0 text-cardamom" /> Safe &amp; sterile protocols · In-clinic RVG X-ray</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="rounded-[1.6rem] bg-card p-6 shadow-luxe ring-1 ring-ink/5 sm:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div key="done" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="py-6 text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cardamom text-cream"><CalendarCheck size={28} /></span>
                  <h3 className="mt-4 font-serif-luxe text-3xl font-semibold">Thank you, {form.name.trim().split(' ')[0]}!</h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm text-muted">Your appointment request for <b className="text-ink">{form.interest}</b> at <b className="text-ink">{form.branch}</b> on <b className="text-ink">{form.date}</b> ({form.slot}) is noted. Our team will call you on {form.phone} to confirm.</p>
                  <p className="mt-3 text-xs font-semibold text-cardamom">This form does not send data to a server. Please call us if you need an earlier slot.</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a href={CLINIC_PHONE_HREF} className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs font-bold text-cream hover:bg-saffron hover:text-ink"><Phone size={14} /> Call {CLINIC_PHONE}</a>
                    <button onClick={() => setSubmitted(false)} className="rounded-full bg-sand px-6 py-3 text-xs font-bold text-ink hover:bg-saffron">Edit request</button>
                  </div>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-2 font-serif-luxe text-2xl font-semibold"><Sparkles size={19} className="text-saffron" /> Appointment request</h3>
                    <span className="hidden rounded-full bg-sand px-3 py-1.5 text-[11px] font-bold text-muted sm:block">{activePackage.name}</span>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name">
                      <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" autoComplete="name"
                        className="w-full rounded-2xl bg-page px-4 py-3 text-sm ring-1 ring-ink/10 focus:outline-none focus:ring-saffron" />
                    </Field>
                    <Field label="Mobile number">
                      <input value={form.phone} onChange={(e) => update('phone', e.target.value.replace(/[^\d+\s]/g, '').slice(0, 14))} placeholder="10-digit mobile" inputMode="tel" autoComplete="tel"
                        className="w-full rounded-2xl bg-page px-4 py-3 text-sm ring-1 ring-ink/10 focus:outline-none focus:ring-saffron" />
                    </Field>
                    <Field label="Branch">
                      <select value={form.branch} onChange={(e) => update('branch', e.target.value)}
                        className="w-full rounded-2xl bg-page px-4 py-3 text-sm ring-1 ring-ink/10 focus:outline-none focus:ring-saffron">
                        {BRANCH_LIST.map((b) => <option key={b}>{b}</option>)}
                      </select>
                    </Field>
                    <Field label="Service or package">
                      <select value={form.interest} onChange={(e) => update('interest', e.target.value)}
                        className="w-full rounded-2xl bg-page px-4 py-3 text-sm ring-1 ring-ink/10 focus:outline-none focus:ring-saffron">
                        {INTERESTS.map((x) => <option key={x}>{x}</option>)}
                      </select>
                    </Field>
                    <Field label="Preferred date">
                      <input type="date" value={form.date} onChange={(e) => update('date', e.target.value)}
                        className="w-full rounded-2xl bg-page px-4 py-3 text-sm ring-1 ring-ink/10 focus:outline-none focus:ring-saffron" />
                    </Field>
                    <Field label="Preferred time">
                      <select value={form.slot} onChange={(e) => update('slot', e.target.value)}
                        className="w-full rounded-2xl bg-page px-4 py-3 text-sm ring-1 ring-ink/10 focus:outline-none focus:ring-saffron">
                        {TIME_SLOTS.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </Field>
                  </div>
                  <Field label="Message (optional)">
                    <textarea value={form.notes} onChange={(e) => update('notes', e.target.value.slice(0, 200))} rows={3}
                      placeholder="Tell us about your dental concern or any preferred doctor."
                      className="w-full resize-none rounded-2xl bg-page px-4 py-3 text-sm ring-1 ring-ink/10 focus:outline-none focus:ring-saffron" />
                  </Field>
                  {error && <p className="text-xs font-bold text-red-600">{error}</p>}
                  <button type="submit" className="liquid-btn flex w-full items-center justify-center gap-2 rounded-full bg-saffron py-4 text-sm font-bold text-onaccent transition-colors hover:text-ink">
                    <CalendarCheck size={17} /> Request Appointment
                  </button>
                  <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-muted"><User size={13} /> We call you back to confirm. Your details are not shared.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">{label}</span>
      <span className="mt-1.5 block">{children}</span>
    </label>
  );
}
