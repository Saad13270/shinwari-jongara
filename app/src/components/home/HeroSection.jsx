import { Link } from 'react-router-dom';
import { ActionButton } from '../common/ActionButton';

const heroContent = {
  location: 'Saddar • Peshawar',
  title: 'Welcome to Shinwari Jongara',
  subtitle: 'Authentic Shinwari Taste — Freshly Cooked Lamb, Chicken & BBQ',
  cta: {
    label: 'View Menu',
    to: '/menu',
  },
  highlights: ['Live Shinwari Karahi', 'Reserve your Table', 'Track Orders'],
};

export const HeroSection = () => (
  <section className="hero-grid-bg overflow-hidden rounded-3xl border border-brand-black/10 bg-white p-10 shadow-sm">
    <p className="text-xs uppercase tracking-[0.4em] text-brand-black/60">{heroContent.location}</p>
    <h1 className="mt-6 text-5xl font-semibold leading-tight text-brand-black">{heroContent.title}</h1>
    <p className="mt-4 max-w-2xl text-lg text-brand-black/80">{heroContent.subtitle}</p>
    <div className="mt-8 flex flex-wrap gap-3">
      <ActionButton>
        <Link to={heroContent.cta.to}>{heroContent.cta.label}</Link>
      </ActionButton>
    </div>
    <div className="mt-10 grid grid-cols-1 gap-3 text-sm text-brand-black/70 md:grid-cols-3">
      {heroContent.highlights.map((item) => (
        <div key={item} className="rounded-2xl border border-brand-black/5 bg-brand-black/5 px-4 py-3">
          {item}
        </div>
      ))}
    </div>
  </section>
);
