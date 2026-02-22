'use client';

import React from 'react';
import {Link} from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { Skill } from '@/lib/types';
import { Card, CategoryBadge, Badge } from '@/components/ui';

interface SkillCardProps {
  skill: Skill;
  locale: string;
}

export function SkillCard({ skill, locale }: SkillCardProps) {
  const t = useTranslations('common');

  return (
    <Link href={`/skills/${skill.id}`}>
      <Card hover className="h-full flex flex-col">
        <div className="p-5 flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-3 mb-3">
            <CategoryBadge category={skill.category} locale={locale} />
            {skill.installed && (
              <Badge variant="default" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-security)' }}>
                {t('installed')}
              </Badge>
            )}
          </div>

          <h3 className="text-lg font-semibold mb-2 line-clamp-1" style={{ color: 'var(--text-primary)' }}>
            {skill.name}
          </h3>

          <p className="text-sm mb-4 line-clamp-2 flex-1" style={{ color: 'var(--text-secondary)' }}>
            {skill.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {skill.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="tag">
                {tag}
              </Badge>
            ))}
            {skill.tags.length > 3 && (
              <Badge variant="tag">+{skill.tags.length - 3}</Badge>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {skill.rating.toFixed(1)}
                </span>
              </div>
              <div className="flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span className="text-sm">{skill.downloads.toLocaleString()}</span>
              </div>
            </div>

            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
              v{skill.version}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
