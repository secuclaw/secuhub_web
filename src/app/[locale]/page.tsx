import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/routing';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkillCard } from "@/components/skill/SkillCard";
import { mockSkills } from "@/lib/mock-data";
import type { Skill } from "@/lib/types";

export default async function HomePage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'home'});
  
  const featuredSkills: Skill[] = mockSkills.slice(0, 6);

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="text-center py-16">
          <h1 className="text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            {t('hero.title')} <span style={{ color: 'var(--accent-primary)' }}>{t('hero.titleAccent')}</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto mb-8" style={{ color: 'var(--text-secondary)' }}>
            {t('hero.subtitle')}
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/skills"
              className="px-6 py-3 rounded-lg font-medium transition-all"
              style={{ 
                background: 'var(--accent-primary)', 
                color: '#0a0a12',
                boxShadow: '0 4px 14px rgba(139, 92, 246, 0.4)'
              }}
            >
              {t('hero.browseSkills')}
            </Link>
            <a
              href="https://github.com/secuclaw/secuclaw"
              className="px-6 py-3 rounded-lg font-medium transition-all"
              style={{ 
                border: '1px solid var(--border-subtle)', 
                color: 'var(--text-secondary)'
              }}
            >
              {t('hero.github')}
            </a>
          </div>
        </section>

        <section className="py-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {t('featured.title')}
            </h2>
            <Link
              href="/skills"
              className="font-medium hover:underline"
              style={{ color: 'var(--accent-primary)' }}
            >
              {t('featured.viewAll')}
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} locale={locale} />
            ))}
          </div>
        </section>

        <section className="py-12 mt-8 rounded-xl p-8" style={{ background: 'var(--bg-secondary)' }}>
          <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: 'var(--text-primary)' }}>
            {t('features.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(139, 92, 246, 0.15)' }}>
                <svg className="w-6 h-6" style={{ color: 'var(--accent-primary)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{t('features.securityFirst.title')}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{t('features.securityFirst.desc')}</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(16, 185, 129, 0.15)' }}>
                <svg className="w-6 h-6" style={{ color: 'var(--accent-security)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{t('features.quickDeploy.title')}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{t('features.quickDeploy.desc')}</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(6, 182, 212, 0.15)' }}>
                <svg className="w-6 h-6" style={{ color: 'var(--accent-tech)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{t('features.community.title')}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{t('features.community.desc')}</p>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section className="py-16 mt-8" style={{ background: 'var(--bg-secondary)' }}>
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                {t('vision.title')}
              </h2>
              <p className="text-lg" style={{ color: 'var(--accent-primary)' }}>
                {t('vision.subtitle')}
              </p>
            </div>
            
            {/* SecuClaw Section */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
                {t('vision.secuclaw.title')}
              </h3>
              <div className="grid gap-4">
                <div className="p-5 rounded-xl" style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)' }}>
                  <h4 className="font-semibold mb-2" style={{ color: 'var(--accent-primary)' }}>{t('vision.secuclaw.coreBelief.title')}</h4>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('vision.secuclaw.coreBelief.content')}</p>
                </div>
                <div className="p-5 rounded-xl" style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)' }}>
                  <h4 className="font-semibold mb-2" style={{ color: 'var(--accent-primary)' }}>{t('vision.secuclaw.traditional.title')}</h4>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('vision.secuclaw.traditional.content')}</p>
                </div>
                <div className="p-5 rounded-xl" style={{ background: 'var(--bg-primary)', border: '1px solid var(--border-subtle)' }}>
                  <h4 className="font-semibold mb-2" style={{ color: 'var(--accent-primary)' }}>{t('vision.secuclaw.solution.title')}</h4>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('vision.secuclaw.solution.content')}</p>
                </div>
              </div>
            </div>
            
            {/* SecuHub Section */}
            <div>
              <h3 className="text-xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
                {t('vision.secuhub.title')}
              </h3>
              <div className="grid gap-4">
                <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%)', border: '1px solid var(--accent-primary)' }}>
                  <h4 className="font-semibold mb-2" style={{ color: 'var(--accent-primary)' }}>{t('vision.secuhub.evolution.title')}</h4>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('vision.secuhub.evolution.content')}</p>
                </div>
                <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%)', border: '1px solid var(--accent-primary)' }}>
                  <h4 className="font-semibold mb-2" style={{ color: 'var(--accent-primary)' }}>{t('vision.secuhub.platform.title')}</h4>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('vision.secuhub.platform.content')}</p>
                </div>
                <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%)', border: '1px solid var(--accent-primary)' }}>
                  <h4 className="font-semibold mb-2" style={{ color: 'var(--accent-primary)' }}>{t('vision.secuhub.intelligence.title')}</h4>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('vision.secuhub.intelligence.content')}</p>
                </div>
                <div className="p-5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%)', border: '1px solid var(--accent-primary)' }}>
                  <h4 className="font-semibold mb-2" style={{ color: 'var(--accent-primary)' }}>{t('vision.secuhub.future.title')}</h4>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('vision.secuhub.future.content')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
