/**
 * 카테고리 목록 페이지의 안내 글 — ja / es.
 *
 * CategoryEditorial.tsx 의 ko/en 본문에 대응하는 일본어·스페인어판.
 * 영어 본문을 직역하지 않고, 각 언어 독자가 목록 페이지에서 바로 이해할 수 있게
 * 짧게 새로 썼다(같은 계산기·같은 안내, 다른 문장).
 */
export type EditorialCopy = {
  intro: string[];
  bullets: { title: string; body: string }[];
  tip: string;
  faqs: { q: string; a: string }[];
};

export const CATEGORY_EDITORIAL_EXTRA: Record<string, { ja: EditorialCopy; es: EditorialCopy }> = {
  finance: {
    ja: {
      intro: [
        '金融では、数字の読み違いがそのまま損につながります。金利が0.1%違うだけで30年の住宅ローンの総利息は数十万円変わり、元利均等と元金均等のどちらを選ぶかで毎月の負担と総額も変わります。勘ではなく計算で決めるべき分野です。',
        'SeriesCalcの金融計算機は、ローンの利息と返済予定表、複利・積立のシミュレーション、手取り額、消費税・所得税、そしてDTI・DSRといった審査指標までを1か所にまとめています。入力値はブラウザ内だけで処理され、金額がサーバーに送られることはありません。大きな決断の前に、まず試算してみてください。',
      ],
      bullets: [
        { title: 'ローン・返済', body: 'ローンの利息、元利均等・元金均等、繰上返済手数料、DTI・DSRの計算機で、借りる前に総額を確かめましょう。' },
        { title: '貯蓄・投資', body: '複利、積立、株式の複利、CAGRの計算機で資産の伸びを比べると、商品選びの判断が明確になります。' },
        { title: '給与・税金', body: '手取り額、各種手当、退職金、消費税・所得税の計算機で、税金を引いた実際の金額を確認できます。' },
      ],
      tip: '同じ金利でも、複利の周期（月次か年次か）と税金で結果は変わります。条件をそろえたうえで、税引後の金額で比べてください。',
      faqs: [
        { q: '元利均等と元金均等はどちらが得ですか。', a: '総利息だけを見れば元金均等が少なくなります。ただし当初の返済額が大きいため、初期の資金繰りが厳しい場合は元利均等が現実的です。同じ条件で両方を計算し、総利息と毎月の負担を並べて判断してください。' },
        { q: 'DTIとDSRは何が違いますか。', a: 'DTIは住宅ローンの返済負担を中心に見る指標、DSRはすべての借入の年間返済額を所得と比べる、より広い指標です。基準を超えると借入額が減るため、事前にDSR計算機で確認しておきましょう。' },
        { q: '計算結果が銀行の試算と違うことはありますか。', a: 'あります。優遇金利の条件、繰上返済の手数料、保証料、税の控除などは個別に異なります。計算機は比較と予算づくりに使い、最終的な条件は必ず金融機関の契約内容で確認してください。' },
      ],
    },
    es: {
      intro: [
        'En finanzas, entender mal una cifra se traduce directamente en dinero perdido. Una diferencia de 0,1 puntos en el tipo puede mover miles de euros los intereses de una hipoteca a 30 años, y elegir entre cuota constante y capital constante cambia tanto la carga inicial como el coste total. Son decisiones que piden cálculo, no intuición.',
        'Las calculadoras financieras de SeriesCalc reúnen intereses y cuadros de amortización, simulaciones de interés compuesto y ahorro, salario neto, IVA e impuesto sobre la renta, y ratios de endeudamiento como DTI y DSR. Los datos se procesan en el navegador: ningún importe se envía a un servidor.',
      ],
      bullets: [
        { title: 'Préstamos y amortización', body: 'Comprueba el coste real antes de pedir dinero con las calculadoras de intereses, cuota constante, capital constante, comisión de amortización anticipada, DTI y DSR.' },
        { title: 'Ahorro e inversión', body: 'Compara el crecimiento del patrimonio con las calculadoras de interés compuesto, ahorro programado, reinversión en bolsa y CAGR.' },
        { title: 'Nómina e impuestos', body: 'Consulta el importe neto real con las calculadoras de salario neto, complementos, indemnización, IVA e impuesto sobre la renta.' },
      ],
      tip: 'Con el mismo tipo, la frecuencia de capitalización y los impuestos cambian el resultado: iguala las condiciones y compara siempre importes después de impuestos.',
      faqs: [
        { q: '¿Qué es mejor, cuota constante o capital constante?', a: 'Con capital constante se pagan menos intereses totales, pero las primeras cuotas son más altas. Si el flujo de caja inicial es ajustado, la cuota constante resulta más práctica. Calcula ambas en las mismas condiciones y compara intereses totales con la cuota mensual.' },
        { q: '¿En qué se diferencian DTI y DSR?', a: 'El DTI mira sobre todo la carga de la hipoteca; el DSR compara todos los pagos anuales de deuda con los ingresos, un criterio más amplio. Superar el límite reduce la capacidad de préstamo, así que conviene comprobarlo antes.' },
        { q: '¿Puede diferir del cálculo del banco?', a: 'Sí: las bonificaciones, las comisiones de amortización, los avales y las deducciones varían. Usa las calculadoras para comparar y presupuestar, y confirma las condiciones finales con la entidad.' },
      ],
    },
  },

  conversion: {
    ja: {
      intro: [
        '長さ・重さ・温度・圧力・データ容量の換算を間違えると、設計のミス、買い物の失敗、課題の減点につながります。単位系が混ざる場面では暗算が危険です。海外通販のインチとポンド、料理のカップとオンス、ITのバイトとビットがその例です。',
        'SeriesCalcの変換ツールは、長さ・重さ・体積・温度・速度・エネルギー・電力・圧力・データ容量・タイムゾーン・通貨、そして韓国の衣料品と靴のサイズまでを即座に換算します。よく使う換算はブックマークしておき、紛らわしい単位は各ページの注記で定義を確認してください。',
      ],
      bullets: [
        { title: '日常の換算', body: '料理、海外通販、旅行の準備を、長さ・重さ・温度・体積の変換で間違いなく進められます。' },
        { title: '業務の換算', body: '圧力（MPa・bar・psi）、エネルギー、電力、データ容量の変換で、仕様書の数値を正確に読み取れます。' },
        { title: '暮らしの補助', body: 'タイムゾーン、通貨、韓国の衣料品・靴サイズの変換で、旅行や買い物の計画が立てやすくなります。' },
      ],
      tip: '°Cと°Fのように基準点が違う単位は、掛け算だけでなく足し引きが必要です。各変換ツールの下に表示される式を必ず確認してください。',
      faqs: [
        { q: '1インチは何センチですか。', a: '国際的な定義では1インチは正確に2.54cmです。長さの変換で1と入力すると、他の単位と一緒に確認できます。' },
        { q: 'ポンド（lb）は何キロですか。', a: '1ポンドは約0.4536kgです。小数の桁数に注意しながら換算してください。重さの表示や荷物の制限では丸めが影響します。' },
        { q: '1GBは1,000MBですか、1,024MBですか。', a: '記憶媒体の表示は10進（1,000進、GB）、OSやメモリは2進（1,024進、GiB）を使うことが多いです。データ容量の変換では両方を並べて表示するので、用途に合わせて選べます。' },
      ],
    },
    es: {
      intro: [
        'Convertir mal una longitud, un peso, una temperatura, una presión o un tamaño de datos provoca errores de diseño, compras equivocadas y respuestas incorrectas en un examen. Hacerlo de cabeza es arriesgado cuando se mezclan sistemas: pulgadas y libras en compras del exterior, tazas y onzas en la cocina, bytes y bits en informática.',
        'Los conversores de SeriesCalc traducen al instante longitud, peso, volumen, temperatura, velocidad, energía, potencia, presión, tamaño de datos, zonas horarias, divisas y tallas de ropa y calzado coreanas. Guarda las conversiones frecuentes como favoritos y consulta la nota de cada conversor cuando una unidad sea ambigua.',
      ],
      bullets: [
        { title: 'Conversión diaria', body: 'Cocina, compras en el extranjero y viajes sin errores con los conversores de longitud, peso, temperatura y volumen.' },
        { title: 'Conversión profesional', body: 'Lee fichas técnicas con precisión usando los conversores de presión (MPa, bar, psi), energía, potencia y tamaño de datos.' },
        { title: 'Ayudas para el día a día', body: 'Planifica viajes y compras con los conversores de zonas horarias, divisas y tallas coreanas de ropa y calzado.' },
      ],
      tip: 'Las unidades con distinto punto cero, como °C y °F, necesitan sumas y restas, no solo multiplicar: revisa siempre la fórmula que aparece bajo cada conversor.',
      faqs: [
        { q: '¿Cuántos centímetros tiene una pulgada?', a: 'Según el estándar internacional, una pulgada son exactamente 2,54 cm. Escribe 1 en el conversor de longitud para verlo junto al resto de unidades.' },
        { q: '¿Cómo paso libras (lb) a kilos?', a: 'Una libra equivale a unos 0,4536 kg. Fíjate en los decimales al convertir, porque el redondeo importa en básculas y límites de equipaje.' },
        { q: '¿1 GB son 1.000 MB o 1.024 MB?', a: 'Los fabricantes de almacenamiento usan base 1.000 (GB) y los sistemas operativos y la memoria, base 1.024 (GiB). El conversor de tamaño de datos muestra ambos estándares por separado.' },
      ],
    },
  },

  life: {
    ja: {
      intro: [
        'BMIやカロリー、日付の計算、年齢、記念日までの日数など、日常でよく使う計算を集めました。健康管理の出発点は今の状態を数字で知ること、予定の管理は日付の間隔を正確に数えることから始まります。',
        'SeriesCalcの生活カテゴリは、健康（BMI・カロリー・体脂肪）、日付（カウントダウン・記念日・年齢・日付の差）、買い物（割引・消費税）、便利ツール（QRコード・パスワード・カラー・タイピング）を扱います。結果には目安の表を添えているので、数字の意味まで理解できます。',
      ],
      bullets: [
        { title: '健康', body: 'BMI・カロリー・体脂肪の計算機で、今の状態と目標の摂取量を数字で管理できます。' },
        { title: '日付・時間', body: 'カウントダウン、記念日、年齢、日付の差の計算機で、契約期間やプロジェクトの期間を正確に数えられます。' },
        { title: '生活ツール', body: 'QRコード、パスワード、割引、テキストの比較といった小さな作業をブラウザですぐに片付けられます。' },
      ],
      tip: 'BMIは筋肉量を区別できないため、運動習慣のある人や妊娠中の方はウエスト周囲や体脂肪率と合わせて判断してください。結果の下にある基準表が参考になります。',
      faqs: [
        { q: 'BMIの正常範囲はどこですか。', a: 'WHOでは18.5〜24.9が正常で、アジア基準として18.5〜22.9を使うこともあります。BMI計算機では両方の基準による判定を確認できます。' },
        { q: '年齢はどう計算されますか。', a: '誕生日を迎えたかどうかで数えます。生年月日を入れると、満年齢と数え年を並べて確認できます。' },
        { q: '入力した情報は保存されますか。', a: 'されません。身長や体重などの入力値はブラウザ内だけで処理され、サーバーに送信・保存されません。' },
      ],
    },
    es: {
      intro: [
        'Calculadoras de uso diario: IMC, calorías, cuentas con fechas, edad y días que faltan para una fecha. Cuidar la salud empieza por conocer tus cifras y organizar la agenda, por contar bien los intervalos entre fechas.',
        'La categoría de vida de SeriesCalc cubre salud (IMC, calorías, grasa corporal), fechas (cuenta atrás, aniversarios, edad, diferencia entre fechas), compras (descuentos, impuestos) y herramientas útiles (códigos QR, contraseñas, colores, mecanografía). Cada resultado incluye tablas de referencia para interpretar la cifra.',
      ],
      bullets: [
        { title: 'Salud', body: 'Controla tu estado y tus objetivos de calorías con las calculadoras de IMC, calorías y grasa corporal.' },
        { title: 'Fechas y tiempo', body: 'Cuenta con exactitud plazos de contrato o de proyecto con las calculadoras de cuenta atrás, aniversarios, edad y diferencia de fechas.' },
        { title: 'Herramientas diarias', body: 'Resuelve tareas pequeñas en el navegador: códigos QR, contraseñas, descuentos o comparación de textos.' },
      ],
      tip: 'El IMC no distingue la masa muscular: si entrenas o estás embarazada, valóralo junto con el perímetro de cintura y el porcentaje de grasa. Las tablas bajo cada resultado ayudan a interpretarlo.',
      faqs: [
        { q: '¿Cuál es el rango normal de IMC?', a: 'La OMS considera normal entre 18,5 y 24,9, y los criterios asiáticos suelen usar 18,5 a 22,9. La calculadora muestra la valoración con ambos criterios.' },
        { q: '¿Cómo se calcula la edad?', a: 'Contando si ya ha pasado el cumpleaños. Al introducir la fecha de nacimiento se ven la edad cumplida y la edad tradicional coreana.' },
        { q: '¿Se guardan mis datos?', a: 'No. La altura y el peso se procesan solo en el navegador y no se envían ni almacenan en ningún servidor.' },
      ],
    },
  },

  science: {
    ja: {
      intro: [
        '力・速度・エネルギーのような物理量、モル濃度や希釈のような化学量、式や統計のような数学。式をひとつ間違えれば答えはすべて崩れます。だからこそ、単位まで確かめられる計算機が必要です。',
        'SeriesCalcの科学計算機は、物理（力・速度・運動エネルギー・トルク）、化学（モル濃度・モル質量・溶液の希釈）、数学（分数・パーセント・標準偏差・三角形）を、式と計算手順つきで扱います。宿題の確認、実験データの整理、試験対策に使えます。',
      ],
      bullets: [
        { title: '物理', body: '力（F=ma）、運動エネルギー、速度、トルクの計算機で力学の基本を確かめられます。' },
        { title: '化学', body: 'モル濃度・モル質量・希釈の計算機で、試薬調製や濃度計算のミスを減らせます。' },
        { title: '数学', body: '分数・パーセント・標準偏差・三角形の計算機で、宿題の確認や統計の整理が素早くできます。' },
      ],
      tip: '科学では数字より先に単位があります。kgとg、m/sとkm/hを取り違えていないか、結果を信じる前に必ず確認してください。',
      faqs: [
        { q: 'F = ma の単位はどう扱いますか。', a: '質量をkg、加速度をm/s²で入れると力はニュートン（N）になります。単位を変えた場合は、あらかじめSI単位に直してください。' },
        { q: '計算手順も見られますか。', a: 'はい。式と途中の計算を表示するので、答えだけでなく考え方も確認できます。' },
        { q: '入力したデータは保存されますか。', a: 'されません。すべてブラウザ内で計算され、サーバーには送信されません。' },
      ],
    },
    es: {
      intro: [
        'Magnitudes físicas como fuerza, velocidad o energía, cantidades químicas como molaridad y dilución, y matemáticas como ecuaciones y estadística: una fórmula mal aplicada arruina el resultado. Por eso conviene una calculadora que verifique también las unidades.',
        'Las calculadoras científicas de SeriesCalc cubren física (fuerza, velocidad, energía cinética, par), química (molaridad, masa molar, dilución) y matemáticas (fracciones, porcentajes, desviación estándar, triángulos) con fórmulas y pasos. Sirven para revisar deberes, ordenar datos de laboratorio y preparar exámenes.',
      ],
      bullets: [
        { title: 'Física', body: 'Repasa la mecánica básica con las calculadoras de fuerza (F=ma), energía cinética, velocidad y par.' },
        { title: 'Química', body: 'Reduce errores de preparación y concentración con las calculadoras de molaridad, masa molar y dilución.' },
        { title: 'Matemáticas', body: 'Comprueba ejercicios y resume estadísticas con las calculadoras de fracciones, porcentajes, desviación estándar y triángulos.' },
      ],
      tip: 'En ciencia, las unidades van antes que los números. Antes de fiarte del resultado, comprueba que no has mezclado kg con g ni m/s con km/h.',
      faqs: [
        { q: '¿Qué unidades usa F = ma?', a: 'Con la masa en kg y la aceleración en m/s², la fuerza sale en newtons (N). Si usas otras unidades, conviértelas antes al SI.' },
        { q: '¿Se ven los pasos del cálculo?', a: 'Sí. La calculadora muestra la fórmula y los pasos intermedios, no solo el resultado.' },
        { q: '¿Se guardan los datos introducidos?', a: 'No. Todo se calcula en el navegador y no se envía a ningún servidor.' },
      ],
    },
  },

  engineering: {
    ja: {
      intro: [
        'ポンプ、配管、熱交換器、構造といった工学の計算では、前提と適用範囲を先に理解する必要があります。同じダルシー・ワイスバッハの式でも、層流と乱流では摩擦係数の扱いが変わり、バーローの式は薄肉円筒の前提を外れるとそのまま使えません。数字を信じる前に、適用条件を読んでください。',
        'SeriesCalcの工学計算機は、流体（NPSH・配管摩擦・レイノルズ数・タンク容量）、伝熱（熱伝達・LMTD・露点・湿り空気）、電気（オームの法則・電圧降下・交流電力）、材料と構造（はりのたわみ・応力・座屈・U値）を扱います。各ページの式・例・注意を先に読み、単位系をそろえて使ってください。',
      ],
      bullets: [
        { title: '流体・配管', body: 'NPSH、配管摩擦、タンク容量、ポンプ動力の計算機で、キャビテーションと揚程を早めに確認できます。' },
        { title: '伝熱・空調', body: '熱伝達、LMTD、露点、湿り空気の計算機で、交換器の負荷と結露のリスクを判断できます。' },
        { title: '電気・構造', body: 'オームの法則、電圧降下、はりのたわみ、応力、U値の計算機で、一次設計の確認を素早く行えます。' },
      ],
      tip: '工学の計算機は定常・理想状態を前提にしており、安全率の代わりにはなりません。設計の最終判断は必ず規格と担当技術者の確認で行ってください。',
      faqs: [
        { q: 'NPSHは何のために使いますか。', a: 'ポンプ入口で液体を安定して吸い込めるかを確認する指標です。有効NPSHが必要NPSHを上回らないとキャビテーションが起きます。' },
        { q: '単位系は混ぜてもよいですか。', a: '混ぜずに、メートル法かヤード・ポンド法のどちらかにそろえてください。途中で換算すると誤差の原因になります。' },
        { q: '結果をそのまま設計に使えますか。', a: '一次検討の目安として使い、最終的には規格・社内基準・専門技術者の確認を経てください。' },
      ],
    },
    es: {
      intro: [
        'Los cálculos de ingeniería —bombas, tuberías, intercambiadores, estructuras— exigen entender antes los supuestos y el alcance. La misma ecuación de Darcy-Weisbach trata el factor de fricción de forma distinta en régimen laminar y turbulento, y la fórmula de Barlow no vale tal cual fuera de la hipótesis de pared delgada. Lee los límites antes de fiarte de la cifra.',
        'Las calculadoras de ingeniería de SeriesCalc cubren fluidos (NPSH, fricción en tuberías, número de Reynolds, volumen de tanques), calor (transferencia, LMTD, punto de rocío, psicrometría), electricidad (ley de Ohm, caída de tensión, potencia en alterna) y materiales y estructuras (flecha de vigas, tensiones, pandeo, valores U). Revisa fórmulas, ejemplos y advertencias, y mantén un único sistema de unidades.',
      ],
      bullets: [
        { title: 'Fluidos y tuberías', body: 'Anticipa cavitación y altura de bomba con las calculadoras de NPSH, fricción, volumen de tanque y potencia de bomba.' },
        { title: 'Calor y climatización', body: 'Valora la carga de un intercambiador y el riesgo de condensación con las calculadoras de transferencia, LMTD, punto de rocío y psicrometría.' },
        { title: 'Electricidad y estructura', body: 'Haz comprobaciones rápidas de prediseño con las calculadoras de ley de Ohm, caída de tensión, flecha de viga, tensiones y valor U.' },
      ],
      tip: 'Estas calculadoras suponen condiciones estacionarias e ideales y no sustituyen a los coeficientes de seguridad. La decisión final corresponde a la norma y al técnico responsable.',
      faqs: [
        { q: '¿Para qué sirve el NPSH?', a: 'Indica si la bomba puede aspirar el líquido sin cavitar. Si el NPSH disponible no supera al requerido, aparecen burbujas y daños.' },
        { q: '¿Puedo mezclar sistemas de unidades?', a: 'No conviene: trabaja en métrico o en imperial de principio a fin. Convertir a mitad de cálculo introduce errores.' },
        { q: '¿Sirve el resultado para diseñar directamente?', a: 'Es una referencia para el prediseño; confirma siempre con la normativa, los criterios internos y un técnico competente.' },
      ],
    },
  },

  game: {
    ja: {
      intro: [
        'DPSや期待ダメージ、確率など、遊びと調整のための数字。育成の優先順位を決めるときは、感覚ではなく数字でビルドを比べ、攻略情報の主張も検算してみましょう。',
        'SeriesCalcのゲーム計算機はDPSのシミュレーションと確率計算を扱います。パッチで係数が変わったら入力値を更新するだけで、繰り返しの比較に使えます。',
      ],
      bullets: [
        { title: 'DPS', body: '攻撃力・攻撃速度・会心率を入れて秒間ダメージを比べ、装備の優先順位を決められます。' },
        { title: '確率', body: '強化やガチャの期待値を計算し、課金や周回の計画を立てられます。' },
      ],
      tip: 'ゲームの式はパッチで変わります。最新のパッチノートの係数を確認してから入力してください。',
      faqs: [
        { q: 'どのゲームに使えますか。', a: '攻撃力・攻撃速度・会心の仕組みを持つRPGの多くに対応します。防御式などゲーム固有の要素は、入力前に確認してください。' },
        { q: '実際のプレイと違うことはありますか。', a: 'あります。バフのタイミング、敵の防御、通信の遅延などが影響します。ビルドの相対比較を中心に使ってください。' },
      ],
    },
    es: {
      intro: [
        'Números para jugar y para decidir: DPS, daño esperado, probabilidades. Al ordenar mejoras conviene comparar builds con cifras y comprobar las afirmaciones de una guía en lugar de guiarse por la sensación.',
        'Las calculadoras de juego de SeriesCalc ofrecen simulación de DPS y cálculo de probabilidades. Cuando un parche cambia los coeficientes, basta actualizar los datos para comparar de nuevo.',
      ],
      bullets: [
        { title: 'DPS', body: 'Introduce ataque, velocidad de ataque y crítico para comparar el daño por segundo y priorizar el equipo.' },
        { title: 'Probabilidad', body: 'Calcula el valor esperado de mejoras y gachapones para planificar el gasto y el farmeo.' },
      ],
      tip: 'Las fórmulas cambian con los parches: revisa los coeficientes de las últimas notas antes de calcular.',
      faqs: [
        { q: '¿Para qué juegos sirve la calculadora de DPS?', a: 'Para la mayoría de RPG con ataque, velocidad y crítico. Comprueba antes los factores propios del juego, como la fórmula de defensa.' },
        { q: '¿Puede diferir del juego real?', a: 'Sí: los tiempos de mejora, la defensa del enemigo y la latencia influyen. Úsala para comparar builds.' },
      ],
    },
  },

  others: {
    ja: {
      intro: [
        'どの分類にも収まらないけれど、よく使う実用ツールを集めました。乱数や文字列の生成、QRコード、請求書、サブネットとIPの確認、速度テストなど、必要なときに検索してすぐ使うものが中心です。',
        '生成した値はその場限りです（記録型のツールとは違います）。更新すると消えるので、必要ならすぐコピーするか保存してください。ネットワークの照会結果はおおよその位置と回線の推定で、法的な証拠にはなりません。',
      ],
      bullets: [
        { title: '生成ツール', body: 'テストデータや実用品をすぐ用意できます。乱数、文字列、メール、パスワード、QRコード、請求書など。' },
        { title: 'ネットワーク', body: 'サブネット計算、IP照会、速度テストで、設定と回線の状態を確認できます。' },
      ],
      tip: '生成したパスワードやトークンは、ブラウザを閉じると残りません。必ず安全な場所に保存してください。',
      faqs: [
        { q: '生成したパスワードは安全ですか。', a: 'ブラウザ内の乱数で生成し、サーバーには送信しません。大事なアカウントでは12文字以上で文字種を混ぜてください。' },
        { q: 'IP照会の精度はどのくらいですか。', a: 'IPにもとづく位置とプロバイダーの情報は概算で、VPNやプロキシを使っている場合は実際と異なることがあります。' },
      ],
    },
    es: {
      intro: [
        'Herramientas prácticas que no encajan en ninguna categoría pero se usan a menudo: generadores de números y cadenas, códigos QR, facturas, cálculo de subredes, consulta de IP y tests de velocidad. Buscarlas y usarlas al momento es lo más rápido.',
        'Los valores generados son de un solo uso: al recargar desaparecen, así que cópialos o guárdalos enseguida. Los resultados de consultas de red son estimaciones de ubicación y de línea, no prueba legal.',
      ],
      bullets: [
        { title: 'Generadores', body: 'Prepara datos de prueba y elementos reales al instante: números, cadenas, correos, contraseñas, códigos QR y facturas.' },
        { title: 'Red', body: 'Comprueba configuraciones y estado de la línea con cálculo de subredes, consulta de IP y tests de velocidad.' },
      ],
      tip: 'Guarda las contraseñas y tokens en un lugar seguro tras generarlos: el historial no se conserva al cerrar el navegador.',
      faqs: [
        { q: '¿Son seguras las contraseñas generadas?', a: 'Se crean con aleatoriedad del navegador y no se envían a ningún servidor. Aun así, usa 12 caracteres o más y mezcla tipos en cuentas importantes.' },
        { q: '¿Qué precisión tiene la consulta de IP?', a: 'La ubicación y el proveedor son estimaciones y pueden diferir de la realidad tras una VPN o un proxy.' },
      ],
    },
  },
};
