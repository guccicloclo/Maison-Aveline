import SectionHeading from '../components/SectionHeading';
import { aLaCarte, cocktailsAndWines, desserts, tastingMenu } from '../data';

function MenuGroup({ title, items, detailed = false }) {
  return (
    <section className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
      <SectionHeading eyebrow="Menu" title={title} />
      <div className="grid gap-4">
        {items.map((item) => (
          <article className="flex items-start justify-between gap-5 border-t border-black/8 pt-4 first:border-t-0 first:pt-0" key={item.name || item}>
            <div>
              <h3 className="mb-1 font-serif text-[1.8rem] leading-none text-[#1c1714]">{item.name || item}</h3>
              {item.description ? <p className="m-0 leading-7 text-[#5e544d]">{item.description}</p> : null}
              {item.note ? <p className="m-0 leading-7 text-[#5e544d]">{item.note}</p> : null}
            </div>
            <span className="inline-flex whitespace-nowrap text-[#b08a57] font-semibold">
              {detailed ? item.price : typeof item === 'string' ? '' : item.price}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Menu() {
  return (
    <div className="grid gap-6">
      <section className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
        <SectionHeading
          eyebrow="Menu"
          title="Un menu éditorial, structuré et facile à consulter sur mobile."
          description="Le contenu est organisé en sections nettes pour rendre la lecture rapide, tout en gardant une présentation haut de gamme."
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <MenuGroup title="Menu dégustation" items={tastingMenu} />
        <MenuGroup title="À la carte" items={aLaCarte} detailed />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <MenuGroup title="Cocktails & vins" items={cocktailsAndWines} detailed />
        <MenuGroup title="Desserts" items={desserts} detailed />
      </div>

      <section className="rounded-[1.75rem] border border-black/10 bg-[rgba(255,250,245,0.82)] p-[clamp(22px,3vw,34px)] shadow-[0_20px_60px_rgba(34,24,20,0.12)]">
        <h3 className="mb-3 font-serif text-3xl text-[#1c1714]">Notes de saison</h3>
        <p className="max-w-3xl leading-7 text-[#5e544d]">
          Les compositions changent selon l’arrivage et la récolte. Pour les réservations de groupe, un menu personnalisé peut être proposé.
        </p>
      </section>
    </div>
  );
}
