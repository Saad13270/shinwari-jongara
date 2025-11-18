const reviews = [
  {
    name: 'Bilal Ahmad',
    rating: 5,
    title: 'Best Taste in the Area',
    quote:
      'Shinwari Jongara Restaurant has the best taste in Saddar, Peshawar. The lamb karahi was tender and rich in authentic Shinwari flavor. The staff treated us with respect, and the family seating area was clean and comfortable. Highly recommended!',
  },
  {
    name: 'Muhammad Iqbal',
    rating: 5,
    title: 'Excellent Food Quality',
    quote:
      'The food quality is amazing here. Their BBQ and chicken karahi are full of flavor. Prices are reasonable, and the portion sizes are generous. A great place for family gatherings.',
  },
  {
    name: 'Sami Ullah',
    rating: 4,
    title: 'Loved the Environment',
    quote:
      'Really loved the environment and ambiance. The red-and-black theme looks premium. Service time was good, and the staff behaved very professionally.',
  },
  {
    name: 'Awais Khan',
    rating: 5,
    title: 'Authentic Shinwari Taste',
    quote:
      'The lamb karahi tastes exactly like the traditional Shinwari style. Juicy meat, fresh ingredients, and cooked in front of us. One of the best desi spots in Peshawar.',
  },
  {
    name: 'Saad Malik',
    rating: 4,
    title: 'Best for Families & Groups',
    quote:
      'This restaurant is perfect for families. Clean environment, quick service, and a great menu. The live BBQ grill area adds a nice touch.',
  },
];

const Stars = ({ value }) => (
  <div className="text-brand-red">
    {'★'.repeat(value)}
    <span className="text-brand-black/30">{'★'.repeat(5 - value)}</span>
  </div>
);

export const ReviewsSection = () => (
  <section className="rounded-3xl border border-brand-black/10 bg-white p-8">
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-brand-black/60">Google Reviews</p>
        <h2 className="mt-2 text-3xl font-semibold text-brand-black">Loved by Peshawar foodies</h2>
        <p className="text-sm text-brand-black/70">Real words from Shinwari Jongara guests.</p>
      </div>
      <div className="flex items-baseline gap-3 text-brand-black">
        <span className="text-4xl font-semibold">4.2</span>
        <span className="text-sm text-brand-black/60">/ 5 rating</span>
      </div>
    </div>
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      {reviews.map((review) => (
        <article key={review.name} className="flex flex-col gap-3 rounded-2xl border border-brand-black/5 bg-brand-black/5 p-5">
          <Stars value={review.rating} />
          <h3 className="text-lg font-semibold text-brand-black">{review.title}</h3>
          <p className="text-sm text-brand-black/70">{review.quote}</p>
          <p className="text-sm font-semibold text-brand-black">— {review.name}</p>
        </article>
      ))}
    </div>
  </section>
);
