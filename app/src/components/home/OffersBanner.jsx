export const OffersBanner = () => (
  <section className="mt-12 rounded-3xl bg-brand-black px-8 py-10 text-white">
    <p className="text-sm uppercase tracking-[0.4em] text-white/60">Limited Offer</p>
    <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <h3 className="text-3xl font-semibold">20% off Noon to 4PM on Dine-in Karahi Orders</h3>
      <button className="rounded-full bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white transition hover:bg-white/20">
        Unlock Deal
      </button>
    </div>
  </section>
);
