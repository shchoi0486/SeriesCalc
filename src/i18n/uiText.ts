/**
 * 계산기 화면 안에 영어로 박혀 있는 라벨·문장을 ja·es 로 바꾸는 공용 표.
 *
 * 계산기 컴포넌트는 dict(계산기별 사전)로 대부분의 라벨을 받지만, 패널 제목이나
 * 그래프 축 라벨처럼 코드에 직접 적힌 문자열이 남아 있다. 그런 문자열을
 * 키로 삼아 이 표에서 번역을 찾는다. 표에 없으면 영어 원문을 그대로 쓴다.
 *
 * 사용: const { locale } = useI18n(); ... {uiText(locale, 'Inputs')}
 */
type UiMap = Record<string, string>;

const ja: UiMap = {
  Inputs: '入力',
  Results: '計算結果',
  Calculate: '計算する',
  Convert: '変換する',
  Retry: '再試行',
  Play: '再生',
  Pause: '一時停止',
  'Press Calculate to see results': '「計算する」を押すと結果が表示されます',
  'Counter Flow': '対向流',
  'Parallel Flow': '並流',
  'Radial Flow': '半径流',
  'Mixed Flow': '混流',
  'Axial Flow': '軸流',
  Radial: '半径流',
  Mixed: '混流',
  Axial: '軸流',
  Current: '現在',
  Allowable: '許容',
  Burst: '破壊',
  Range: '温度範囲',
  Approach: 'アプローチ温度',
  'Vena Contracta': '縮流部',
  'Floats on water': '水に浮く',
  'Sinks in water': '水に沈む',
  'Line-to-Line Voltage': '線間電圧',
  'Must be absolute temperature': '絶対温度で入力してください',
  'Position along Heat Exchanger': '熱交換器に沿った位置',
  'Calculations based on Troposphere model (-2km to 11km)':
    '対流圏モデル（-2〜11 km）に基づく計算',
  'Exposure B (Urban/Suburban)': '露出区分B（市街地・郊外）',
  'Exposure C (Open Terrain)': '露出区分C（開けた地形）',
  'Exposure D (Flat, unobstructed)': '露出区分D（平坦で遮蔽物なし）',
  'Hydrotest Stress (St)': '耐圧試験応力 (St)',
  'Required Minimum Thickness (Bottom Course)': '必要最小板厚（最下段）',
  'Cylindrical Shell': '円筒胴',
  'Spherical Shell': '球形胴',
  'Initial State (1)': '初期状態 (1)',
  'Target State (2)': '目標状態 (2)',
  'State 1': '状態 1',
  'State 2': '状態 2',
  'Results (State 2)': '結果（状態 2）',
  'Layer 1': '層 1',
  'Layer 2': '層 2',
  Inside: '内側',
  Outside: '外側',
  'Point 1': '地点 1',
  'Point 2': '地点 2',
  LOAD: '負荷',
  Valve: 'バルブ',
  'Wave (a)': '圧力波 (a)',
  'Flow: Out of screen': '流れ：画面手前方向',
  'Subcritical Flow (No Jump)': '常流（跳水なし）',
  'This is the ADDED pressure on top of the static pressure.':
    '静圧に上乗せされる圧力です。',
  Temperature: '温度',
  'Particle Size (dp)': '粒子径 (dp)',
  'Efficiency (%)': '効率 (%)',
  'Specific Gravity (SG)': '比重 (SG)',
  'Life (L10h, hours)': '寿命 (L10h, 時間)',
  'Heat Flux (Q)': '熱流束 (Q)',
  'Wetted Perimeter (P)': '潤辺 (P)',
  'Area (A)': '面積 (A)',
  'Flow (V)': '流速 (V)',
  'Length (L)': '長さ (L)',
  'Time (t)': '時間 (t)',
  'Voltage (Vc)': '電圧 (Vc)',
  'Distance (r)': '距離 (r)',
  'SPL (dB)': '音圧レベル (dB)',
  'Invalid temperature differences. Ensure Hot > Cold at all points.':
    '温度差が成り立ちません。すべての点で高温側が低温側より高いことを確認してください。',
  'LMTD Calculator': 'LMTD 計算機',
  'Calculate the Logarithmic Mean Temperature Difference for heat exchangers.':
    '熱交換器の対数平均温度差（LMTD）を計算します。',
  'Heat Conduction Calculator': '熱伝導 計算機',
  'Calculate the rate of heat transfer through a material.':
    '材料を通過する熱の移動量を計算します。',
  'Ideal Gas Law Calculator': '理想気体の状態方程式 計算機',
  'Solve for pressure, volume, moles, or temperature using the ideal gas law.':
    '理想気体の状態方程式（PV = nRT）で圧力・体積・物質量・温度の関係を解きます。',
  'Gear Ratio Calculator':
    '歯車比 計算機',
  'Calculate the gear ratio, output speed, and output torque of a simple gear train.':
    '単純な歯車列の歯車比・出力回転数・出力トルクを計算します。',
  'Hydraulic Jump Calculator':
    '跳水 計算機',
  'Calculate sequent depth and energy loss in an open channel hydraulic jump.':
    '開水路の跳水における共役水深とエネルギー損失を計算します。',
  'ISO 1127 Stainless Steel Tube':
    'ISO 1127 ステンレス管',
  'Calculate weight and dimensions of stainless steel tubes according to ISO 1127.':
    'ISO 1127 に基づくステンレス鋼管の質量と寸法を計算します。',
  'ISO 2533 Standard Atmosphere':
    'ISO 2533 標準大気',
  'Calculate atmospheric properties at various altitudes based on the ISO 2533 standard model.':
    'ISO 2533 の標準大気モデルで、各高度の大気特性を計算します。',
  'Free Fall Calculator': '自由落下 計算機',
  'Calculate final velocity and distance from initial velocity and fall time.':
    '初速度と落下時間から最終速度と落下距離を計算します。',
  'A voltage drop of less than 3% to 5% is generally recommended for optimal performance.':
    '電圧降下は一般的に3〜5%以内に抑えることが推奨されます。',
  'Calculations are based on Standard Atmospheric Pressure (101.325 kPa / 14.696 psi) at sea level.':
    '計算は海面の標準大気圧（101.325 kPa / 14.696 psi）を前提としています。',
  'Particles larger than': '粒径',
  'are collected with >50% efficiency.': 'µm 以上の粒子は50%以上の効率で捕集されます。',
  'Note: 1 µF = 0.000001 F': 'メモ：1 µF = 0.000001 F',
  'Typical for water in steel pipe: ~1200 m/s or ~4000 ft/s':
    '鋼管の水では約 1,200 m/s（約 4,000 ft/s）が目安です。',
  'Typical value is ~0.61 for standard orifice plates.':
    '標準的なオリフィス板では約0.61が目安です。',
  'Max of td, tt, and nominal minimum based on diameter':
    'td・tt・直径に応じた公称最小板厚のうち最大値',
  'Rates updated': '基準レートの更新',
  'mid-market (fees excluded)': '仲値（手数料別）',
  'Calculated with built-in reference rates (live lookup unavailable). Check your bank’s rate before transacting.':
    '内蔵の基準レートで計算しています（リアルタイム取得は不可）。取引前に銀行の適用レートを確認してください。',
  'Loading image...': '画像を読み込み中…',
  'Loading 3D model...': '3Dモデルを読み込み中…',
};

