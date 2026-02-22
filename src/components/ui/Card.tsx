import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', hover = false, onClick }: CardProps) {
  return (
    <div 
      className={`rounded-xl shadow-sm transition-all duration-200 ${hover ? 'cursor-pointer hover:shadow-lg' : ''} ${className}`}
      style={{ 
        background: 'var(--bg-secondary)',
        border: hover ? '1px solid var(--border-subtle)' : '1px solid var(--border-subtle)'
      }}
      onMouseEnter={(e) => {
        if (hover) {
          e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.4)';
          e.currentTarget.style.boxShadow = '0 10px 40px rgba(139, 92, 246, 0.15)';
        }
      }}
      onMouseLeave={(e) => {
        if (hover) {
          e.currentTarget.style.borderColor = 'var(--border-subtle)';
          e.currentTarget.style.boxShadow = 'none';
        }
      }}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`px-5 py-4 ${className}`} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`px-5 py-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`px-5 py-4 ${className}`} style={{ borderTop: '1px solid var(--border-subtle)' }}>
      {children}
    </div>
  );
}
