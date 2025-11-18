const info = {
  name: 'Shinwari Jongara Restaurant',
  location: 'Saddar, Peshawar, Khyber Pakhtunkhwa, Pakistan',
  cuisine: 'Traditional Pakistani Desi Cuisine — Lamb, Chicken, BBQ, Shinwari Karahi, Platters, Dum Pukht, Mutton Karahi',
  tagline: 'Taste of True Shinwari Tradition',
  phone: '+92 (XXX) XXX XXXX',
  google_rating: 4.2,
  status: 'Open',
  opening_hours: '12:00 PM – 1:00 AM',
};

const highlights = [
  { label: 'Cuisine', value: info.cuisine },
  { label: 'Status', value: `${info.status} • ${info.opening_hours}` },
  { label: 'Google Rating', value: `${info.google_rating} / 5` },
];

export const RestaurantInfo = () => (
  <section className="rounded-3xl border border-brand-black/10 bg-white p-8 shadow-sm">
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-brand-black/60">{info.tagline}</p>
        <h3 className="mt-2 text-3xl font-semibold text-brand-black">{info.name}</h3>
        <p className="mt-2 text-sm text-brand-black/70">{info.location}</p>
      </div>
      <div className="rounded-2xl bg-brand-black/5 px-5 py-3 text-sm font-semibold text-brand-black">
        <p>Phone: {info.phone}</p>
      </div>
    </div>
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {highlights.map((item) => (
        <article key={item.label} className="rounded-2xl bg-brand-black/5 px-4 py-3 text-sm text-brand-black/80">
          <p className="text-xs uppercase tracking-[0.4em] text-brand-black/50">{item.label}</p>
          <p className="mt-2 text-base font-semibold text-brand-black">{item.value}</p>
        </article>
      ))}
    </div>
  </section>
);
