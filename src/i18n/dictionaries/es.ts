import { en, type Dictionary } from './en';
import { deepMerge } from './merge';
import { esCalculatorSections } from './es.calculators';
import { esCalculatorSectionsBatch2 } from './es.calculators.batch2';
import { esCalculatorSectionsBatch3 } from './es.calculators.batch3';

/**
 * Diccionario en español (primera etapa)
 *
 * Las claves que falten usan el texto en inglés. Las páginas sin traducir
 * no generan URL (translatedPages.ts), así que no afectan a la calidad de lo publicado.
 */
const overrides: Record<string, unknown> = {
  common: {
    searchPlaceholder: 'Buscar una calculadora…',
    language: 'Idioma',
    selectLanguage: 'Seleccionar idioma',
    theme: 'Cambiar tema',
    calculate: 'Calcular',
    calculating: 'Calculando…',
    result: 'Resultado',
    error: 'Introduce valores numéricos válidos',
    calculated: 'Cálculo completado.',
    enterValues: 'Introduce los valores para calcular.',
    clear: 'Borrar',
    home: 'Inicio',
    back: 'Atrás',
    unitSystem: 'Sistema de unidades',
    unitSystemMetric: 'Métrico (SI)',
    unitSystemImperial: 'Imperial (EE. UU.)',
    categories: 'Categorías',
    moreTopics: 'Más temas',
    basicUnits: 'Unidades básicas',
    engineeringUnits: 'Unidades de ingeniería',
    // Encabezados compartidos por los paneles de entrada y resultado
    calcUi: {
      inputs: 'Entrada',
      results: 'Resultado',
      calculate: 'Calcular',
      reset: 'Restablecer',
      details: 'Detalles',
      note: 'Nota',
    },
    unitCategories: {
      length: 'Longitud',
      area: 'Área',
      volume: 'Volumen',
      temperature: 'Temperatura',
      energy: 'Energía',
      flow: 'Caudal',
      pressure: 'Presión',
      mass: 'Masa',
      enthalpy: 'Entalpía',
    },
  },
  nav: {
    finance: 'Finanzas',
    conversion: 'Conversión',
    life: 'Vida diaria',
    science: 'Ciencia',
    engineering: 'Ingeniería',
    aiTools: 'Herramientas de IA',
    game: 'Juegos',
    others: 'Otros',
  },
  home: {
    title: 'Todas las calculadoras que necesitas, en un solo lugar',
    subtitle: 'Calculadoras de finanzas, salud, vida diaria, ingeniería y mucho más.',
    press: 'Prensa',
    about: 'Sobre SeriesCalc',
  },
  footer: {
    press: 'Prensa',
    editorialPolicy: 'Política editorial',
    partnership: 'Colaboraciones',
    about: 'Sobre SeriesCalc',
    privacyPolicy: 'Política de privacidad',
    termsOfService: 'Términos del servicio',
    resources: 'Recursos',
    intro: 'Introducción',
    library: 'Biblioteca',
    affiliate: 'Afiliados',
    contact: 'Contacto',
    blog: 'Blog',
    copyright: 'Todos los derechos reservados.',
  },
  categories: {
    searchPlaceholder: 'Buscar calculadoras…',
    titleSuffix: 'Calculadoras',
    notFound: 'Categoría no encontrada.',
    loading: 'Cargando…',
    totalCalculators: 'Hay {count} calculadoras disponibles.',
    finance: {
      name: 'Finanzas',
      description:
        'Calculadoras para planificar inversiones, comparar intereses y estimar ahorros. Cada una incluye las fórmulas y el contexto del cálculo.',
    },
    conversion: {
      name: 'Conversión',
      description:
        'Convierte longitud, peso, volumen, energía, potencia, divisas, zonas horarias y más con rapidez y precisión.',
    },
    life: {
      name: 'Vida diaria',
      description:
        'Calculadoras para la salud, el tiempo, las compras y el día a día: organiza tu rutina y decide con datos.',
    },
    science: {
      name: 'Ciencia',
      description:
        'Calculadoras de física y química para resolver operaciones complejas con rapidez y precisión.',
    },
    engineering: {
      name: 'Ingeniería',
      description:
        'Calculadoras de mecánica de fluidos, materiales y termodinámica para el diseño y el análisis técnico.',
    },
    'ai-tools': {
      name: 'Herramientas de IA',
      description:
        'Utilidades para resumir y ordenar textos, formatear código, procesar imágenes y ganar tiempo en el trabajo.',
    },
    game: {
      name: 'Juegos',
      description: 'Calculadoras para juegos de rol y de estrategia: DPS de personajes y planificación.',
    },
    others: {
      name: 'Otros',
      description: 'Calculadoras y utilidades que no encajan en otras categorías.',
    },
  },
  subcategoryNames: {
    'interest-loan': 'Intereses y préstamos',
    'real-estate': 'Inmobiliaria',
    'business-income': 'Ingresos de negocio',
    'self-employment': 'Autónomos e impuestos 1099',
    'salary-income': 'Salario e ingresos',
    investment: 'Inversión',
    savings: 'Ahorro',
    'unit-converters': 'Conversores de unidades',
    'special-converters': 'Conversores especiales',
    health: 'Salud',
    'date-time': 'Fecha y hora',
    shopping: 'Compras',
    logistics: 'Logística',
    'utility-tools': 'Utilidades',
    physics: 'Física',
    chemistry: 'Química',
    'fluid-mechanics': 'Mecánica de fluidos',
    piping: 'Tuberías y recipientes a presión',
    thermodynamics: 'Termodinámica',
    hvac: 'Climatización',
    mechanical: 'Ingeniería mecánica',
    electrical: 'Ingeniería eléctrica',
    chemical: 'Ingeniería química',
    material: 'Materiales',
    acoustics: 'Acústica y vibraciones',
    'civil-structural': 'Ingeniería civil y estructural',
    'text-tools': 'Herramientas de texto',
    'image-tools': 'Herramientas de imagen',
    'code-tools': 'Herramientas de código',
    productivity: 'Productividad',
    rpg: 'Ayudas para RPG',
    generators: 'Generadores',
    network: 'Red',
    'economic-indicators': 'Indicadores económicos',
    education: 'Educación',
    math: 'Matemáticas',
  },
  calculatorLayout: {
    inputInfo: 'Datos de entrada',
    result: 'Resultado',
    description: 'Descripción de la calculadora',
    howToUse: 'Cómo usarla',
    examples: 'Ejemplos',
    formula: 'Fórmula',
    tips: 'Consejos prácticos',
    faq: 'Preguntas frecuentes',
    related: 'Calculadoras relacionadas',
    sponsored: 'Patrocinado',
  },
};

const esSections = deepMerge(
  deepMerge(esCalculatorSections, esCalculatorSectionsBatch2),
  esCalculatorSectionsBatch3,
) as Record<string, unknown>;

// 계산기 섹션(배치 1~3)을 먼저 얹고, 셸 공통 UI(overrides)를 마지막에 덮는다.
// 순서를 뒤집으면 batch3 의 common 이 overrides.common 을 통째로 가려
// 검색창·버튼 같은 공통 문구가 영어로 새어 나간다.
export const es: Dictionary = deepMerge(deepMerge(en, esSections), overrides) as Dictionary;
