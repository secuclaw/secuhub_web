import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { Header, Footer } from '@/components/layout';

export default async function PrivacyPolicyPage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'privacy'});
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
          <h1 className="text-3xl font-bold mb-4">{t('title')}</h1>
          <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>{t('intro')}</p>
          
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('noCollection.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('noCollection.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('cookies.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('cookies.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('thirdParty.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('thirdParty.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('children.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('children.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('contact.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('contact.content')}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">{t('updates.title')}</h2>
            <p style={{ color: 'var(--text-secondary)' }}>{t('updates.content')}</p>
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
