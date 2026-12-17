import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';
import { calculatorCategories } from '@/data/calculators';
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useI18n } from '@/i18n/I18nProvider';
import { isAvailable } from '@/data/pageAvailability';
import LanguageSwitcher from './LanguageSwitcher';

// Flatten calculators for search
const allCalculators = calculatorCategories.flatMap(category =>
  category.subcategories.flatMap(subcategory =>
    subcategory.calculators.map(calculator => ({
      ...calculator,
      categoryId: category.id,
      subcategoryId: subcategory.id,
      categoryName: category.name,
      subcategoryName: subcategory.name,
    }))
  )
);

const ALL_CALCULATORS_LABEL: Record<string, string> = {
  en: 'All calculators',
  ko: '모든 계산기',
  ja: 'すべての計算機',
  es: 'Todas las calculadoras',
};

const orderedCategoryNames = [
  'finance',
  'conversion',
  'life',
  'science',
  'engineering',
  'ai-tools',
  'game',
  'others',
];

const Header: React.FC = () => {
  const pathname = usePathname();
  const { locale, dict } = useI18n();
  const localePrefix = `/${locale}`;
  const calcName = (id: string, fallback: string) =>
    (dict.calculatorNames as unknown as Record<string, string>)[id] || fallback;
  const catName = (id: string, fallback: string) =>
    (dict.categories as unknown as Record<string, { name?: string }>)[id]?.name || fallback;
  const subName = (id: string, fallback: string) =>
    (dict.subcategoryNames as unknown as Record<string, string>)[id] || fallback;

  const categoryNavigation = orderedCategoryNames.map(name => {
    const category = calculatorCategories.find(c => c.id === name);
    if (!category) return null;
    const navKey = (name === 'ai-tools' ? 'aiTools' : name) as keyof typeof dict.nav;
    return {
      name: dict.nav[navKey] ?? category.name,
      href: category.href,
    };
  }).filter(Boolean) as { name: string; href: string }[];
  const navigation = [
    { name: ALL_CALCULATORS_LABEL[locale] ?? 'All calculators', href: '/calculators' },
    ...categoryNavigation,
  ];

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof allCalculators>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const searchRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const isTransitioning = useRef(false);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchQuery) {
        const results = allCalculators.filter(calc => {
          const nameMatch = calc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            catName(calc.categoryId, calc.categoryName).toLowerCase().includes(searchQuery.toLowerCase()) ||
            subName(calc.subcategoryId, calc.subcategoryName).toLowerCase().includes(searchQuery.toLowerCase());
          const localeMatch = isAvailable(calc.href, locale);
          return nameMatch && localeMatch;
        });
        setSearchResults(results);
      } else {
        setSearchResults([]);
      }
    }, 300); // Debounce time

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery, locale]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      if (!event.target.closest('[data-search-container]')) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchRef]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const current = window.scrollY;
        if (isTransitioning.current) {
          lastScrollY.current = current;
          ticking = false;
          return;
        }
        if (current < 120) {
          if (!navVisible) {
            setNavVisible(true);
            isTransitioning.current = true;
            setTimeout(() => { isTransitioning.current = false; }, 350);
          }
        } else if (current - lastScrollY.current > 12) {
          if (navVisible) {
            setNavVisible(false);
            isTransitioning.current = true;
            setTimeout(() => { isTransitioning.current = false; }, 350);
          }
        } else if (lastScrollY.current - current > 12) {
          if (!navVisible) {
            setNavVisible(true);
            isTransitioning.current = true;
            setTimeout(() => { isTransitioning.current = false; }, 350);
          }
        }
        lastScrollY.current = current;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [navVisible]);

  const handleResultClick = () => {
    setSearchQuery('');
    setIsSearchFocused(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-background w-full border-b">
      {/* Top row: Logo, Search, Icons */}
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <Link href={localePrefix} className="flex items-center space-x-3">
          <Image src="/logo/seriescalc5-removebg-preview.png" alt="SeriesCalc Logo" width={48} height={48} className="h-10 w-10 object-contain" />
          <h1 className="text-2xl font-bold text-foreground">SeriesCalc</h1>
        </Link>

        <div className="flex flex-1 items-center justify-end space-x-4">
          {/* Search */}
          <div className="relative w-full max-w-xl hidden sm:block" ref={searchRef} data-search-container>
            <label htmlFor="search" className="sr-only">
              {dict.common.searchPlaceholder}
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <MagnifyingGlassIcon
                  className="h-5 w-5 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
              <input
                id="search"
                name="search"
                className="block w-full rounded-md border-0 bg-muted py-2.5 pl-10 pr-3 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6"
                placeholder={dict.common.searchPlaceholder}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
              />
            </div>
            {isSearchFocused && (
              <div className="absolute mt-1 w-full max-h-96 overflow-y-auto rounded-md bg-background border shadow-lg z-50">
                {searchResults.length > 0 ? (
                  <ul className="py-1">
                    {searchResults.map((calc) => (
                      <li key={calc.id}>
                        <Link
                          href={`${localePrefix}${calc.href}`}
                          className="block px-4 py-2 text-sm hover:bg-muted"
                          onClick={handleResultClick}
                        >
                          <p className="font-semibold text-foreground">{calcName(calc.id, calc.name)}</p>
                          <p className="text-xs text-muted-foreground">{catName(calc.categoryId, calc.categoryName)} &gt; {subName(calc.subcategoryId, calc.subcategoryName)}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  searchQuery && <p className="p-4 text-sm text-muted-foreground">{dict.common.searchPlaceholder}</p>
                )}
              </div>
            )}
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* Bottom row: Navigation (hides on scroll down, shows on scroll up) */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          navVisible ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className={`border-t transition-opacity duration-300 ease-in-out ${navVisible ? 'opacity-100' : 'opacity-0'}`}>
            <nav className="container mx-auto flex flex-wrap items-center justify-center gap-1 px-2 py-2.5 md:gap-2">
          {navigation.map((item) => {
            const href = `${localePrefix}${item.href}`;
            const isActive = item.href === '/calculators'
              ? pathname === href
              : pathname === href || pathname?.startsWith(`${href}/`);
            return (
              <Link
                key={item.href}
                href={href}
                aria-current={pathname === href ? 'page' : undefined}
                className={`relative shrink-0 rounded-lg px-2.5 py-2 text-sm font-semibold tracking-tight transition-all md:px-3 md:text-base ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      </div>
      </div>
 
      {/* Mobile: Search bar below nav */}
      <div className="sm:hidden border-t" data-search-container>
        <div className="container mx-auto px-4 py-2.5">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <MagnifyingGlassIcon className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
            </div>
            <input
              id="search-mobile"
              name="search-mobile"
              className="block w-full rounded-md border-0 bg-muted py-2.5 pl-10 pr-3 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-inset focus:ring-primary text-sm leading-6"
              placeholder={dict.common.searchPlaceholder}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
            />
          </div>
          {isSearchFocused && (
            <div className="absolute mt-1 w-[calc(100%-2rem)] max-h-96 overflow-y-auto rounded-md bg-background border shadow-lg z-50 left-4">
              {searchResults.length > 0 ? (
                <ul className="py-1">
                  {searchResults.map((calc) => (
                    <li key={calc.id}>
                      <Link
                        href={`${localePrefix}${calc.href}`}
                        className="block px-4 py-2 text-sm hover:bg-muted"
                        onClick={handleResultClick}
                      >
                        <p className="font-semibold text-foreground">{calc.name}</p>
                        <p className="text-xs text-muted-foreground">{calc.categoryName} &gt; {calc.subcategoryName}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                searchQuery && <p className="p-4 text-sm text-muted-foreground">{dict.common.searchPlaceholder}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
