import { useCart } from '../../hooks/useCart';

export const CheckoutSummary = () => {
  const { items, deliveryType, setDeliveryType } = useCart();
  const subtotal = items.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <section className="rounded-3xl border border-brand-black/10 bg-white p-6">
      <h2 className="text-2xl font-semibold text-brand-black">Checkout</h2>
      <div className="mt-6 grid gap-4">
        <label className="text-sm font-medium text-brand-black">Delivery Type</label>
        <div className="flex gap-3">
          {['pickup', 'delivery', 'dine-in'].map((type) => (
            <button
              key={type}
              onClick={() => setDeliveryType(type)}
              className={`rounded-full border px-4 py-2 text-sm capitalize ${
                deliveryType === type
                  ? 'border-brand-red bg-brand-red text-white'
                  : 'border-brand-black/20 text-brand-black'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="rounded-2xl bg-brand-black/5 p-4">
          <div className="flex items-center justify-between text-sm">
            <span>Subtotal</span>
            <span>Rs. {subtotal.toLocaleString()}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span>Delivery</span>
            <span>{deliveryType === 'delivery' ? 'Rs. 250' : '—'}</span>
          </div>
          <div className="mt-3 border-t border-brand-black/10 pt-3 text-base font-semibold">
            <div className="flex items-center justify-between">
              <span>Total</span>
              <span>Rs. {(subtotal + (deliveryType === 'delivery' ? 250 : 0)).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
