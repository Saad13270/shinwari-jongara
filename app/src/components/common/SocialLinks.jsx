import { socialLinks } from '../../constants/socialLinks';

const platformThemes = {
  Instagram: 'bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-lg border-transparent',
  Facebook: 'bg-[#1877F2] text-white shadow-lg border-transparent',
  YouTube: 'bg-[#FF0000] text-white shadow-lg border-transparent',
  TikTok: 'bg-[#010101] text-white shadow-lg border border-white/10',
};

const toneFallback = {
  dark: 'border border-brand-black/15 text-brand-black/80 hover:bg-brand-black/5',
  light: 'border border-white/30 text-white/80 hover:bg-white/10',
};

export const SocialLinks = ({ tone = 'dark' }) => (
  <div className="flex flex-wrap gap-3">
    {socialLinks.map((link) => {
      const theme = platformThemes[link.platform] ?? toneFallback[tone];
      return (
        <a
          key={link.platform}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${link.platform} handle ${link.handle}`}
          className={`inline-flex items-center rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-[0.3em] transition ${theme}`}
        >
          {link.platform}
        </a>
      );
    })}
  </div>
);
