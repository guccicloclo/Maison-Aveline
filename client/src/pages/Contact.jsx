import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { eventSpaces } from '../data';

const initialInquiry = {
  name: '',
  email: '',
  company: '',
  eventType: '',
  guests: '',
  details: ''
};

export default function Contact() {
  const [formData, setFormData] = useState(initialInquiry);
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
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Impossible d’envoyer la demande.');
      }

      setStatus('success');
      setMessage('Demande envoyée. Nous répondrons sous 24 à 48 heures.');
      setFormData(initialInquiry);
    } catch (error) {
      setStatus('error');
      setMessage(error.message);
    }
  }

  return (
    <div className="grid gap-6">
      <section className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
        <SectionHeading
          eyebrow="Contact"
          title="Coordonnées, événements privés et demandes sur mesure."
          description="Cette page combine les informations pratiques et un formulaire de soumission pour les groupes et les événements corporatifs."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="grid gap-4 rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
          <p className="font-sans text-[0.76rem] uppercase tracking-[0.16em] text-[#b08a57]">Informations</p>
          <p className="leading-7 text-[#5e544d]">4 rue Saint-Paul Ouest, Montréal, QC</p>
          <p className="leading-7 text-[#5e544d]">+1 (514) 555-0148</p>
          <p className="leading-7 text-[#5e544d]">reservations@maisonaveline.ca</p>
          <p className="leading-7 text-[#5e544d]">Ouvert du mardi au samedi, 17 h 30 à 23 h</p>
          <div className="grid gap-4">
            {eventSpaces.map((space) => (
              <article className="rounded-[1.375rem] border border-black/8 bg-white/55 p-5" key={space.title}>
                <h3 className="mb-2 font-serif text-3xl leading-none text-[#1c1714]">{space.title}</h3>
                <p className="mb-2 text-[#b08a57]">{space.capacity}</p>
                <p className="leading-7 text-[#5e544d]">{space.note}</p>
              </article>
            ))}
          </div>
        </article>

        <form className="grid gap-4 rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm text-[#1c1714]">
              Nom
              <input className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" type="text" name="name" value={formData.name} onChange={handleChange} required />
            </label>
            <label className="grid gap-2 text-sm text-[#1c1714]">
              Courriel
              <input className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" type="email" name="email" value={formData.email} onChange={handleChange} required />
            </label>
            <label className="grid gap-2 text-sm text-[#1c1714]">
              Entreprise
              <input className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" type="text" name="company" value={formData.company} onChange={handleChange} />
            </label>
            <label className="grid gap-2 text-sm text-[#1c1714]">
              Type d’événement
              <input className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" type="text" name="eventType" value={formData.eventType} onChange={handleChange} placeholder="Souper privé, lancement, anniversaire..." />
            </label>
            <label className="grid gap-2 text-sm text-[#1c1714]">
              Nombre d’invités
              <input className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" type="number" name="guests" value={formData.guests} onChange={handleChange} min="1" />
            </label>
          </div>

          <label className="grid gap-2 text-sm text-[#1c1714]">
            Détails
            <textarea className="w-full rounded-2xl border border-black/10 bg-white/80 px-4 py-3 outline-none transition focus:border-[#8a4f42]/55 focus:shadow-[0_0_0_4px_rgba(138,79,66,0.12)]" name="details" value={formData.details} onChange={handleChange} rows="6" placeholder="Date souhaitée, contraintes techniques, menu, budget approximatif..." />
          </label>

          <button className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1c1714] px-5 text-sm text-[#fff8f1] transition-transform duration-200 hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Envoi en cours...' : 'Envoyer la demande'}
          </button>
          {message ? <p className={`rounded-2xl bg-white/55 px-4 py-3 ${status === 'error' ? 'border border-red-400/30' : 'border border-emerald-600/20'}`}>{message}</p> : null}
        </form>
      </section>
    </div>
  );
}
