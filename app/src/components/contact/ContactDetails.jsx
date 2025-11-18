import { mapEmbedUrl, mapUrl } from '../../constants/socialLinks';
import { SocialLinks } from '../common/SocialLinks';

export const ContactDetails = () => (
  <section className="rounded-3xl border border-brand-black/10 bg-white p-6">
    <h2 className="text-2xl font-semibold text-brand-black">Visit the Dera</h2>
    <div className="mt-4 space-y-3 text-sm text-brand-black/80">
      <p>Saddar, Near Garrison Park, Peshawar</p>
      <p>Phone: 091-1234567</p>
      <p>WhatsApp: +92 300 1234567</p>
      <p>Open: 12:00 PM – 2:00 AM daily</p>
    </div>
    <div className="mt-6 space-y-4">
      <iframe
        title="Shinwari Jongara location"
        src={mapEmbedUrl}
        loading="lazy"
        allowFullScreen
        className="h-64 w-full rounded-2xl border border-brand-black/10"
      />
      <a
        href={mapUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center rounded-full border border-brand-red px-5 py-2 text-xs font-semibold uppercase tracking-widest text-brand-red transition hover:bg-brand-red hover:text-white"
      >
        Open in Google Maps
      </a>
    </div>
    <div className="mt-8 space-y-3 rounded-3xl bg-brand-black/5 p-5">
      <div>
        <p className="text-xs uppercase tracking-[0.5em] text-brand-black/60">Follow us</p>
        <p className="text-sm text-brand-black/70">Real-time kitchen stories across every platform.</p>
      </div>
      <SocialLinks />
    </div>
  </section>
);