const es: UiMap = {
  Inputs: 'Entrada',
  Results: 'Resultado',
  Calculate: 'Calcular',
  Convert: 'Convertir',
  Retry: 'Reintentar',
  Play: 'Reproducir',
  Pause: 'Pausa',
  'Press Calculate to see results': 'Pulsa «Calcular» para ver el resultado',
  'Counter Flow': 'Flujo en contracorriente',
  'Parallel Flow': 'Flujo en paralelo',
  'Radial Flow': 'Flujo radial',
  'Mixed Flow': 'Flujo mixto',
  'Axial Flow': 'Flujo axial',
  Radial: 'Radial',
  Mixed: 'Mixto',
  Axial: 'Axial',
  Current: 'Actual',
  Allowable: 'Admisible',
  Burst: 'Rotura',
  Range: 'Salto térmico',
  Approach: 'Aproximación',
  'Vena Contracta': 'Vena contracta',
  'Floats on water': 'Flota en el agua',
  'Sinks in water': 'Se hunde en el agua',
  'Line-to-Line Voltage': 'Tensión entre fases',
  'Must be absolute temperature': 'Introduce la temperatura absoluta',
  'Position along Heat Exchanger': 'Posición a lo largo del intercambiador',
  'Calculations based on Troposphere model (-2km to 11km)':
    'Cálculo con el modelo de la troposfera (-2 a 11 km)',
  'Exposure B (Urban/Suburban)': 'Exposición B (urbana o suburbana)',
  'Exposure C (Open Terrain)': 'Exposición C (terreno abierto)',
  'Exposure D (Flat, unobstructed)': 'Exposición D (plano y despejado)',
  'Hydrotest Stress (St)': 'Tensión de prueba hidrostática (St)',
  'Required Minimum Thickness (Bottom Course)': 'Espesor mínimo requerido (virola inferior)',
  'Cylindrical Shell': 'Cuerpo cilíndrico',
  'Spherical Shell': 'Cuerpo esférico',
  'Initial State (1)': 'Estado inicial (1)',
  'Target State (2)': 'Estado objetivo (2)',
  'State 1': 'Estado 1',
  'State 2': 'Estado 2',
  'Results (State 2)': 'Resultado (estado 2)',
  'Layer 1': 'Capa 1',
  'Layer 2': 'Capa 2',
  Inside: 'Interior',
  Outside: 'Exterior',
  'Point 1': 'Punto 1',
  'Point 2': 'Punto 2',
  LOAD: 'Carga',
  Valve: 'Válvula',
  'Wave (a)': 'Onda de presión (a)',
  'Flow: Out of screen': 'Flujo: hacia fuera de la pantalla',
  'Subcritical Flow (No Jump)': 'Flujo subcrítico (sin resalto)',
  'This is the ADDED pressure on top of the static pressure.':
    'Es la presión que se suma a la presión estática.',
  Temperature: 'Temperatura',
  'Particle Size (dp)': 'Tamaño de partícula (dp)',
  'Efficiency (%)': 'Eficiencia (%)',
  'Specific Gravity (SG)': 'Gravedad específica (SG)',
  'Life (L10h, hours)': 'Vida útil (L10h, horas)',
  'Heat Flux (Q)': 'Flujo de calor (Q)',
  'Wetted Perimeter (P)': 'Perímetro mojado (P)',
  'Area (A)': 'Área (A)',
  'Flow (V)': 'Caudal (V)',
  'Length (L)': 'Longitud (L)',
  'Time (t)': 'Tiempo (t)',
  'Voltage (Vc)': 'Tensión (Vc)',
  'Distance (r)': 'Distancia (r)',
  'SPL (dB)': 'Nivel de presión sonora (dB)',
  'Invalid temperature differences. Ensure Hot > Cold at all points.':
    'Diferencias de temperatura no válidas: el fluido caliente debe estar más caliente en todos los puntos.',
  'LMTD Calculator': 'Calculadora LMTD',
  'Calculate the Logarithmic Mean Temperature Difference for heat exchangers.':
    'Calcula la diferencia de temperatura media logarítmica de un intercambiador de calor.',
  'Heat Conduction Calculator': 'Calculadora de conducción de calor',
  'Calculate the rate of heat transfer through a material.':
    'Calcula el flujo de calor que atraviesa un material.',
  'Ideal Gas Law Calculator': 'Calculadora de gases ideales',
  'Solve for pressure, volume, moles, or temperature using the ideal gas law.':
    'Resuelve presión, volumen, moles o temperatura con la ley de los gases ideales.',
  'Gear Ratio Calculator':
    'Calculadora de engranajes',
  'Calculate the gear ratio, output speed, and output torque of a simple gear train.':
    'Calcula la relación de transmisión, la velocidad y el par de salida de un tren simple.',
  'Hydraulic Jump Calculator':
    'Calculadora de resalto hidráulico',
  'Calculate sequent depth and energy loss in an open channel hydraulic jump.':
    'Calcula la profundidad conjugada y la pérdida de energía de un resalto hidráulico.',
  'ISO 1127 Stainless Steel Tube':
    'Tubo inoxidable ISO 1127',
  'Calculate weight and dimensions of stainless steel tubes according to ISO 1127.':
    'Calcula el peso y las dimensiones de tubos de acero inoxidable según ISO 1127.',
  'ISO 2533 Standard Atmosphere':
    'Atmósfera estándar ISO 2533',
  'Calculate atmospheric properties at various altitudes based on the ISO 2533 standard model.':
    'Calcula las propiedades atmosféricas a distintas altitudes con el modelo ISO 2533.',
  'Free Fall Calculator': 'Calculadora de caída libre',
  'Calculate final velocity and distance from initial velocity and fall time.':
    'Calcula la velocidad final y la distancia a partir de la velocidad inicial y el tiempo de caída.',
  'A voltage drop of less than 3% to 5% is generally recommended for optimal performance.':
    'Se recomienda una caída de tensión inferior al 3-5 % para un funcionamiento óptimo.',
  'Calculations are based on Standard Atmospheric Pressure (101.325 kPa / 14.696 psi) at sea level.':
    'Los cálculos suponen la presión atmosférica estándar a nivel del mar (101,325 kPa / 14,696 psi).',
  'Particles larger than': 'Partículas mayores de',
  'are collected with >50% efficiency.': 'µm se capturan con una eficiencia superior al 50 %.',
  'Note: 1 µF = 0.000001 F': 'Nota: 1 µF = 0,000001 F',
  'Typical for water in steel pipe: ~1200 m/s or ~4000 ft/s':
    'Valor típico para agua en tubería de acero: ~1.200 m/s (unos 4.000 ft/s).',
  'Typical value is ~0.61 for standard orifice plates.':
    'El valor típico es de unos 0,61 en diafragmas estándar.',
  'Max of td, tt, and nominal minimum based on diameter':
    'El mayor de td, tt y el mínimo nominal según el diámetro',
  'Rates updated': 'Tipos actualizados',
  'mid-market (fees excluded)': 'tipo medio (sin comisiones)',
  'Calculated with built-in reference rates (live lookup unavailable). Check your bank’s rate before transacting.':
    'Se ha calculado con tipos de referencia internos (sin consulta en tiempo real). Comprueba el tipo de tu banco antes de operar.',
  'Loading image...': 'Cargando imagen…',
  'Loading 3D model...': 'Cargando modelo 3D…',
};

const MAPS: Record<string, UiMap> = { ja, es };

/** ja·es 화면에 보일 문자열. 번역이 없으면 영어 원문. */
export function uiText(locale: string, en: string): string {
  if (locale !== 'ja' && locale !== 'es') return en;
  return MAPS[locale]?.[en] ?? en;
}
