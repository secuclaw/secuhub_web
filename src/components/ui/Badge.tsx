import React from 'react';
import { CategoryInfo, CATEGORY_INFO, MarketCategory } from '@/lib/types';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'category' | 'rating' | 'tag';
  category?: MarketCategory;
  className?: string;
  style?: React.CSSProperties;
}

export function Badge({ 
  children, 
  variant = 'default', 
  category, 
  className = '',
  style
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
  
  const getVariantStyle = (): React.CSSProperties => {
    switch (variant) {
      case 'category':
        return category ? {} : {};
      case 'rating':
        return { background: 'rgba(234, 179, 8, 0.15)', color: '#eab308' };
      case 'tag':
        return { background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' };
      default:
        return { background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' };
    }
  };

  const categoryStyle = category && variant === 'category' 
    ? (() => {
        const info = CATEGORY_INFO[category];
        const colorMap: Record<string, string> = {
          'text-red-400': '#f87171',
          'text-orange-400': '#fb923c',
          'text-green-400': '#4ade80',
          'text-purple-400': '#c084fc',
          'text-yellow-400': '#facc15',
          'text-blue-400': '#60a5fa',
        };
        const bgColorMap: Record<string, string> = {
          'bg-red-500/10': 'rgba(239, 68, 68, 0.1)',
          'bg-orange-500/10': 'rgba(249, 115, 22, 0.1)',
          'bg-green-500/10': 'rgba(34, 197, 94, 0.1)',
          'bg-purple-500/10': 'rgba(168, 85, 247, 0.1)',
          'bg-yellow-500/10': 'rgba(234, 179, 8, 0.1)',
          'bg-blue-500/10': 'rgba(59, 130, 246, 0.1)',
        };
        return { 
          background: bgColorMap[info.bgColor] || 'var(--bg-tertiary)',
          color: colorMap[info.color] || 'var(--text-secondary)'
        };
      })()
    : {};

  return (
    <span 
      className={`${baseStyles} ${className}`} 
      style={{ ...getVariantStyle(), ...categoryStyle, ...style }}
    >
      {children}
    </span>
  );
}

interface CategoryBadgeProps {
  category: MarketCategory;
  locale?: string;
}

export function CategoryBadge({ category, locale = 'zh' }: CategoryBadgeProps) {
  const info: CategoryInfo = CATEGORY_INFO[category];
  const displayName = locale === 'en' ? info.name : info.nameZh;
  
  // Convert Tailwind color class to actual color values
  const colorMap: Record<string, string> = {
    'text-red-400': '#f87171',
    'text-orange-400': '#fb923c',
    'text-green-400': '#4ade80',
    'text-purple-400': '#c084fc',
    'text-yellow-400': '#facc15',
    'text-blue-400': '#60a5fa',
  };
  
  const bgColorMap: Record<string, string> = {
    'bg-red-500/10': 'rgba(239, 68, 68, 0.1)',
    'bg-orange-500/10': 'rgba(249, 115, 22, 0.1)',
    'bg-green-500/10': 'rgba(34, 197, 94, 0.1)',
    'bg-purple-500/10': 'rgba(168, 85, 247, 0.1)',
    'bg-yellow-500/10': 'rgba(234, 179, 8, 0.1)',
    'bg-blue-500/10': 'rgba(59, 130, 246, 0.1)',
  };
  
  const textColor = colorMap[info.color] || '#a0a0b0';
  const backgroundColor = bgColorMap[info.bgColor] || 'var(--bg-tertiary)';
  
  return (
    <Badge 
      variant="category" 
      category={category} 
      style={{ background: backgroundColor, color: textColor }}
    >
      {displayName}
    </Badge>
  );
}
