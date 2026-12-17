#!/usr/bin/env node
/**
 * 다국어(ja·es) 정합성 검사 — 빌드 전에 돌린다(`npm run check:i18n`).
 *
 * 검사 항목
 * 1) translatedPages.ts 의 경로가 실제 page.tsx 로 존재하는가
 * 2) 번역된 계산기 폴더가 쓰는 사전 섹션이 ja/es 사전에 있는가(없으면 영어가 새어 나온다)
 * 3) 화면 UI 영역(infoSection 앞)의 인라인 문자열에 ja/es 번역이 있는가
 * 4) 번역된 계산기 이름이 ja/es calculatorNames 에 있는가
 *
 * infoSection 뒤쪽 문자열은 본문(설명·FAQ)이며, ja/es 는
 * src/i18n/infoContent/{ja,es}.ts 의 새로 쓴 요약으로 대체하므로 경고만 낸다.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const errors = [];
const warnings = [];

const registry = read('src/i18n/translatedPages.ts');
const paths = [...registry.matchAll(/'\/calculators\/[a-z-]+\/[a-z0-9-]+'/g)].map((m) => m[0].slice(1, -1));

// 1) 정적 경로 페이지 존재
for (const p of ['', '/calculators', '/calculators/finance', '/calculators/conversion', '/calculators/life', '/calculators/science', '/calculators/engineering', '/calculators/ai-tools', '/calculators/game', '/calculators/others']) {
  const dir = p ? path.join(root, 'src/app/[locale]', p.replace(/^\//, '')) : path.join(root, 'src/app/[locale]');
  if (!fs.existsSync(path.join(dir, 'page.tsx'))) errors.push(`정적 경로에 page.tsx 가 없습니다: ${p || '/'}`);
}
for (const p of paths) {
  const dir = path.join(root, 'src/app/[locale]', p.replace(/^\//, ''));
  if (!fs.existsSync(path.join(dir, 'page.tsx'))) errors.push(`경로에 page.tsx 가 없습니다: ${p}`);
}

const SHELL = new Set(['common', 'nav', 'home', 'footer', 'categories', 'subcategoryNames', 'calculatorNames', 'calculatorDescriptions', 'calculatorLayout']);
const SHELL_COMMON = new Set(['searchPlaceholder', 'language', 'selectLanguage', 'theme', 'calculate', 'calculating', 'result', 'error', 'calculated', 'enterValues', 'clear', 'home', 'back', 'unitSystem', 'unitSystemMetric', 'unitSystemImperial', 'categories', 'moreTopics', 'basicUnits', 'engineeringUnits', 'unitCategories']);

// 1차 배치 + 2차 배치 파일을 합쳐서 본다(배치는 파일만 나뉘고 형식은 같다).
const readAll = (...paths) => paths.filter((p) => fs.existsSync(path.join(root, p))).map(read).join('\n');

const jaSections = readAll('src/i18n/dictionaries/ja.calculators.ts', 'src/i18n/dictionaries/ja.calculators.batch2.ts', 'src/i18n/dictionaries/ja.calculators.batch3.ts');
const esSections = readAll('src/i18n/dictionaries/es.calculators.ts', 'src/i18n/dictionaries/es.calculators.batch2.ts', 'src/i18n/dictionaries/es.calculators.batch3.ts');
const jaInline = readAll('src/i18n/inline/ja.ts', 'src/i18n/inline/ja.batch2.ts', 'src/i18n/inline/ja.batch3.ts');
const esInline = readAll('src/i18n/inline/es.ts', 'src/i18n/inline/es.batch2.ts', 'src/i18n/inline/es.batch3.ts');

const hasSection = (src, key) => new RegExp(`\\n\\s*${key}: \\{`, 'm').test(src);
const hasInline = (src, en) => {
  const escaped = en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(['"\`])${escaped}\\1\\s*:`, 'm').test(src) || new RegExp(`^\\s*${escaped}\\s*:`, 'm').test(src);
};

// L('ko','en') / L("ko","en") 에서 영어 문자열만 뽑는 스캐너
function scanL(src) {
  const out = [];
  for (let i = 0; i < src.length; i++) {
    if (src[i] !== 'L' || src[i + 1] !== '(') continue;
    if (i > 0 && /[A-Za-z0-9_$]/.test(src[i - 1])) continue;
    let j = i + 2;
    const skip = () => { while (j < src.length && /\s/.test(src[j])) j++; };
    const readStr = () => {
      const q = src[j];
      if (q !== "'" && q !== '"') return null;
      j++;
      let buf = '';
      while (j < src.length) {
        if (src[j] === '\\') { buf += src[j + 1]; j += 2; continue; } // 이스케이프는 값으로 되돌린다
        if (src[j] === q) { j++; return buf; }
        buf += src[j];
        j++;
      }
      return null;
    };
    skip();
    if (readStr() === null) continue;
    skip();
    if (src[j] !== ',') continue;
    j++;
    skip();
    const en = readStr();
    if (en === null) continue;
    out.push({ en, index: i });
  }
  return out;
}

for (const p of paths) {
  const [category, ...rest] = p.split('/').slice(2);
  const slug = rest.join('/');
  const dir = path.join(root, 'src/app/[locale]/calculators', category, slug);
  let src = '';
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.tsx') || f.endsWith('.ts'));
  const perFile = [];
  for (const f of files) {
    const text = fs.readFileSync(path.join(dir, f), 'utf8');
    src += text;
    perFile.push(text);
  }

  // 2) 사전 섹션
  const needed = new Set();
  for (const m of src.matchAll(/dict\??\.common\??\.([A-Za-z0-9_]+)/g)) {
    if (!SHELL_COMMON.has(m[1])) needed.add(`common.${m[1]}`);
  }
  for (const m of src.matchAll(/dict\??\.([A-Za-z0-9_]+)/g)) {
    if (!SHELL.has(m[1]) && m[1] !== 'common') needed.add(m[1]);
  }
  for (const key of needed) {
    if (key.startsWith('common.')) continue;
    if (!hasSection(jaSections, key)) errors.push(`ja 사전에 섹션이 없습니다: ${key} (${p})`);
    if (!hasSection(esSections, key)) errors.push(`es 사전에 섹션이 없습니다: ${key} (${p})`);
  }

  // 3) 인라인 문자열 — infoSection 이후는 본문으로 보고 경고만
  for (const text of perFile) {
    // infoSection 객체(중괄호 짝) 안쪽은 ja/es 에서 새로 쓴 본문으로 교체되므로 경고만 낸다.
    // 그 바깥 — 레이아웃 제목·설명, 결과 영역 등 실제로 화면에 그려지는 UI — 은 오류로 본다.
    const infoSpan = (() => {
      const m = /const (?:localizedInfo|infoSection)/.exec(text);
      if (!m) return null;
      const open = text.indexOf('{', m.index);
      if (open < 0 || open - m.index > 200) return null;
      let depth = 0;
      for (let k = open; k < text.length; k++) {
        const c = text[k];
        if (c === '{') depth++;
        else if (c === '}') {
          depth--;
          if (depth === 0) return [open, k];
        }
      }
      return null;
    })();
    for (const { en, index } of scanL(text)) {
      if (hasInline(jaInline, en) && hasInline(esInline, en)) continue;
      const missing = `${!hasInline(jaInline, en) ? 'ja' : ''}${!hasInline(jaInline, en) && !hasInline(esInline, en) ? ',' : ''}${!hasInline(esInline, en) ? 'es' : ''}`;
      const msg = `인라인 번역 누락(${missing}): ${JSON.stringify(en).slice(0, 70)} (${p})`;
      const inBody = infoSpan && index >= infoSpan[0] && index <= infoSpan[1];
      if (inBody) warnings.push(msg);
      else errors.push(msg);
    }
  }
}

// 4) calculatorNames
// 배치 파일이 여러 개라 calculatorNames 블록도 여러 개일 수 있으므로 모두 모은다.
const nameBlocks = (src) => [...src.matchAll(/calculatorNames: \{([\s\S]*?)\n  \},/g)].map((m) => m[1]).join('\n');
const jaNames = nameBlocks(jaSections);
const esNames = nameBlocks(esSections);
for (const p of paths) {
  const id = p.split('/').pop();
  if (!jaNames.includes(`'${id}'`) && !jaNames.includes(`${id}:`)) errors.push(`ja calculatorNames 에 없습니다: ${id}`);
  if (!esNames.includes(`'${id}'`) && !esNames.includes(`${id}:`)) errors.push(`es calculatorNames 에 없습니다: ${id}`);
}

for (const w of warnings) console.warn('WARN ', w);
for (const e of errors) console.error('ERROR', e);
console.log(`\n검사: 번역 경로 ${paths.length}개 · 오류 ${errors.length} · 경고 ${warnings.length}`);
process.exit(errors.length > 0 ? 1 : 0);
