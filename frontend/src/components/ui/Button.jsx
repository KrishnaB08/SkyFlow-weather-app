import React from 'react';
import { cn } from '../../utils/cn.js';

const Button = ({
  children,
  variant = 'primary',
  className,
  disabled,
  type = 'button',
  ...props
}) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-white/50 dark:hover:bg-slate-800/50 transition-all',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
