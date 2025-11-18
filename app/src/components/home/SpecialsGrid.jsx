const specials = [
  {
    title: 'Smoked Lamb Karahi',
    description: 'Stone-cooked lamb finished with Shinwari ghee.',
    price: 'Rs. 3200',
  },
  {
    title: 'Majlis Shinwari Platter',
    description: 'Serves 6 guests with lamb ribs, chicken tikka, chapli kabab.',
    price: 'Rs. 9800',
  },
  {
    title: 'Live Shinwari BBQ',
    description: 'Char-grilled tikka and kababs on order.',
    price: 'Market rate',
  },
];

export const SpecialsGrid = () => (
  <section className="mt-16">
    <div className="grid gap-6 md:grid-cols-3">
      {specials.map((special) => (
        <article key={special.title} className="rounded-3xl border border-brand-black/10 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-brand-red">Chef Special</p>
          <h3 className="mt-4 text-2xl font-semibold text-brand-black">{special.title}</h3>
          <p className="mt-2 text-sm text-brand-black/70">{special.description}</p>
          <p className="mt-4 text-base font-semibold text-brand-black">{special.price}</p>
        </article>
      ))}
    </div>
  </section>
);
