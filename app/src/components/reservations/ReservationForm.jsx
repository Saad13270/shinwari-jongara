export const ReservationForm = () => (
  <section className="rounded-3xl border border-brand-black/10 bg-white p-6">
    <h2 className="text-2xl font-semibold text-brand-black">Reserve a Table</h2>
    <form className="mt-6 grid gap-4 md:grid-cols-2">
      <label className="flex flex-col text-sm font-medium text-brand-black">
        Name
        <input className="mt-2 rounded-2xl border border-brand-black/20 px-4 py-3" placeholder="Full name" />
      </label>
      <label className="flex flex-col text-sm font-medium text-brand-black">
        Phone
        <input className="mt-2 rounded-2xl border border-brand-black/20 px-4 py-3" placeholder="WhatsApp number" />
      </label>
      <label className="flex flex-col text-sm font-medium text-brand-black">
        Date & Time
        <input type="datetime-local" className="mt-2 rounded-2xl border border-brand-black/20 px-4 py-3" />
      </label>
      <label className="flex flex-col text-sm font-medium text-brand-black">
        Guests
        <input type="number" min="1" max="20" className="mt-2 rounded-2xl border border-brand-black/20 px-4 py-3" />
      </label>
      <label className="md:col-span-2 flex flex-col text-sm font-medium text-brand-black">
        Notes
        <textarea rows="3" className="mt-2 rounded-2xl border border-brand-black/20 px-4 py-3" placeholder="Live BBQ setup, private area, etc." />
      </label>
      <button className="md:col-span-2 rounded-full bg-brand-red px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white">
        Submit Reservation
      </button>
    </form>
  </section>
);
