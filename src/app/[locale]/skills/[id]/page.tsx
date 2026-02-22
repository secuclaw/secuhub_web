'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { useSkill } from '@/hooks';
import { Header, Footer } from '@/components/layout';
import { SkillDetail } from '@/components/skill';
import { mockSkills } from '@/lib/mock-data';

export default function SkillDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { skill, loading, error } = useSkill(id);
  const t = useTranslations('skillDetail');
  const locale = useLocale();

  const relatedSkills = skill
    ? mockSkills
        .filter(s => s.category === skill.category && s.id !== skill.id)
        .slice(0, 3)
    : [];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-primary)' }}>
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="max-w-6xl mx-auto">
            <div className="animate-pulse">
              <div className="h-4 w-32 rounded mb-6" style={{ background: 'var(--bg-tertiary)' }} />
              <div className="rounded-xl p-6 mb-8" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-subtle)' }}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <div className="h-4 w-20 rounded mb-3" style={{ background: 'var(--bg-tertiary)' }} />
                    <div className="h-8 w-96 rounded" style={{ background: 'var(--bg-tertiary)' }} />
                  </div>
                  <div className="h-10 w-32 rounded" style={{ background: 'var(--bg-tertiary)' }} />
                </div>
                <div className="h-4 w-full rounded mb-2" style={{ background: 'var(--bg-tertiary)' }} />
                <div className="h-4 w-3/4 rounded" style={{ background: 'var(--bg-tertiary)' }} />
              </div>
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ background: 'rgba(239, 68, 68, 0.15)' }}>
              <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
              {t('skillNotFound')}
            </h3>
            <p style={{ color: 'var(--text-muted)' }}>
              {error}
            </p>
          </div>
        ) : skill ? (
          <SkillDetail skill={skill} relatedSkills={relatedSkills} locale={locale} />
        ) : null}
      </main>

      <Footer />
    </div>
  );
}
