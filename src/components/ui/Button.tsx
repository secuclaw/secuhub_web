import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className = '',
  ...props 
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';
  
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  const getVariantStyle = (): React.CSSProperties => {
    switch (variant) {
      case 'primary':
        return { 
          background: 'var(--accent-primary)', 
          color: '#0a0a12',
          boxShadow: '0 4px 14px rgba(139, 92, 246, 0.3)'
        };
      case 'secondary':
        return { 
          background: 'var(--bg-tertiary)', 
          color: 'var(--text-primary)'
        };
      case 'outline':
        return { 
          background: 'transparent', 
          color: 'var(--accent-primary)',
          border: '1px solid var(--accent-primary)'
        };
      case 'ghost':
        return { 
          background: 'transparent', 
          color: 'var(--text-secondary)'
        };
      case 'danger':
        return { 
          background: '#ef4444', 
          color: '#ffffff'
        };
      default:
        return {};
    }
  };

  return (
    <button 
      className={`${baseStyles} ${sizeStyles[size]} ${className}`}
      style={getVariantStyle()}
      onMouseEnter={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(139, 92, 246, 0.4)';
        } else if (variant === 'outline') {
          e.currentTarget.style.background = 'rgba(139, 92, 246, 0.15)';
        }
      }}
      onMouseLeave={(e) => {
        if (variant === 'primary') {
          e.currentTarget.style.boxShadow = '0 4px 14px rgba(139, 92, 246, 0.3)';
        } else if (variant === 'outline') {
          e.currentTarget.style.background = 'transparent';
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
}
