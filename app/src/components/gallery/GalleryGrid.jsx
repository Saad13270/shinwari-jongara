const placeholders = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  type: index % 2 === 0 ? 'photo' : 'video',
}));

export const GalleryGrid = () => (
  <section>
    <div className="grid gap-6 md:grid-cols-3">
      {placeholders.map((media) => (
        <div key={media.id} className="aspect-[4/5] rounded-3xl border border-brand-black/10 bg-brand-black/5">
          <span className="sr-only">{media.type}</span>
        </div>
      ))}
    </div>
  </section>
);
