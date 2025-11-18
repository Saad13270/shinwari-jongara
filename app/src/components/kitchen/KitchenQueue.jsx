import { orderStatuses } from '../../constants/orderStatuses';
import { OrderCard } from './OrderCard';

const mockOrders = [
  { id: 'ORD-101', type: 'Delivery', status: 'Cooking' },
  { id: 'ORD-102', type: 'Dine-in', status: 'Received' },
  { id: 'ORD-103', type: 'Pickup', status: 'Ready' },
];

export const KitchenQueue = () => (
  <section className="rounded-3xl border border-brand-black/10 bg-white p-6">
    <h2 className="text-2xl font-semibold text-brand-black">Kitchen Display</h2>
    <div className="mt-4 grid gap-4 md:grid-cols-3">
      {orderStatuses.slice(0, -1).map((stage) => (
        <div key={stage} className="rounded-2xl bg-brand-black/5 p-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-black/60">{stage}</p>
          <div className="mt-3 space-y-3">
            {mockOrders
              .filter((order) => order.status === stage)
              .map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);
