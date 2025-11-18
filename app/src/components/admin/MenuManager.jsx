export const MenuManager = () => (
  <section className="rounded-3xl border border-brand-black/10 bg-white p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-red">Menu</p>
        <h3 className="text-2xl font-semibold text-brand-black">Manage Dishes</h3>
      </div>
      <button className="rounded-full bg-brand-red px-4 py-2 text-sm font-semibold text-white">Add Dish</button>
    </div>
    <div className="mt-4 rounded-2xl border border-dashed border-brand-black/20 p-6 text-sm text-brand-black/60">
      InstantDB menu items will render here.
    </div>
  </section>
);
