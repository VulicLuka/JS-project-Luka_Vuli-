import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface CTAButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  variant?: 'primary' | 'secondary' | 'white';
  size?: 'default' | 'small';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export default function StandardCTAButton({
  children,
  href,
  onClick,
  icon: Icon,
  iconPosition = 'left',
  variant = 'primary',
  size = 'default',
  className = '',
  type = 'button',
  disabled = false
}: CTAButtonProps) {
  const baseClasses = "group relative inline-flex items-center justify-center gap-3 font-bold rounded-2xl transition-all duration-500 overflow-hidden";

  const sizeClasses = {
    default: "py-5 px-10 text-base",
    small: "py-4 px-8 text-base"
  };

  const variantClasses = {
    primary: "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-2xl shadow-teal-500/30 hover:shadow-teal-500/50 hover:scale-105",
    secondary: "bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold border border-white/20 hover:border-white/40 hover:scale-105 shadow-lg",
    white: "bg-white text-teal-700 shadow-xl hover:shadow-2xl hover:scale-105"
  };

  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed hover:scale-100 hover:shadow-2xl" : "";

  const overlayClasses = variant === 'primary'
    ? "absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
    : "";

  const combinedClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${disabledClasses} ${className}`;

  const content = (
    <>
      {variant === 'primary' && <span className={overlayClasses} />}
      <span className="relative flex items-center gap-3">
        {Icon && iconPosition === 'left' && <Icon size={20} />}
        {children}
        {Icon && iconPosition === 'right' && <Icon size={20} className="group-hover:translate-x-1 transition-transform" />}
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={combinedClasses} onClick={disabled ? (e) => e.preventDefault() : onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={combinedClasses} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
