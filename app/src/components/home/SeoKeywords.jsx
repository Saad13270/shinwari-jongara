const seoKeywords = [
  'Shinwari Restaurant Peshawar',
  'Best Shinwari Karahi',
  'Lamb Karahi in Peshawar',
  'Shinwari BBQ Saddar',
  'Desi Food Peshawar',
];

export const SeoKeywords = () => (
  <section className="rounded-3xl border border-dashed border-brand-red/40 bg-brand-red/5 p-6">
    <p className="text-xs uppercase tracking-[0.5em] text-brand-red">SEO Keywords</p>
    <div className="mt-4 flex flex-wrap gap-3">
      {seoKeywords.map((keyword) => (
        <span
          key={keyword}
          className="rounded-full border border-brand-red px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-brand-red"
        >
          {keyword}
        </span>
      ))}
    </div>
  </section>
);
