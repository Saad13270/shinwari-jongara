export const ReservationManager = () => (
  <section className="rounded-3xl border border-brand-black/10 bg-white p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-red">Reservations</p>
        <h3 className="text-2xl font-semibold text-brand-black">Upcoming Tables</h3>
      </div>
      <button className="rounded-full border border-brand-black px-4 py-2 text-sm font-semibold">Export</button>
    </div>
    <div className="mt-4 grid gap-3">
      {[1, 2, 3].map((slot) => (
        <div key={slot} className="rounded-2xl border border-brand-black/10 bg-brand-black/5 px-4 py-3 text-sm">
          Table for {slot + 3} • 8:00 PM • Status: Pending
        </div>
      ))}
    </div>
  </section>
);
