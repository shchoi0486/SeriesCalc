import type { Locale } from '@/i18n/config';

/**
 * RSS 2.0 피드 (`/rss.xml`).
 *
 * 예전에는 이 주소가 500 으로 응답했다. 지금은 사이트의 안내 글(가이드) 목록을
 * 실제로 내보내는 유효한 피드로 응답한다. 목록은 빌드 시점에 고정되므로
 * 요청마다 계산하지 않는다(force-static).
 */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://seriescalc.com').replace(/\/$/, '');
const SITE_NAME = 'SeriesCalc';

const GUIDES: { path: string; title: Record<Locale, string>; desc: Record<Locale, string> }[] = [
  {
    path: '/guides/mortgage-repayment-types',
    title: {
      ko: '주택담보대출 상환 방식 비교',
      en: 'Mortgage Repayment Types Compared',
      ja: '住宅ローンの返済方式を比べる',
      es: 'Tipos de amortización hipotecaria',
    },
    desc: {
      ko: '원리금균등·원금균등·만기일시의 총이자와 월 부담 차이를 정리했습니다.',
      en: 'How equal-payment, equal-principal and bullet repayment differ in monthly cost and total interest.',
      ja: '元利均等・元金均等・満期一括の総利息と毎月の負担の違いをまとめました。',
      es: 'Diferencias de cuota mensual e intereses totales entre los sistemas de amortización habituales.',
    },
  },
  {
    path: '/guides/deposit-savings',
    title: {
      ko: '예금·적금 이자 계산 완전 정리',
      en: 'Deposit & Savings Interest Explained',
      ja: '預金・積立の利息の考え方',
      es: 'Intereses de depósitos y ahorro programado',
    },
    desc: {
      ko: '단리·복리·월복리와 세금까지 반영한 만기 수령액 계산 방법을 설명합니다.',
      en: 'How simple, compound and monthly compounding interest plus tax shape the maturity amount.',
      ja: '単利・複利・月複利と税金を踏まえた満期受取額の求め方を解説します。',
      es: 'Cómo influyen el interés simple, compuesto y mensual junto con los impuestos en el importe final.',
    },
  },
  {
    path: '/guides/npsh-cavitation',
    title: {
      ko: 'NPSH와 캐비테이션 이해하기',
      en: 'Understanding NPSH and Cavitation',
      ja: 'NPSHとキャビテーションの基礎',
      es: 'NPSH y cavitación: lo esencial',
    },
    desc: {
      ko: '펌프 흡입 여유 수두를 계산해 캐비테이션을 예방하는 방법을 정리했습니다.',
      en: 'How to compute net positive suction head and prevent cavitation in pumps.',
      ja: '有効吸込みヘッドを計算し、ポンプのキャビテーションを防ぐ方法を整理しました。',
      es: 'Cómo calcular la altura neta de aspiración y evitar la cavitación en bombas.',
    },
  },
  {
    path: '/guides/pump-selection',
    title: {
      ko: '펌프 선정 기준',
      en: 'How to Select a Pump',
      ja: 'ポンプ選定の考え方',
      es: 'Cómo elegir una bomba',
    },
    desc: {
      ko: '유량·양정·효율과 시스템 곡선으로 펌프를 고르는 순서를 설명합니다.',
      en: 'Choosing a pump from flow, head, efficiency and the system curve.',
      ja: '流量・揚程・効率とシステム曲線からポンプを選ぶ手順を説明します。',
      es: 'Selección de bombas a partir del caudal, la altura, el rendimiento y la curva del sistema.',
    },
  },
  {
    path: '/guides/compound-interest-power',
    title: {
      ko: '복리의 힘',
      en: 'The Power of Compound Interest',
      ja: '複利の力',
      es: 'El poder del interés compuesto',
    },
    desc: {
      ko: '기간과 수익률이 장기 자산에 어떻게 작용하는지 예시로 보여 줍니다.',
      en: 'What time and return rate do to long-term savings, with worked examples.',
      ja: '期間と利回りが長期資産にどう効くのかを例で示します。',
      es: 'Qué efecto tienen el tiempo y la rentabilidad en el ahorro a largo plazo.',
    },
  },
  {
    path: '/guides/percentage-mastery',
    title: {
      ko: '퍼센트 계산 완전 정복',
      en: 'Mastering Percentages',
      ja: 'パーセント計算の基本',
      es: 'Dominar los porcentajes',
    },
    desc: {
      ko: '증감률·비율·역산까지 퍼센트 문제를 한 번에 정리합니다.',
      en: 'Increase, decrease and reverse percentage problems in one place.',
      ja: '増減率・割合・逆算まで、パーセントの計算をまとめて整理します。',
      es: 'Aumentos, descuentos y porcentajes inversos explicados de una vez.',
    },
  },
];

function esc(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function GET() {
  const buildDate = new Date();
  const items = GUIDES.flatMap((guide) => {
    const link = `${SITE_URL}/ko${guide.path}`;
    return [
      `<item>
  <title>${esc(guide.title.ko)}</title>
  <link>${link}</link>
  <guid isPermaLink="true">${link}</guid>
  <description>${esc(guide.desc.ko)}</description>
  <pubDate>${buildDate.toUTCString()}</pubDate>
</item>`,
    ];
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME}</title>
    <link>${SITE_URL}/ko</link>
    <description>SeriesCalc 계산기 사용 안내와 계산 원리 해설</description>
    <language>ko</language>
    <lastBuildDate>${buildDate.toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}

export const dynamic = 'force-static';
