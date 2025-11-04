import React, { memo } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = memo(({ variant = 'primary', children, className = '', disabled, ...props }) => {
  const baseClasses = 'relative overflow-hidden px-6 py-3 font-semibold rounded-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black';

  const variantClasses = {
    primary: 'bg-gold text-black hover:bg-yellow-300 focus:ring-gold',
    secondary: 'border border-white/50 text-white hover:bg-white hover:text-black focus:ring-white',
  };

  const disabledClasses = disabled ? 'opacity-70 cursor-not-allowed' : '';

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${disabledClasses} ${className}`} disabled={disabled} {...props}>
      {children}
    </button>
  );
});