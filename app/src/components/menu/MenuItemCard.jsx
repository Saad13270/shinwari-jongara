export const MenuItemCard = ({ item }) => (
  <article className="flex flex-col gap-4 rounded-3xl border border-brand-black/10 bg-white p-6 shadow-sm">
    <div className="aspect-video rounded-2xl bg-brand-black/5" />
    <div>
      <h3 className="text-xl font-semibold text-brand-black">{item.name}</h3>
      <p className="mt-2 text-sm text-brand-black/70">{item.description}</p>
      <p className="mt-4 text-sm font-semibold text-brand-black">{item.price}</p>
    </div>
    <button className="rounded-full bg-brand-red px-4 py-2 text-sm font-semibold text-white">Add to Cart</button>
  </article>
);
