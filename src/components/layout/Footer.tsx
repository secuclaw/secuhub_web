'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';

export function Footer() {
  const t = useTranslations('footer');
  const pathname = usePathname();
  
  const getLocalizedHref = (href: string) => {
    const locale = pathname.startsWith('/en') ? '/en' : '/zh';
    if (href === '/') return locale;
    return href === '#' ? '#' : `${locale}${href}`;
  };

  return (
    <footer className="border-t" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-subtle)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                }}
              >
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <span className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>SecuHub</span>
            </div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {t('tagline')}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>{t('product')}</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm hover:underline" style={{ color: 'var(--text-secondary)' }}>Features</Link></li>
              <li><Link href="#" className="text-sm hover:underline" style={{ color: 'var(--text-secondary)' }}>Docs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>About</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm hover:underline" style={{ color: 'var(--text-secondary)' }}>About</Link></li>
              <li><Link href="#" className="text-sm hover:underline" style={{ color: 'var(--text-secondary)' }}>Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Legal</h4>
            <ul className="space-y-2">
              <li><Link href={getLocalizedHref('/privacy')} className="text-sm hover:underline" style={{ color: 'var(--text-secondary)' }}>Privacy Policy</Link></li>
              <li><Link href={getLocalizedHref('/terms')} className="text-sm hover:underline" style={{ color: 'var(--text-secondary)' }}>Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {t('copyright')}
          </p>
          <div className="flex items-center gap-6">
            <a href="https://github.com/secuclaw/secuclaw" target="_blank" rel="noopener noreferrer" className="text-sm hover:underline" style={{ color: 'var(--text-secondary)' }}>
              GitHub
            </a>
            <Link href={getLocalizedHref('/privacy')} className="text-sm hover:underline" style={{ color: 'var(--text-secondary)' }}>Privacy Policy</Link>
            <Link href={getLocalizedHref('/terms')} className="text-sm hover:underline" style={{ color: 'var(--text-secondary)' }}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
