import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';

const initialState = {
  date: '',
  time: '',
  guests: '2',
  name: '',
  email: '',
  phone: '',
  occasion: '',
  notes: ''
};

export default function Reservations() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Impossible de confirmer la réservation.');
      }

      setStatus('success');
      setMessage('Demande envoyée. L’équipe vous contactera pour confirmer la table.');
      setFormData(initialState);
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  }

  return (
    <div className="grid gap-6">
      <section className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
        <SectionHeading
          eyebrow="Réservations"
          title="Un parcours simple, rapide et pensé pour le mobile."
          description="Le formulaire ci-dessous simule une vraie expérience de réservation avec les champs essentiels et une politique claire."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <form className="grid gap-4 rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm text-[#1c1714]">
              Date
              <input className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" type="date" name="date" value={formData.date} onChange={handleChange} required />
            </label>
            <label className="grid gap-2 text-sm text-[#1c1714]">
              Heure
              <input className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" type="time" name="time" value={formData.time} onChange={handleChange} required />
            </label>
            <label className="grid gap-2 text-sm text-[#1c1714]">
              Nombre d’invités
              <select className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" name="guests" value={formData.guests} onChange={handleChange}>
                {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={String(count)}>
                    {count}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm text-[#1c1714]">
              Nom complet
              <input className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" type="text" name="name" value={formData.name} onChange={handleChange} required />
            </label>
            <label className="grid gap-2 text-sm text-[#1c1714]">
              Courriel
              <input className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" type="email" name="email" value={formData.email} onChange={handleChange} required />
            </label>
            <label className="grid gap-2 text-sm text-[#1c1714]">
              Téléphone
              <input className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
            </label>
          </div>

          <label className="grid gap-2 text-sm text-[#1c1714]">
            Occasion
            <input className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" type="text" name="occasion" value={formData.occasion} onChange={handleChange} placeholder="Anniversaire, souper d'affaires, etc." />
          </label>

          <label className="grid gap-2 text-sm text-[#1c1714]">
            Notes alimentaires ou demandes spéciales
            <textarea className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" name="notes" value={formData.notes} onChange={handleChange} rows="5" placeholder="Allergies, préférence de table, menu végétarien..." />
          </label>

          <button className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1c1714] px-5 text-sm text-[#fff8f1] transition-transform duration-200 hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Envoi en cours...' : 'Confirmer la demande'}
          </button>
          {message ? <p className={`rounded-2xl bg-white/55 px-4 py-3 ${status === 'error' ? 'border border-red-400/30' : 'border border-emerald-600/20'}`}>{message}</p> : null}
        </form>

        <aside className="grid gap-4 rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
          <p className="font-sans text-[0.76rem] uppercase tracking-[0.16em] text-[#b08a57]">Politique</p>
          <p className="leading-7 text-[#5e544d]">Les tables sont gardées 15 minutes après l’heure réservée.</p>
          <p className="leading-7 text-[#5e544d]">Les groupes de 6 et plus peuvent recevoir une confirmation manuelle.</p>
          <p className="leading-7 text-[#5e544d]">Les menus dégustation de groupe sont préparés sur demande.</p>
        </aside>
      </section>
    </div>
  );
}
