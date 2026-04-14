import { Link, NavLink } from 'react-router-dom';
import { navigation } from '../data';

export default function Layout({ children }) {
  return (
    <div className="mx-auto min-h-screen w-[min(1180px,calc(100%-1.5rem))] py-6 text-[#1c1714] md:w-[min(1180px,calc(100%-2rem))] md:py-8">
      <header className="sticky top-4 z-20 mb-7 grid gap-5 rounded-[1.5rem] border border-black/10 bg-[#fff8f1]/85 p-4 shadow-[0_20px_60px_rgba(34,24,20,0.12)] backdrop-blur-xl md:grid-cols-[1fr_auto_auto] md:items-center md:p-5">
        <Link to="/" className="inline-flex items-center gap-3" aria-label="Maison Aveline">
          <span className="grid h-12 w-12 place-items-center rounded-full border border-black/10 bg-gradient-to-br from-[#2c211c] to-[#6d4339] font-serif text-lg tracking-[0.08em] text-[#fff8f1]">
            MA
          </span>
          <span>
            <strong className="block font-serif text-[1.2rem] tracking-[0.04em]">Maison Aveline</strong>
            <small className="block text-sm text-[#5e544d]">Montréal · cuisine de saison</small>
          </span>
        </Link>

        <nav className="flex flex-wrap gap-4 md:gap-5" aria-label="Navigation principale">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                [
                  'text-sm transition-colors duration-200',
                  isActive ? 'text-[#1c1714]' : 'text-[#5e544d] hover:text-[#1c1714]'
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/reservations"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#1c1714] px-5 text-sm text-[#fff8f1] transition-transform duration-200 hover:-translate-y-px"
        >
          Réserver
        </Link>
      </header>

      <main>{children}</main>

      <footer className="grid gap-5 px-2 pb-2 pt-6 text-[#5e544d] md:grid-cols-3">
        <div>
          <p className="mb-2 font-serif text-sm uppercase tracking-[0.16em] text-[#b08a57]">Maison Aveline</p>
          <p>4 rue Saint-Paul Ouest, Montréal · Ouvert du mardi au samedi dès 17 h 30</p>
        </div>
        <div>
          <p className="mb-2 font-serif text-sm uppercase tracking-[0.16em] text-[#b08a57]">Contact</p>
          <p>reservations@maisonaveline.ca · +1 (514) 555-0148</p>
        </div>
        <div>
          <p className="mb-2 font-serif text-sm uppercase tracking-[0.16em] text-[#b08a57]">Social</p>
          <p>@maisonaveline · Réservations, presse et événements privés</p>
        </div>
      </footer>
    </div>
  );
}
