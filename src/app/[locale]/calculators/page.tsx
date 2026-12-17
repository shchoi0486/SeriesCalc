import type { Metadata } from "next";
import Link from "next/link";
import { calculatorCategories } from "@/data/calculators";
import { isAvailable, languageAlternates } from "@/data/pageAvailability";
import { isLocale, defaultLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type CatDict = Record<string, { name?: string; description?: string }>;

const COPY: Record<Locale, { title: string; description: string; heading: string }> = {
  en: {
    title: "All Calculators | SeriesCalc",
    description:
      "Browse free calculators by category: finance, engineering, daily life, unit conversion and more.",
    heading: "All Calculators",
  },
  ko: {
    title: "모든 계산기 | SeriesCalc",
    description: "금융, 공학, 생활, 단위 변환 등 카테고리별 무료 계산기를 한곳에서 찾아보세요.",
    heading: "모든 계산기",
  },
  ja: {
    title: "計算機一覧 | SeriesCalc",
    description:
      "金融・工学・暮らし・単位変換など、カテゴリー別に無料の計算機を探せます。",
    heading: "計算機一覧",
  },
  es: {
    title: "Todas las calculadoras | SeriesCalc",
    description:
      "Explora calculadoras gratuitas por categoría: finanzas, ingeniería, vida diaria, conversión de unidades y más.",
    heading: "Todas las calculadoras",
  },
};

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const loc: Locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const copy = COPY[loc];
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: `/${loc}/calculators`,
      languages: languageAlternates("/calculators"),
    },
  };
}

export default function CalculatorsIndexPage({
  params,
}: {
  params: { locale: string };
}) {
  const loc: Locale = isLocale(params.locale) ? params.locale : defaultLocale;
  const dict = getDictionary(loc) as unknown as { categories: CatDict };
  const cats = dict.categories;
  const copy = COPY[loc];

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold">{copy.heading}</h1>
      {calculatorCategories.map((cat) => {
        const items = cat.subcategories
          .flatMap((s) => s.calculators)
          .filter((c) => isAvailable(c.href, loc));
        if (items.length === 0) return null;
        const name = cats[cat.id]?.name ?? cat.id;
        return (
          <section key={cat.id} className="mb-10">
            <h2 className="mb-2 text-xl font-semibold">
              <Link href={`/${loc}${cat.href}`}>
                {cat.emoji} {name}
              </Link>
            </h2>
            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {items.map((c) => (
                <li key={c.href}>
                  <Link
                    href={`/${loc}${c.href}`}
                    className="flex items-center gap-2 rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
                  >
                    <span aria-hidden="true">{c.emoji}</span>
                    <span className="min-w-0 truncate">
                      {(dict as unknown as { calculatorNames?: Record<string, string> }).calculatorNames?.[c.id] ?? c.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
