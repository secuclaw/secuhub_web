import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Header, Footer } from '@/components/layout';

export default async function TermsPage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'terms'});
  const tCommon = await getTranslations({locale, namespace: 'common'});

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link 
          href={`/${locale}`}
          className="inline-flex items-center gap-2 mb-6"
          style={{ color: 'var(--text-secondary)' }}
        >
          ← {tCommon('back')}
        </Link>
        <article style={{ color: 'var(--text-primary)' }}>
          <h1 className="text-3xl font-bold mb-8">{t('title')}</h1>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('acceptance.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('acceptance.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('services.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('services.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('account.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('account.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('intellectualProperty.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('intellectualProperty.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('limitation.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('limitation.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('termination.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('termination.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('governingLaw.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('governingLaw.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('contact.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('contact.content')}</p>
          </section>

          <section>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {t('effectiveDate')}
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
