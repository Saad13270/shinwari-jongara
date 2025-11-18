export const OrderCard = ({ order }) => (
  <div className="rounded-2xl border border-brand-black/10 bg-white px-4 py-3 text-sm">
    <p className="font-semibold text-brand-black">{order.id}</p>
    <p className="text-brand-black/60">{order.type}</p>
    <button className="mt-3 w-full rounded-full border border-brand-red px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-red">
      Mark Next Stage
    </button>
  </div>
);
