import { useCart } from '../../hooks/useCart';

export const CartDrawer = () => {
  const { items } = useCart();

  return (
    <section className="rounded-3xl border border-brand-black/10 bg-white p-6">
      <h2 className="text-2xl font-semibold text-brand-black">Cart</h2>
      {items.length === 0 ? (
        <p className="mt-6 text-sm text-brand-black/70">Your cart is empty. Add dishes from the menu.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item.id} className="flex items-center justify-between rounded-2xl bg-brand-black/5 px-4 py-3 text-sm">
              <span>{item.name}</span>
              <span className="font-semibold">Rs. {item.price}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
