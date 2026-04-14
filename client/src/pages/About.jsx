import SectionHeading from '../components/SectionHeading';
import { values } from '../data';

export default function About() {
  return (
    <div className="grid gap-6">
      <section className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
        <SectionHeading
          eyebrow="À propos"
          title="Maison Aveline est née d’un désir d’intimité et de précision."
          description="Le récit de marque repose sur la rencontre entre produits québécois, influences françaises et expérience du soir soigneusement orchestrée."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
          <p className="mb-3 font-sans text-[0.76rem] uppercase tracking-[0.16em] text-[#b08a57]">Philosophie</p>
          <p className="mb-4 leading-7 text-[#5e544d]">
            Chaque assiette met de l’avant des ingrédients locaux, des cuissons justes et une présentation qui laisse respirer le produit. Le restaurant valorise une approche calme, élégante et saisonnière.
          </p>
          <p className="leading-7 text-[#5e544d]">
            L’objectif est de créer une adresse de destination pour les soupers d’exception, les célébrations et les rencontres professionnelles à forte valeur symbolique.
          </p>
        </article>
        <article className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
          <p className="mb-3 font-sans text-[0.76rem] uppercase tracking-[0.16em] text-[#b08a57]">Approvisionnement</p>
          <p className="mb-4 leading-7 text-[#5e544d]">
            Les producteurs partenaires sont choisis pour leur constance, leur transparence et leur capacité à soutenir une carte vivante au fil des mois.
          </p>
          <p className="leading-7 text-[#5e544d]">
            Le site peut mettre en avant ces collaborations pour renforcer la crédibilité, le ton premium et l’ancrage local du projet.
          </p>
        </article>
      </section>

      <section className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
        <SectionHeading
          eyebrow="Valeurs"
          title="Une marque construite autour de la retenue, du détail et du service."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {values.map((value) => (
            <article key={value} className="rounded-[1.375rem] border border-black/8 bg-white/55 p-5">
              <p className="font-serif text-3xl leading-tight text-[#1c1714]">{value}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
