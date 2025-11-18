import { SocialLinks } from '../common/SocialLinks';

export const Footer = () => (
  <footer className="border-t border-brand-black/10 bg-brand-black text-white">
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-lg font-semibold">Shinwari Jongara</p>
        <p className="text-sm text-white/70">Saddar, Peshawar • Authentic Shinwari since 1998</p>
      </div>
      <div className="space-y-3 text-right">
        <p className="text-xs uppercase tracking-[0.5em] text-white/60">Social</p>
        <SocialLinks tone="light" />
      </div>
    </div>
  </footer>
);
