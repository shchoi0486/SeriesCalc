// Español: { '<calculator-id>': { '<English>': 'traducción' } }
// Textos escritos directamente en el JSX de cada página, indexados por el original en inglés.
const esInline: Record<string, Record<string, string>> = {
  'compound-interest': {
    'Monthly compound savings calculation complete.': 'Cálculo de interés compuesto completado.',
    ' KRW': ' €',
  },
  'deposit-interest': {
    ' KRW': ' €',
  },
  'loan-interest': {
    'Calculation complete.': 'Cálculo completado.',
    'Please check your input values.': 'Revisa los valores introducidos.',
    'Repayment type': 'Sistema de amortización',
    'First month': 'Primera cuota',
    'Last month': 'Última cuota',
    'Total interest': 'Intereses totales',
    'Equal payment': 'Cuota constante',
    'Equal principal': 'Capital constante',
    'Bullet (interest paid monthly)': 'Pago único (solo intereses mensuales)',
    'Compare three repayment methods at the same rate': 'Compara los tres sistemas con el mismo tipo',
    Sources: 'Fuentes',
    'Guide to equal-payment and equal-principal loans': 'Guía de préstamos de cuota constante y capital constante',
    '$506.69': '506,69 USD',
    '$82,406.71': '82.406,71 USD',
    '$652.78': '652,78 USD',
    '$278.82': '278,82 USD',
    '$67,687.50': '67.687,50 USD',
    '$375.00': '375,00 USD',
    '$100,375.00': '100.375,00 USD',
    '$135,000.00': '135.000,00 USD',
  },
  'date-difference': {
    ' yr': ' a',
    ' mo': ' m',
    ' d': ' d',
    ' days': ' días',
    'Date Difference Calculator': 'Calculadora de diferencia entre fechas',
    'Calculate the period between two dates.': 'Calcula el periodo entre dos fechas.',
  },
  anniversary: {
    days: 'días',
    wks: 'sem',
    'Anniversary Calculator': 'Calculadora de aniversarios',
    'Calculate how much time has passed since your special day.': 'Calcula cuánto tiempo ha pasado desde una fecha especial.',
  },
  'bmi-calculator': {
    'Quickly check your current weight status with the Body Mass Index (BMI).': 'Comprueba tu estado de peso con el índice de masa corporal (IMC) a partir de tu altura y tu peso.',
    'BMI Calculator': 'Calculadora de IMC',
  },
  'bmr-calculator': {
    'Calculate your Basal Metabolic Rate (BMR) and daily energy expenditure (TDEE) by activity level using the Mifflin-St Jeor equation.': 'Calcula tu tasa metabólica basal (TMB) y el gasto diario (TDEE) según tu actividad con la ecuación de Mifflin-St Jeor.',
    'BMR Calculator': 'Calculadora de metabolismo basal (TMB)',
  },
  'json-prettifier': {
    Indentation: 'Sangría',
  },
  'json-minifier': {
    Minify: 'Minificar',
    'Gzip Compression': 'Compresión gzip',
  },
  'json-generator': {
    'Key-Value Pair': 'Par clave-valor',
  },
  'unit-converter': {
    'Select unit to convert from': 'Unidad de origen',
  },
  'data-size-converter': {
    'What is the difference between binary (1024) and decimal (1000)?': '¿Cuál es la diferencia entre base binaria (1024) y decimal (1000)?',
    'How do GB and GiB differ?': '¿En qué se diferencian GB y GiB?',
    'Why does storage show less capacity than advertised?': '¿Por qué el almacenamiento muestra menos capacidad de la anunciada?',
    'What is the difference between a bit and a byte?': '¿Cuál es la diferencia entre bit y byte?',
    'How do I convert between data units?': '¿Cómo se convierten las unidades de datos?',
    'Computers use powers of two, so 1 KB = 1,024 bytes (binary). In contrast, storage manufacturers often use 1 KB = 1,000 bytes (decimal), so the same capacity can be shown with different numbers.': 'Los ordenadores trabajan con potencias de dos: 1 KB = 1.024 bytes (binario). En cambio, los fabricantes suelen usar 1 KB = 1.000 bytes (decimal), así que la misma capacidad aparece con cifras distintas.',
    'GB is 1,000,000,000 bytes (decimal), while GiB is 1,073,741,824 bytes (binary). 1 GiB ≈ 1.074 GB, and operating systems often display GiB but call it GB.': 'GB son 1.000.000.000 bytes (decimal) y GiB son 1.073.741.824 bytes (binario). 1 GiB ≈ 1,074 GB, y muchos sistemas muestran GiB aunque lo llamen GB.',
    'Manufacturers list capacity in decimal (1 GB = 1,000 MB), but operating systems calculate and display in binary (1 GB = 1,024 MB), so the displayed capacity appears smaller than advertised.': 'Los fabricantes anuncian la capacidad en decimal (1 GB = 1.000 MB), pero el sistema opera en binario (1 GB = 1.024 MB), así que la capacidad mostrada parece menor que la anunciada.',
    'A bit is the smallest unit of information representing 0 or 1, and a byte consists of 8 bits. File sizes are usually shown in bytes, while network speeds are often shown in bits (e.g., Mbps).': 'Un bit es la unidad mínima de información (0 o 1) y un byte son 8 bits. Los archivos se miden en bytes y la velocidad de red suele medirse en bits (por ejemplo, Mbps).',
    'Divide by 1,024 to go to a larger unit and multiply by 1,024 to go to a smaller unit. For example, 2,048 MB divided by 1,024 equals 2 GB.': 'Para pasar a una unidad mayor divide entre 1.024 y para una menor multiplica por 1.024. Por ejemplo, 2.048 MB ÷ 1.024 = 2 GB.',
  },
};

export default esInline;
