import { orderStatuses } from '../../constants/orderStatuses';

export const OrderTracker = ({ currentStatus = 'Received' }) => (
  <section className="rounded-3xl border border-brand-black/10 bg-white p-6">
    <h2 className="text-2xl font-semibold text-brand-black">Order Tracking</h2>
    <ol className="mt-6 space-y-4">
      {orderStatuses.map((status) => (
        <li key={status} className="flex items-center gap-3">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold ${
              orderStatuses.indexOf(status) <= orderStatuses.indexOf(currentStatus)
                ? 'border-brand-red bg-brand-red text-white'
                : 'border-brand-black/10 text-brand-black/50'
            }`}
          >
            {orderStatuses.indexOf(status) + 1}
          </span>
          <div>
            <p className="text-base font-semibold text-brand-black">{status}</p>
            <p className="text-sm text-brand-black/60">Status detail placeholder</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);
