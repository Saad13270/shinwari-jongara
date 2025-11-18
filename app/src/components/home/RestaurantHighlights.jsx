const restaurantInfo = {
  name: 'Shinwari Jongara Restaurant',
  tagline: 'Taste of True Shinwari Tradition',
  location: 'Saddar, Peshawar, Khyber Pakhtunkhwa, Pakistan',
  cuisine: 'Traditional Pakistani Desi Cuisine — Lamb, Chicken, BBQ, Shinwari Karahi, Platter, Dum Pukht, Mutton Karahi',
  phone: '+92 (XXX) XXX XXXX',
  googleRating: 4.2,
  status: 'Open',
  openingHours: '12:00 PM – 1:00 AM',
};

const stats = [
  { label: 'Status', value: restaurantInfo.status },
  { label: 'Google Rating', value: `${restaurantInfo.googleRating} / 5` },
  { label: 'Opens', value: restaurantInfo.openingHours },
];

export const RestaurantHighlights = () => (
  <section className="rounded-3xl border border-brand-black/10 bg-white p-8">
    <div className="space-y-2">
      <p className="text-xs uppercase tracking-[0.5em] text-brand-black/60">About</p>
      <h3 className="text-3xl font-semibold text-brand-black">{restaurantInfo.name}</h3>
      <p className="text-base text-brand-red">{restaurantInfo.tagline}</p>
      <p className="text-sm text-brand-black/70">{restaurantInfo.cuisine}</p>
      <p className="text-sm text-brand-black/70">{restaurantInfo.location}</p>
      <p className="text-sm text-brand-black/70">Phone: {restaurantInfo.phone}</p>
    </div>
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-2xl bg-brand-black/5 px-4 py-3 text-sm">
          <p className="text-xs uppercase tracking-[0.4em] text-brand-black/50">{stat.label}</p>
          <p className="mt-2 text-lg font-semibold text-brand-black">{stat.value}</p>
        </div>
      ))}
    </div>
  </section>
);
