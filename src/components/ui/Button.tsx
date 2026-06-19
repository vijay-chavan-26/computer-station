import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  icon?: ReactNode;
  onClick?: () => void;
  className?: string;
}

const variants = {
  primary: 'bg-brand-500 text-white shadow-card hover:bg-brand-600',
  secondary: 'bg-emerald-500 text-white shadow-card hover:bg-emerald-600',
  ghost: 'border border-cloud-400 bg-white text-ink-700 hover:border-brand-300 hover:text-brand-600',
};

export default function Button({ children, to, href, variant = 'primary', icon, onClick, className = '' }: ButtonProps) {
  const classes = `inline-flex items-center gap-2 rounded-lg px-5 py-3 font-display text-sm font-semibold tracking-wide transition-colors duration-200 ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
        {icon}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={classes}>
        {children}
        {icon}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={classes}>
      {children}
      {icon}
    </button>
  );
}
