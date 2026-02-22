'use client';

import React, { useMemo } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { MarketCategory, CATEGORY_INFO } from '@/lib/types';
import { mockSkills } from '@/lib/mock-data';

interface SidebarProps {
  selectedCategory: MarketCategory | null;
  onCategoryChange: (category: MarketCategory | null) => void;
  selectedTag?: string | null;
  onTagChange?: (tag: string | null) => void;
}

const categories: MarketCategory[] = [
  'threat-intel',
  'vuln-scanner',
  'compliance',
  'phishing-sim',
  'incident-response',
  'forensic',
  'supply-chain',
  'pentest',
];

export function Sidebar({ selectedCategory, onCategoryChange, selectedTag, onTagChange }: SidebarProps) {
  const t = useTranslations('skills.category');
  const locale = useLocale();

  const popularTags = useMemo(() => {
    const tagCount: Record<string, number> = {};
    mockSkills.forEach(skill => {
      skill.tags.forEach(tag => {
        tagCount[tag] = (tagCount[tag] || 0) + 1;
      });
    });
    return Object.entries(tagCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([tag]) => tag);
  }, []);

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="rounded-xl p-4 sticky top-24" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
        <h3 className="text-sm font-semibold mb-4 px-2" style={{ color: 'var(--text-primary)' }}>
          {t('filter')}
        </h3>
        
        <div className="space-y-1">
          <button
            onClick={() => {
              onCategoryChange(null);
              onTagChange?.(null);
            }}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all"
            style={{
              background: selectedCategory === null && !selectedTag ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
              color: selectedCategory === null && !selectedTag ? 'var(--accent-security)' : 'var(--text-secondary)',
              fontWeight: selectedCategory === null && !selectedTag ? 500 : 400
            }}
          >
            <span>{t('all')}</span>
          </button>

          {categories.map((category) => {
            const info = CATEGORY_INFO[category];
            const isSelected = selectedCategory === category;
            const categoryName = locale === 'en' ? info.name : info.nameZh;
            
            return (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all"
                style={{
                  background: isSelected ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                  color: isSelected ? 'var(--accent-security)' : 'var(--text-secondary)',
                  fontWeight: isSelected ? 500 : 400
                }}
              >
                <span className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${info.color.replace('text-', 'bg-')}`} />
                  {categoryName}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 pt-6" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          <h4 className="text-xs font-semibold uppercase tracking-wider mb-3 px-2" style={{ color: 'var(--text-muted)' }}>
            {t('tags')}
          </h4>
          <div className="flex flex-wrap gap-2">
            {popularTags.map((tag) => (
              <button
                key={tag}
                onClick={() => onTagChange?.(selectedTag === tag ? null : tag)}
                className="px-2.5 py-1 text-xs rounded-full transition-all"
                style={{ 
                  background: selectedTag === tag ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                  color: selectedTag === tag ? '#0a0a12' : 'var(--text-secondary)'
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
