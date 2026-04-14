export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto mb-6 grid max-w-3xl gap-3 text-center' : 'mb-6 grid max-w-3xl gap-3'}>
      {eyebrow ? <p className="font-sans text-[0.76rem] uppercase tracking-[0.16em] text-[#b08a57]">{eyebrow}</p> : null}
      <h2 className="font-serif text-[clamp(2.1rem,4vw,3.8rem)] leading-[0.98] text-[#1c1714]">{title}</h2>
      {description ? <p className="leading-7 text-[#5e544d]">{description}</p> : null}
    </div>
  );
}
