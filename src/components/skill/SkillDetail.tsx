'use client';

import React, { useState } from 'react';
import {Link} from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { Skill } from '@/lib/types';
import { CategoryBadge, Button, Badge, Card } from '@/components/ui';
import { SkillVisualizations } from './SkillVisualizations';

interface SkillDetailProps {
  skill: Skill;
  relatedSkills?: Skill[];
  locale: string;
}

export function SkillDetail({ skill, relatedSkills = [], locale }: SkillDetailProps) {
  const t = useTranslations('skillDetail');
  const tCommon = useTranslations('common');
  const [showCliModal, setShowCliModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  // Check if skill is already installed in localStorage
  const [isInstalled, setIsInstalled] = useState(false);
  const [loading, setLoading] = useState(false);
  // Track if command has been copied to clipboard
  const [commandCopied, setCommandCopied] = useState(false);

  // Check installation status on mount
  React.useEffect(() => {
    const stored = localStorage.getItem('installed_skills');
    if (stored) {
      try {
        const installedSkills = JSON.parse(stored);
        setIsInstalled(installedSkills.includes(skill.id));
      } catch {}
    }
  }, [skill.id]);

  const handleInstall = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Show CLI command modal
      setShowCliModal(true);
    }, 500);
  };

  const handleConfirmInstall = async () => {
    // Copy CLI command to clipboard
    try {
      await navigator.clipboard.writeText(cliCommand);
      // Mark command as copied (not installed, just copied)
      setCommandCopied(true);
      setShowCliModal(false);
      // Show success toast
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const cliCommand = `secuclaw skills install @secuhub/${skill.id}`;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <Link 
          href="/skills"
          className="inline-flex items-center gap-2 text-sm transition-colors"
          style={{ color: 'var(--text-muted)' }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {t('backToMarketplace')}
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <CategoryBadge category={skill.category} locale={locale} />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    v{skill.version}
                  </span>
                </div>
                <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                  {skill.name}
                </h1>
              </div>

              <Button
                variant={isInstalled || commandCopied ? 'outline' : 'primary'}
                onClick={handleInstall}
                disabled={loading}
                className="min-w-[120px]"
              >
                {loading ? (
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                ) : commandCopied ? (
                  <>
                    <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                    {locale === 'en' ? 'Copied' : '已复制'}
                  </>
                ) : isInstalled ? (
                  <>
                    <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {tCommon('installed')}
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    {tCommon('install')}
                  </>
                )}
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 mb-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" style={{ color: '#eab308' }}>
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{skill.rating.toFixed(1)}</span>
                </div>
                <span style={{ color: 'var(--text-secondary)' }}>{t('rating')}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: 'var(--text-muted)' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{skill.downloads.toLocaleString()}</span>
                <span style={{ color: 'var(--text-secondary)' }}>{t('downloads')}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: 'var(--text-muted)' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="font-medium" style={{ color: 'var(--text-primary)' }}>{skill.author}</span>
              </div>
            </div>

            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {skill.longDescription || skill.description}
            </p>

            <div className="mt-6">
              <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>{t('tags')}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <Badge key={tag} variant="tag">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('visualization')}
            </h2>
            <SkillVisualizations visualizations={skill.visualizations || []} locale={locale} />
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-5">
            <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('skillInfo')}
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt style={{ color: 'var(--text-secondary)' }}>{t('version')}</dt>
                <dd className="font-medium" style={{ color: 'var(--text-primary)' }}>v{skill.version}</dd>
              </div>
              <div className="flex justify-between">
                <dt style={{ color: 'var(--text-secondary)' }}>{t('author')}</dt>
                <dd className="font-medium" style={{ color: 'var(--text-primary)' }}>{skill.author}</dd>
              </div>
              {skill.createdAt && (
                <div className="flex justify-between">
                  <dt style={{ color: 'var(--text-secondary)' }}>{t('createdAt')}</dt>
                  <dd className="font-medium" style={{ color: 'var(--text-primary)' }}>{skill.createdAt}</dd>
                </div>
              )}
              {skill.updatedAt && (
                <div className="flex justify-between">
                  <dt style={{ color: 'var(--text-secondary)' }}>{t('updatedAt')}</dt>
                  <dd className="font-medium" style={{ color: 'var(--text-primary)' }}>{skill.updatedAt}</dd>
                </div>
              )}
            </dl>
          </Card>

          {relatedSkills.length > 0 && (
            <Card className="p-5">
              <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                {t('relatedSkills')}
              </h3>
              <div className="space-y-3">
                {relatedSkills.map((related) => (
                  <Link
                    key={related.id}
                    href={`/skills/${related.id}`}
                    className="block p-3 rounded-lg transition-colors"
                    style={{ background: 'var(--bg-tertiary)' }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        {related.name}
                      </span>
                      <CategoryBadge category={related.category} locale={locale} />
                    </div>
                  </Link>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* CLI Command Modal */}
      {showCliModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div 
            className="rounded-lg p-6 w-full max-w-lg"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-default)' }}
          >
            <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {locale === 'en' ? 'Install Skill' : '安装技能'}
            </h3>
            <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
              {locale === 'en' 
                ? 'Run the following command in your SecuClaw CLI to install this skill:'
                : '在 SecuClaw CLI 中运行以下命令来安装此技能：'}
            </p>
            <div className="mb-4 p-3 rounded" style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-default)' }}>
              <code className="text-sm font-mono" style={{ color: 'var(--accent-primary)' }}>
                {cliCommand}
              </code>
            </div>
            <p className="mb-4 text-sm" style={{ color: 'var(--text-muted)' }}>
              {locale === 'en'
                ? 'Click "Confirm" to copy the command to your clipboard.'
                : '点击"确认"将命令复制到剪贴板。'}
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowCliModal(false)}>
                {locale === 'en' ? 'Cancel' : '取消'}
              </Button>
              <Button onClick={handleConfirmInstall}>
                {locale === 'en' ? 'Confirm' : '确认'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in-up">
          <div 
            className="flex items-center gap-3 px-5 py-3 rounded-lg shadow-lg"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--accent-primary)' }}
          >
            <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: 'var(--accent-primary)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {locale === 'en' 
                ? 'Command copied to clipboard! Run it in your SecuClaw CLI.'
                : '命令已复制到剪贴板！请在 SecuClaw CLI 中运行。'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
