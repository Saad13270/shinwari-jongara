export const StatCard = ({ label, value, helper }) => (
  <div className="rounded-3xl border border-brand-black/10 bg-white p-6 shadow-sm">
    <p className="text-sm uppercase tracking-widest text-brand-black/50">{label}</p>
    <p className="mt-3 text-3xl font-semibold text-brand-black">{value}</p>
    {helper && <p className="mt-1 text-sm text-brand-black/60">{helper}</p>}
  </div>
);
