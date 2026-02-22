'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { useSkills } from '@/hooks';
import { Header, Footer, Sidebar } from '@/components/layout';
import { SkillCard } from '@/components/skill';
import { SearchInput, Button } from '@/components/ui';
import { SortOption } from '@/lib/types';

export default function SkillsPage() {
  const t = useTranslations('skills');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  
  const {
    skills,
    loading,
    category,
    setCategory,
    search,
    setSearch,
    sort,
    setSort,
    tag,
    setTag,
    clearFilters,
  } = useSkills();

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'downloads', label: t('sort.downloads') },
    { value: 'rating', label: t('sort.rating') },
    { value: 'newest', label: t('sort.newest') },
    { value: 'name', label: t('sort.name') },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <Sidebar 
            selectedCategory={category} 
            onCategoryChange={setCategory}
            selectedTag={tag}
            onTagChange={setTag}
          />
          
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                {t('marketplace')}
              </h1>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <SearchInput
                    placeholder={t('searchPlaceholder')}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="px-4 py-2.5 rounded-lg text-sm focus:outline-none"
                  style={{ 
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-primary)'
                  }}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {(category || search || tag) && (
              <div className="mb-4 flex items-center gap-2 flex-wrap">
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {t('filterResults')}
                </span>
                {category && (
                  <Button variant="outline" size="sm" onClick={() => setCategory(null)} className="text-xs">
                    {tCommon('category')} ×
                  </Button>
                )}
                {tag && (
                  <Button variant="outline" size="sm" onClick={() => setTag(null)} className="text-xs">
                    {tag} ×
                  </Button>
                )}
                {search && (
                  <Button variant="outline" size="sm" onClick={() => setSearch('')} className="text-xs">
                    {search} ×
                  </Button>
                )}
                <button onClick={clearFilters} className="text-xs hover:underline" style={{ color: 'var(--accent-primary)' }}>
                  {tCommon('clearAll')}
                </button>
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="rounded-xl border p-5 animate-pulse" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
                    <div className="h-4 w-20 rounded mb-4" style={{ background: 'var(--bg-tertiary)' }} />
                    <div className="h-6 w-full rounded mb-2" style={{ background: 'var(--bg-tertiary)' }} />
                    <div className="h-4 w-3/4 rounded mb-4" style={{ background: 'var(--bg-tertiary)' }} />
                    <div className="h-4 w-full rounded" style={{ background: 'var(--bg-tertiary)' }} />
                  </div>
                ))}
              </div>
            ) : skills.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: 'var(--bg-secondary)' }}>
                  <svg className="w-8 h-8" style={{ color: 'var(--text-muted)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--text-primary)' }}>{t('noSkills')}</h3>
                <p className="mb-4" style={{ color: 'var(--text-muted)' }}>{t('noSkillsDesc')}</p>
                <Button variant="outline" onClick={clearFilters}>{t('clearFilters')}</Button>
              </div>
            ) : (
              <>
                <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{tCommon('total', {count: skills.length})}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {skills.map((skill) => (
                    <SkillCard key={skill.id} skill={skill} locale={locale} />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
