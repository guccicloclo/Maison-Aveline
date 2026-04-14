import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { featuredDishes, values } from '../data';

export default function Home() {
  return (
    <div className="grid gap-6">
      <section className="grid min-h-[72vh] gap-7 rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)] lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-center gap-4">
          <p className="font-sans text-[0.76rem] uppercase tracking-[0.16em] text-[#b08a57]">Restaurant gastronomique · Montréal</p>
          <h1 className="max-w-[8ch] font-serif text-[clamp(3.6rem,8vw,7rem)] leading-[0.94] text-[#1c1714]">
            Cuisine de saison. Élégance montréalaise.
          </h1>
          <p className="max-w-2xl leading-7 text-[#5e544d]">
            Maison Aveline imagine une table intime où les produits du Québec rencontrent la précision de la cuisine française contemporaine.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link to="/reservations" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1c1714] px-5 text-sm text-[#fff8f1] transition-transform duration-200 hover:-translate-y-px">
              Réserver une table
            </Link>
            <Link to="/menu" className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/10 bg-white/45 px-5 text-sm text-[#1c1714] transition-transform duration-200 hover:-translate-y-px">
              Voir le menu
            </Link>
          </div>
          <dl className="mt-2 grid gap-3 md:grid-cols-3">
            <div className="rounded-[1.25rem] border border-black/8 bg-white/55 p-4">
              <dt className="text-[0.78rem] uppercase tracking-[0.12em] text-[#b08a57]">Service</dt>
              <dd className="mt-1 font-serif text-xl text-[#1c1714]">du mardi au samedi</dd>
            </div>
            <div className="rounded-[1.25rem] border border-black/8 bg-white/55 p-4">
              <dt className="text-[0.78rem] uppercase tracking-[0.12em] text-[#b08a57]">Ambiance</dt>
              <dd className="mt-1 font-serif text-xl text-[#1c1714]">intime et éditoriale</dd>
            </div>
            <div className="rounded-[1.25rem] border border-black/8 bg-white/55 p-4">
              <dt className="text-[0.78rem] uppercase tracking-[0.12em] text-[#b08a57]">Capacité</dt>
              <dd className="mt-1 font-serif text-xl text-[#1c1714]">28 couverts</dd>
            </div>
          </dl>
        </div>

        <div className="grid gap-4">
          <div
            className="min-h-[260px] overflow-hidden rounded-[1.625rem] border border-black/10 bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(150deg, rgba(34, 24, 20, 0.18), rgba(34, 24, 20, 0.08)), url('https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80')"
            }}
          />
          <div className="flex min-h-[260px] flex-col justify-end gap-2 overflow-hidden rounded-[1.625rem] border border-black/10 bg-[linear-gradient(160deg,rgba(28,23,20,0.92),rgba(93,56,47,0.7))] p-6 text-[#fff8f1]">
            <p className="font-sans text-[0.76rem] uppercase tracking-[0.16em] text-[#b08a57]">Plat signature</p>
            <h3 className="font-serif text-[2rem] leading-none">Turbot rôti, fenouil confit et beurre blanc au verjus</h3>
            <p className="leading-7 text-[#fff8f1]/82">Un dressage sobre, précis et lumineux, pensé pour refléter le calme du service du soir.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
          <SectionHeading
            eyebrow="Le concept"
            title="Un lieu discret, raffiné et profondément saisonnier."
            description="Le projet met de l’avant une identité haut de gamme, un menu évolutif et une expérience qui privilégie le détail plutôt que l’abondance."
          />
        </article>
        <article className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
          <SectionHeading
            eyebrow="Private dining"
            title="Des événements privés pensés comme des expériences sur mesure."
            description="Soupers corporatifs, anniversaires, dégustations et célébrations intimistes trouvent ici un cadre élégant et cohérent."
          />
        </article>
      </section>

      <section className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
        <SectionHeading
          eyebrow="Quelques plats signature"
          title="Des assiettes sobres, lisibles et très visuelles."
          description="Une sélection courte suffit à montrer la variété du menu tout en gardant une vraie cohérence éditoriale."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {featuredDishes.map((dish) => (
            <article key={dish.name} className="rounded-[1.375rem] border border-black/8 bg-white/55 p-5">
              <p className="mb-3 inline-flex text-[#b08a57] font-semibold">${dish.price}</p>
              <h3 className="mb-2 font-serif text-[1.8rem] leading-none text-[#1c1714]">{dish.name}</h3>
              <p className="leading-7 text-[#5e544d]">{dish.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)] lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <SectionHeading
            eyebrow="L’expérience"
            title="Une ambiance calme, une lumière chaude, un service précis."
            description="Maison Aveline s’adresse aux couples, aux professionnels et aux invités qui cherchent une adresse mémorable plutôt qu’un simple repas."
          />
          <div className="mt-5 grid gap-3">
            {values.map((value) => (
              <div className="grid grid-cols-[16px_1fr] items-start gap-3" key={value}>
                <span className="mt-1.5 h-4 w-4 rounded-full bg-gradient-to-br from-[#b08a57] to-[#8a4f42]" />
                <p className="leading-7 text-[#5e544d]">{value}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="rounded-[1.375rem] border border-black/8 bg-white/55 p-5 lg:sticky lg:top-28">
          <p className="mb-2 font-serif text-sm uppercase tracking-[0.16em] text-[#b08a57]">Horaires</p>
          <p className="mb-4 leading-7 text-[#5e544d]">Du mardi au samedi · 17 h 30 à 23 h</p>
          <p className="mb-2 font-serif text-sm uppercase tracking-[0.16em] text-[#b08a57]">Adresse</p>
          <p className="mb-4 leading-7 text-[#5e544d]">4 rue Saint-Paul Ouest, Montréal, QC</p>
          <p className="mb-2 font-serif text-sm uppercase tracking-[0.16em] text-[#b08a57]">Cuisine</p>
          <p className="leading-7 text-[#5e544d]">Menu dégustation, à la carte, accords mets-vins et cocktails de saison.</p>
        </aside>
      </section>
    </div>
  );
}
