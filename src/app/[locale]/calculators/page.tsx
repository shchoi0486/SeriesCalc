import type { Metadata } from "next";
import Link from "next/link";
import { en } from "@/i18n/dictionaries/en";
import { ko } from "@/i18n/dictionaries/ko";
import { calculatorCategories } from "@/data/calculators";
import { isMarketAllowed } from "@/data/calculatorMarkets";

type CatDict = Record<string, { name?: string; description?: string }>;

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const loc = params.locale === "ko" ? "ko" : "en";
  const title =
    loc === "ko" ? "모든 계산기 | SeriesCalc" : "All Calculators | SeriesCalc";
  const description =
    loc === "ko"
      ? "금융, 공학, 생활, 단위 변환 등 카테고리별 무료 계산기를 한곳에서 찾아보세요."
      : "Browse free calculators by category: finance, engineering, daily life, unit conversion and more.";
  return {
    title,
    description,
    alternates: {
      canonical: `/${loc}/calculators`,
      languages: {
        ko: "/ko/calculators",
        en: "/en/calculators",
        "x-default": "/en/calculators",
      },
    },
  };
}

export default function CalculatorsIndexPage({
  params,
}: {
  params: { locale: string };
}) {
  const loc = params.locale === "ko" ? "ko" : "en";
  const dict = (loc === "ko" ? ko : en) as unknown as { categories: CatDict };
  const cats = dict.categories;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold">
        {loc === "ko" ? "모든 계산기" : "All Calculators"}
      </h1>
      {calculatorCategories.map((cat) => {
        const items = cat.subcategories
          .flatMap((s) => s.calculators)
          .filter((c) => isMarketAllowed(c.href, loc));
        if (items.length === 0) return null;
        const name = cats[cat.id]?.name ?? cat.id;
        return (
          <section key={cat.id} className="mb-10">
            <h2 className="mb-2 text-xl font-semibold">
              <Link href={`/${loc}${cat.href}`}>
                {cat.emoji} {name}
              </Link>
            </h2>
            {cats[cat.id]?.description ? (
              <p className="mb-3 text-sm opacity-80">
                {cats[cat.id]?.description}
              </p>
            ) : null}
            <ul className="grid gap-1 sm:grid-cols-2">
              {items.map((c) => (
                <li key={c.id}>
                  <Link href={`/${loc}${c.href}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
