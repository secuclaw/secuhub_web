'use client';

import {useLocale} from 'next-intl';
import {useRouter, usePathname} from '@/i18n/routing';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const nextLocale = locale === 'zh' ? 'en' : 'zh';
    router.replace(pathname, {locale: nextLocale});
  };

  return (
    <button
      onClick={toggleLocale}
      className="px-2 py-1 text-sm font-medium rounded-lg transition-colors hover:bg-white/10"
      style={{color: 'var(--text-secondary)'}}
      aria-label="Toggle language"
    >
      {locale === 'zh' ? 'EN' : '中'}
    </button>
  );
}
