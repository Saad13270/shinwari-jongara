const filters = ['All', 'Photos', 'Videos', 'Kitchen'];

export const MediaFilter = ({ active = 'All', onChange }) => (
  <div className="flex flex-wrap gap-3">
    {filters.map((filter) => (
      <button
        key={filter}
        onClick={() => onChange?.(filter)}
        className={`rounded-full border px-4 py-2 text-sm font-semibold ${
          active === filter ? 'border-brand-red bg-brand-red text-white' : 'border-brand-black/20 text-brand-black'
        }`}
      >
        {filter}
      </button>
    ))}
  </div>
);
