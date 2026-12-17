'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';
import { locales, localeNames, defaultLocale, isLocale, type Locale } from '@/i18n/config';
import { availableLocales } from '@/data/pageAvailability';
import { useI18n } from '@/i18n/I18nProvider';

export default function LanguageSwitcher() {
  const { dict, setLocale } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const seg = pathname.split('/')[1];
  const locale: Locale = isLocale(seg ?? '') ? (seg as Locale) : defaultLocale;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  // 현재 페이지에 번역이 있는 언어만 이동할 수 있게 한다(영어 본문이 ja URL로 새는 것 방지).
  const segments = pathname.split('/');
  const pagePath = isLocale(segments[1] ?? '') ? `/${segments.slice(2).join('/')}`.replace(/\/$/, '') : pathname;
  const allowed = availableLocales(pagePath === '/' ? '' : pagePath);
  const choices = locales.filter((l) => allowed.includes(l));

  const switchTo = (next: Locale) => {
    setLocale(next);
    const parts = pathname.split('/');
    if (parts[1] && isLocale(parts[1])) {
      parts[1] = next;
    } else {
      parts.splice(1, 0, next);
    }
    const newPath = parts.join('/') || `/${next}`;
    router.push(newPath);
    setOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="p-2 rounded-full text-muted-foreground hover:text-foreground transition-colors"
        aria-label={dict.common.selectLanguage}
        title={dict.common.language}
      >
        <Globe className="h-6 w-6" />
      </button>
      {open && (
        <div className="absolute right-0 mt-1 w-40 rounded-md border bg-background shadow-lg z-50">
          {choices.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => switchTo(l)}
              className={`block w-full text-left px-4 py-2 text-sm hover:bg-muted ${
                l === locale ? 'font-semibold text-primary' : ''
              }`}
              lang={l}
            >
              {localeNames[l]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
