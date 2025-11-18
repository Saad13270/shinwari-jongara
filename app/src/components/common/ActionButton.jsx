import clsx from 'clsx';

const baseStyles = 'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

const variants = {
  primary: 'bg-brand-red text-white shadow-accent hover:-translate-y-0.5',
  secondary: 'bg-brand-black text-white hover:bg-opacity-90',
  ghost: 'border border-brand-red text-brand-red hover:bg-brand-red hover:text-white',
};

export const ActionButton = ({ variant = 'primary', className, children, ...props }) => (
  <button type="button" className={clsx(baseStyles, variants[variant], className)} {...props}>
    {children}
  </button>
);
