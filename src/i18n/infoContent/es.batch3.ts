import type { InfoContent } from './types';

/** es 본문 — 3차 배치. 해당 언어 독자를 위해 새로 쓴 요약.
 *  1·2차 배치와 합쳐서 쓴다. */
export const esContentBatch3: InfoContent = {
  'ac-power': {
    description: '<p>Calculadora que obtiene las potencias activa, reactiva y aparente de un circuito de alterna a partir de la tensión, la corriente y el ángulo de fase. También muestra el factor de potencia, así que se ve de un vistazo qué parte de la capacidad se convierte en trabajo útil.</p><p>Sirve para dimensionar motores y transformadores o para valorar la mejora del factor de potencia en la factura eléctrica.</p>',
    formula: '<h3>Fórmula</h3><p><strong>S = V × I</strong> (potencia aparente en VA)<br><strong>P = S × cos θ</strong> (activa, W)<br><strong>Q = S × sin θ</strong> (reactiva, VAR)</p><p>Ejemplo: monofásico de 200 V, 10 A y 30° de desfase da S = 2.000 VA, P ≈ 1.732 W, Q = 1.000 VAR y factor 0,866.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Trifásico:</strong> la potencia aparente es √3 × V × I usando la tensión entre fases.</li><li><strong>Factor bajo:</strong> con poco factor de potencia la corriente sube y aumentan las pérdidas y el término de potencia.</li><li><strong>Inductivo o capacitivo:</strong> el signo del ángulo indica si el factor es inductivo o capacitivo; los condensadores lo corrigen.</li></ul>',
    faq: [
      {
        q: '¿Qué diferencia hay entre potencia aparente y activa?',
        a: 'La aparente es el producto de tensión y corriente y mide la capacidad que ocupa la instalación; la activa es la parte que realiza trabajo, y la diferencia es la reactiva.',
      },
      {
        q: '¿Hasta qué valor conviene corregir el factor?',
        a: 'Lo habitual es superar 0,9. Pasarse puede producir factor capacitivo, con sobretensiones y resonancias.',
      },
    ],
  },
  'api-650-tank': {
    description: '<p>Calculadora del espesor requerido en el cuerpo de un tanque de almacenamiento con el método de un pie de API 650. Muestra tanto la condición de diseño como la de prueba hidrostática, así que se ve cuál gobierna.</p><p>Sirve para una primera definición de espesores o para comprobar la resistencia de un tanque existente.</p>',
    formula: '<h3>Fórmula</h3><p><strong>t_d = (4,9 × D × (H − 0,3) × G) ÷ S_d + CA</strong><br><strong>t_t = (4,9 × D × (H − 0,3)) ÷ S_t</strong></p><p>Ejemplo: D = 10 m, H = 8 m, G = 1,0 y S_d = 160 MPa dan t_d ≈ 2,4 mm + CA.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Suma siempre la corrosión:</strong> según el producto, prevé entre 1 y 3 mm de sobreespesor.</li><li><strong>Mínimo normativo:</strong> si el cálculo da menos que el mínimo del código, se adopta el mínimo.</li><li><strong>Límites del método:</strong> el método de un pie vale para alturas moderadas (hasta unos 15 m).</li></ul>',
    faq: [
      {
        q: '¿Qué espesor se adopta, el de diseño o el de prueba?',
        a: 'Se calculan ambos y se toma el mayor. En muchos casos manda el de la prueba hidrostática.',
      },
      {
        q: '¿Qué valor pongo en G?',
        a: 'La densidad del líquido respecto al agua: 1,0 para agua y alrededor de 0,8 para aceites.',
      },
    ],
  },
  'api-gravity': {
    description: '<p>Calculadora que convierte la gravedad API de un producto petrolífero a densidad relativa y a densidad en kg/m³ o lb/gal, e indica si el crudo es ligero, medio o pesado.</p><p>Resulta útil al recibir producto en tanques o al comparar especificaciones internacionales con datos locales.</p>',
    formula: '<h3>Fórmula</h3><p><strong>SG = 141,5 ÷ (131,5 + API)</strong><br><strong>API = 141,5 ÷ SG − 131,5</strong></p><p>Ejemplo: un crudo de 30 °API tiene SG ≈ 0,876 y una densidad de unos 876 kg/m³. Cuanto mayor es la API, más ligero es el producto; por debajo de 10 se hunde en agua.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Depende de la temperatura:</strong> la API se referencia a 15,6 ℃ (60 °F); corrige si mediste en caliente.</li><li><strong>Clasificación:</strong> más de 30 es crudo ligero, entre 22,3 y 30 medio, y menos de 22,3 pesado.</li><li><strong>Más pesado que el agua:</strong> por debajo de 10 °API el líquido se va al fondo.</li></ul>',
    faq: [
      {
        q: '¿En qué se diferencia de la densidad relativa?',
        a: 'Ambas comparan con el agua, pero la escala API se define al revés para que los líquidos ligeros tengan valores más altos.',
      },
      {
        q: '¿Qué unidad de densidad uso?',
        a: 'En unidades SI, kg/m³; en especificaciones estadounidenses, lb/gal. La calculadora muestra ambas.',
      },
    ],
  },
  'asce7-wind-load': {
    description: '<p>Calculadora de la presión de velocidad q_z, base del cálculo de cargas de viento en la norma estadounidense ASCE 7-16. Con la velocidad básica, la categoría de exposición y la altura se obtiene también el coeficiente K_z.</p><p>Se usa en proyectos con normativa de EE. UU. o para una primera estimación de la presión de viento en obra internacional.</p>',
    formula: '<h3>Fórmula</h3><p><strong>q_z = 0,613 × K_z × K_zt × K_d × V²</strong> (q_z en N/m², V en m/s)</p><p>Ejemplo: V = 45 m/s, K_z = 1,0, K_zt = 1,0 y K_d = 0,85 dan q_z ≈ 1.055 N/m².</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Elige bien la exposición:</strong> B urbana, C terreno abierto y D plano y despejado cambian mucho K_z.</li><li><strong>Aumenta con la altura:</strong> K_z crece con una potencia de la altura, así que en edificios altos la presión sube.</li><li><strong>Unidades:</strong> la fórmula está en SI (m/s); con mph el coeficiente es distinto.</li></ul>',
    faq: [
      {
        q: '¿Qué valor tomo para K_zt?',
        a: '1,0 en terreno plano. Solo en colinas, crestas o escarpes se toma el valor de las figuras de la norma.',
      },
      {
        q: '¿Cómo paso de q_z a la fuerza?',
        a: 'Multiplica q_z por el factor de ráfaga y el coeficiente de presión (p = q × G × Cp). Esta calculadora llega hasta la presión de velocidad.',
      },
    ],
  },
  'asme-b313': {
    description: '<p>Calculadora que aplica la ecuación de presión interna de ASME B31.3 para obtener el espesor requerido o la presión admisible de una tubería. Tiene en cuenta la eficiencia de junta y la tolerancia de fabricación.</p><p>Sirve para definir espesores de compra o para comprobar la presión de servicio de una línea existente.</p>',
    formula: '<h3>Fórmula</h3><p><strong>t = (P × D) ÷ (2 × (S × E + P × Y))</strong><br><strong>P = (2 × t × S × E) ÷ (D − 2 × t × Y)</strong></p><p>Ejemplo: P = 1 MPa, D = 114,3 mm, S = 130 MPa, E = 1,0 e Y = 0,4 dan t ≈ 0,44 mm. A ese valor se le suman corrosión y tolerancia.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>No olvides la tolerancia:</strong> el espesor comercial tiene tolerancia negativa, así que se mayoriza el requerido.</li><li><strong>Y depende de la temperatura:</strong> consulta la tabla del código según material y temperatura.</li><li><strong>E según la junta:</strong> tubo sin soldadura usa 1,0; las juntas soldadas bajan según el grado de inspección.</li></ul>',
    faq: [
      {
        q: '¿Puedo calcular el espesor o la presión?',
        a: 'Ambos. Al cambiar la magnitud a calcular, los campos de entrada se ajustan automáticamente.',
      },
      {
        q: '¿Dónde se añade la corrosión?',
        a: 'El espesor comercial se obtiene sumando el sobreespesor de corrosión al espesor requerido que da el cálculo.',
      },
    ],
  },
  'asme-section-viii': {
    description: '<p>Calculadora del espesor requerido en cuerpos cilíndricos y esféricos sometidos a presión interna, con las fórmulas de ASME Sección VIII División 1.</p><p>Útil para una estimación inicial del espesor o para comprobar si las condiciones de diseño son razonables.</p>',
    formula: '<h3>Fórmula</h3><p>Cilindro: <strong>t = (P × R) ÷ (S × E − 0,6 × P)</strong><br>Esfera: <strong>t = (P × R) ÷ (2 × S × E − 0,2 × P)</strong></p><p>Ejemplo: P = 1 MPa, R = 500 mm, S = 138 MPa y E = 1,0 en un cilindro dan t ≈ 3,6 mm; la esfera equivalente necesitaría unos 1,8 mm.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>La esfera ahorra espesor:</strong> con la misma presión y radio necesita aproximadamente la mitad.</li><li><strong>Eficiencia de junta:</strong> el grado de radiografiado de la soldadura cambia E y afecta directamente al espesor.</li><li><strong>Corrosión:</strong> este cálculo es resistencia pura; añade el sobreespesor de corrosión.</li></ul>',
    faq: [
      {
        q: '¿Por qué cambia tanto el espesor con la forma?',
        a: 'En el cilindro la tensión circunferencial concentra el esfuerzo, así que necesita más pared que la esfera para la misma presión.',
      },
      {
        q: '¿Influye la longitud del cuerpo?',
        a: 'No en el cálculo por presión interna. La longitud se trata aparte, en el análisis de pandeo y soportes.',
      },
    ],
  },
  'barlows-formula': {
    description: '<p>Calculadora que obtiene la presión de fluencia, la de rotura y la admisible de una tubería a partir del diámetro exterior, el espesor y la resistencia del material, aplicando factores de diseño, junta y temperatura.</p><p>Sirve para una primera comprobación de la especificación de la tubería y de su margen frente a la presión de servicio.</p>',
    formula: '<h3>Fórmula</h3><p><strong>P_y = (2 × S_y × t) ÷ D_o</strong> (fluencia)<br><strong>P_t = (2 × S_t × t) ÷ D_o</strong> (rotura)<br><strong>P_a = (2 × S_y × F_d × F_e × F_t × t) ÷ D_o</strong> (admisible)</p><p>Ejemplo: D_o = 114,3 mm, t = 6 mm y S_y = 235 MPa dan P_y ≈ 24,7 MPa; con un factor de diseño 0,5 la admisible ronda 12 MPa.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Pared delgada:</strong> Barlow supone t ÷ D_o pequeño; en pared gruesa el error crece.</li><li><strong>Factor de junta:</strong> F_e refleja la menor resistencia de la soldadura.</li><li><strong>Temperatura:</strong> a alta temperatura baja la resistencia, y F_t lo corrige.</li></ul>',
    faq: [
      {
        q: '¿Qué diferencia hay entre admisible y rotura?',
        a: 'La admisible incluye el margen de seguridad para servicio continuo; la de rotura es la presión teórica a la que el material falla.',
      },
      {
        q: '¿Qué factor de diseño uso?',
        a: 'Depende de la norma y el servicio; en tubería general se manejan coeficientes de seguridad de 1,5 a 4. Sigue lo que indique el código aplicable.',
      },
    ],
  },
  'beam-deflection': {
    description: '<p>Calculadora de la flecha máxima en el extremo de una viga en voladizo sometida a una carga puntual. Con la carga, la longitud, el módulo elástico y el momento de inercia se obtiene la deformación.</p><p>Sirve para comprobar la rigidez de piezas mecánicas o de estructuras provisionales frente a un límite de flecha.</p>',
    formula: '<h3>Fórmula</h3><p><strong>δ = (P × L³) ÷ (3 × E × I)</strong></p><p>Ejemplo: P = 1 kN, L = 2 m, E = 200 GPa e I = 1.000 cm⁴ dan δ ≈ 0,013 m (13 mm).</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>La longitud al cubo:</strong> duplicar la longitud multiplica la flecha por 8; acortar el vano es lo más eficaz.</li><li><strong>Sube el canto:</strong> aumentar el momento de inercia con una sección más alta rinde mucho.</li><li><strong>Límites habituales:</strong> en estructura se admite del orden de L/300 a L/500.</li></ul>',
    faq: [
      {
        q: '¿Vale la misma fórmula para una viga apoyada?',
        a: 'No. Con apoyos en ambos extremos y carga centrada, δ = P × L³ ÷ (48 × E × I), unas 16 veces menor.',
      },
      {
        q: '¿Incluye la deformación por cortante?',
        a: 'No, solo la flexión. En vigas cortas y altas el cortante puede dejar de ser despreciable.',
      },
    ],
  },
  'bearing-life': {
    description: '<p>Calculadora que aplica la ecuación de vida nominal ISO 281 para saber cuánto dura un rodamiento, tanto en revoluciones como en horas. Permite cambiar entre bolas y rodillos mediante el exponente.</p><p>Ayuda a planificar el mantenimiento y a decidir si conviene un rodamiento mayor.</p>',
    formula: '<h3>Fórmula</h3><p><strong>L10 = (C ÷ P)<sup>p</sup></strong> (millones de revoluciones)<br><strong>L10h = 10⁶ × L10 ÷ (60 × N)</strong> (horas)</p><p>Ejemplo: C = 30 kN, P = 5 kN y N = 1.500 rpm en un rodamiento de bolas dan L10 = 6³ = 216 millones de revoluciones y unas 2.400 horas.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>La carga manda:</strong> duplicar la carga reduce la vida a unas 1/8 en rodamientos de bolas.</li><li><strong>Lubricación y limpieza:</strong> el L10 supone condiciones ideales; sin lubricación adecuada la vida real baja.</li><li><strong>Objetivos típicos:</strong> en máquinas de servicio continuo se manejan 20.000 a 40.000 horas.</li></ul>',
    faq: [
      {
        q: '¿Qué significa L10 exactamente?',
        a: 'Que el 90% de un grupo de rodamientos idénticos completa esa vida sin fatiga; el otro 10% falla antes.',
      },
      {
        q: '¿Por qué la vida real es menor?',
        a: 'Por montaje, lubricación insuficiente, contaminación o desequilibrio. L10 es un valor teórico de referencia.',
      },
    ],
  },
  bernoulli: {
    description: '<p>Calculadora que resuelve la relación entre presión, velocidad y altura en dos puntos de una misma línea de corriente. Con las condiciones del punto 1 y la presión y la altura del punto 2 se obtiene la velocidad en el punto 2.</p><p>Sirve para estimar el caudal en un venturi o una boquilla, el cambio de presión en un estrechamiento o la velocidad de salida de un depósito.</p>',
    formula: '<h3>Fórmula</h3><p><strong>P₁ + ½ρv₁² + ρgh₁ = P₂ + ½ρv₂² + ρgh₂</strong></p><p>Despejando v₂: <strong>v₂ = √(2 × [(P₁ − P₂) ÷ ρ + ½v₁² + g(h₁ − h₂)])</strong></p><p>Ejemplo: una salida 5 m por debajo de la superficie libre (P₁ = P₂ = presión atmosférica, v₁ ≈ 0) da v₂ = √(2 × 9,81 × 5) ≈ 9,9 m/s.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Sin fricción:</strong> en una instalación real resta la pérdida de carga del resultado.</li><li><strong>Misma referencia de presión:</strong> no mezcles presión manométrica y absoluta.</li><li><strong>Fija la cota cero:</strong> tomar uno de los puntos como 0 m simplifica el cálculo.</li></ul>',
    faq: [
      {
        q: '¿Para qué tipo de flujo sirve?',
        a: 'Para flujo estacionario, incompresible y con poca influencia de la viscosidad. En gases se puede usar si la velocidad es muy inferior a la del sonido.',
      },
      {
        q: '¿Por qué el resultado sale negativo?',
        a: 'Significa que con esos datos esa velocidad no es posible (la diferencia de presión o de altura es demasiado grande). Revisa los valores y la cota.',
      },
    ],
  },
  'carnot-efficiency': {
    description: '<p>Calculadora del rendimiento máximo teórico del ciclo de Carnot a partir de las temperaturas de los dos focos, aplicando η = 1 − T_C/T_H en kelvin.</p><p>Sirve de referencia al evaluar motores o plantas de potencia: indica hasta dónde podría acercarse el rendimiento real.</p>',
    formula: '<h3>Fórmula</h3><p><strong>η = 1 − (T_C ÷ T_H)</strong> (temperaturas absolutas en K)</p><p>Ejemplo: 600 K y 300 K dan η = 1 − 300 ÷ 600 = 0,5 (50 %).<br>Bajando el foco frío a 273 K el rendimiento sube al 54,5 %.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Usa kelvin:</strong> con grados Celsius el resultado no es válido (T[K] = t[℃] + 273,15).</li><li><strong>Subir el foco caliente rinde más:</strong> cambia más la relación que bajar el frío.</li><li><strong>Nunca se alcanza:</strong> por rozamiento y pérdidas, el rendimiento real siempre es menor.</li></ul>',
    faq: [
      {
        q: '¿Puede llegar al 100 %?',
        a: 'Solo si el foco frío estuviera en el cero absoluto, algo imposible. Por eso el rendimiento de Carnot siempre es menor que 100 %.',
      },
      {
        q: '¿Sirve para una bomba de calor?',
        a: 'El principio es el mismo, pero una bomba de calor se evalúa con el COP: COP = T_H ÷ (T_H − T_C).',
      },
    ],
  },
  centrifuge: {
    description: '<p>Calculadora de la fuerza centrífuga relativa (RCF, en ×g) a partir del radio del rotor y las revoluciones por minuto. Permite convertir una condición publicada en g a las rpm de tu equipo.</p><p>Es la forma de reproducir protocolos de separación de células o proteínas entre centrífugas distintas.</p>',
    formula: '<h3>Fórmula</h3><p><strong>RCF = 1,118 × 10⁻⁵ × r × N²</strong> (r en cm, N en rpm)</p><p>Ejemplo: un rotor de 10 cm a 5.000 rpm genera RCF ≈ 2.795 ×g.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Mide desde el eje:</strong> usa la posición del tubo, normalmente el radio máximo.</li><li><strong>Registra en g:</strong> si el protocolo va en g, se reproduce igual con otro equipo.</li><li><strong>Al cuadrado:</strong> duplicar las rpm multiplica por cuatro la fuerza.</li></ul>',
    faq: [
      {
        q: '¿Qué diferencia hay entre RCF y rpm?',
        a: 'Las rpm son las vueltas por minuto; la RCF expresa la fuerza real como múltiplo de la gravedad. Con las mismas rpm, un rotor mayor da más RCF.',
      },
      {
        q: '¿Para qué sirve la velocidad angular?',
        a: 'Se usa en cálculos físicos: ω = 2πN ÷ 60 rad/s, y RCF = ω² × r ÷ g.',
      },
    ],
  },
  'cooling-tower': {
    description: '<p>Calculadora que obtiene el salto térmico, la aproximación y la eficacia de una torre de refrigeración con las temperaturas de entrada y salida del agua y el bulbo húmedo del aire.</p><p>Permite valorar cuánto se acerca la torre a su límite teórico y diagnosticar falta de refrigeración en verano.</p>',
    formula: '<h3>Fórmula</h3><p><strong>Salto = T_hw − T_cw</strong><br><strong>Aproximación = T_cw − T_wb</strong><br><strong>Eficacia = salto ÷ (salto + aproximación) × 100 %</strong></p><p>Ejemplo: de 37 ℃ a 32 ℃ con bulbo húmedo de 27 ℃ da salto 5 ℃, aproximación 5 ℃ y eficacia del 50 %.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Aproximación de 3 a 5 ℃:</strong> bajarla más exige una torre mayor.</li><li><strong>El verano reduce la capacidad:</strong> con bulbo húmedo alto sube la temperatura mínima alcanzable.</li><li><strong>Caudal y aire:</strong> si falta salto térmico, revisa el equilibrio entre agua circulante y ventilación.</li></ul>',
    faq: [
      {
        q: '¿Se puede enfriar por debajo del bulbo húmedo?',
        a: 'No. Por el propio principio de evaporación, la aproximación tiende a cero pero nunca lo alcanza.',
      },
      {
        q: '¿Qué revisar si la eficacia es baja?',
        a: 'Filtros sucios, reparto desigual del agua, ventiladores con poca capacidad o exceso de caudal.',
      },
    ],
  },
  'cyclone-efficiency': {
    description: '<p>Calculadora del tamaño de corte d50 de un ciclón (el diámetro del que se captura el 50%) con el modelo de Lapple, que también informa de las vueltas efectivas del gas.</p><p>Sirve para evaluar la capacidad de un separador o para dimensionar un ciclón según el tamaño de partícula del polvo.</p>',
    formula: '<h3>Fórmula</h3><p><strong>Ne ≈ 1 ÷ [1 − (W ÷ D)]</strong> (vueltas efectivas según la relación ancho/diámetro)</p><p><strong>d50 = √[ 9 × μ × W ÷ (2 × π × Ne × Vi × (ρp − ρg)) ]</strong></p><p>Ejemplo: D = 0,3 m, W = 0,06 m, Vi = 15 m/s, μ = 1,8×10⁻⁵ Pa·s y ρp = 2.000 kg/m³ dan un d50 de unos 2-3 μm.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Más velocidad, mejor corte:</strong> pero la pérdida de carga crece con el cuadrado de la velocidad.</li><li><strong>Ciclones pequeños en paralelo:</strong> con el mismo caudal mejoran la separación.</li><li><strong>d50 es el punto del 50%:</strong> parte de las partículas menores también se captura.</li></ul>',
    faq: [
      {
        q: '¿Qué es exactamente el d50?',
        a: 'El diámetro para el que la mitad de las partículas se separa y la otra mitad pasa. Es el valor que resume el rendimiento del ciclón.',
      },
      {
        q: '¿Por qué no coincide con la medición?',
        a: 'El modelo de Lapple es idealizado: no considera aglomeración, reentrada de polvo ni distribución irregular en la entrada.',
      },
    ],
  },
  'din-10220-pipe': {
    description: '<p>Calculadora que obtiene la presión de rotura y la presión admisible de un tubo de acero a partir de las dimensiones de DIN EN 10220 y la calidad del material (por ejemplo St 37.0/S235), con el coeficiente de seguridad que elijas.</p><p>Útil al trabajar con normativa europea de tubería o al comprobar la presión de una línea existente.</p>',
    formula: '<h3>Fórmula</h3><p><strong>P_b = (2 × S × t) ÷ D</strong> (S: resistencia a la tracción del material)<br><strong>P_allow = P_b ÷ FS</strong></p><p>Ejemplo: diámetro exterior 88,9 mm, espesor 5 mm y S235 (360 MPa) dan P_b ≈ 40,5 MPa; con FS = 2 la admisible es unos 20 MPa.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Sigue el código:</strong> cada servicio exige un coeficiente distinto; en tubería general se usan de 1,5 a 3.</li><li><strong>Tolerancias:</strong> el espesor real puede ser menor que el nominal; calcular con el mínimo queda del lado seguro.</li><li><strong>Temperatura:</strong> a alta temperatura baja la resistencia de diseño.</li></ul>',
    faq: [
      {
        q: '¿St 37.0 y S235 son lo mismo?',
        a: 'En la práctica sí: la antigua designación St 37.0 corresponde a S235, con un límite elástico de unos 235 MPa.',
      },
      {
        q: '¿Vale para tubo soldado?',
        a: 'Sí, pero conviene incluir la eficiencia de la soldadura en el coeficiente de seguridad o aplicar un factor de junta.',
      },
    ],
  },
  'duct-friction': {
    description: '<p>Calculadora que obtiene la velocidad del aire, el diámetro hidráulico y la pérdida por metro en un conducto a partir del caudal, las dimensiones y la rugosidad. Los conductos rectangulares se convierten a diámetro equivalente.</p><p>Sirve para dimensionar conductos de climatización y estimar la presión estática necesaria del ventilador.</p>',
    formula: '<h3>Fórmula</h3><p>Diámetro equivalente: <strong>Dh = 4 × (W × H) ÷ (2 × (W + H))</strong></p><p>Pérdida: <strong>ΔP/L = f × (1 ÷ Dh) × (ρ × v² ÷ 2)</strong></p><p>Ejemplo: 1 m³/s en 0,5 m × 0,3 m da 6,7 m/s de velocidad y Dh ≈ 0,375 m.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Velocidades típicas:</strong> 5-8 m/s en conducto principal y 3-5 m/s en ramales.</li><li><strong>La pérdida va con v²:</strong> bajar la velocidad reduce ruido y pérdidas a la vez.</li><li><strong>Codos y derivaciones:</strong> sus pérdidas se suman aparte como pérdidas locales.</li></ul>',
    faq: [
      {
        q: '¿Sirve para conducto circular?',
        a: 'Puedes usar el mismo ancho y alto para aproximar, pero lo correcto es introducir el diámetro directamente en la fórmula de tubo circular.',
      },
      {
        q: '¿Qué rugosidad uso?',
        a: '0,15 mm para chapa galvanizada; menos en acero inoxidable o PVC.',
      },
    ],
  },
  'euler-buckling': {
    description: '<p>Calculadora de la carga crítica de pandeo de una columna esbelta con la fórmula de Euler. El factor de longitud efectiva K permite reflejar apoyos articulados, empotrados o en voladizo.</p><p>Se usa para revisar secciones a compresión, espesores de perfiles y la seguridad de puntales provisionales.</p>',
    formula: '<h3>Fórmula</h3><p><strong>P_cr = (π² × E × I) ÷ (K × L)²</strong></p><p>Valores de K: articulado-articulado 1,0; empotrado-empotrado 0,5; empotrado-articulado 0,7; empotrado-libre 2,0.</p><p>Ejemplo: E = 200 GPa, I = 500 cm⁴, L = 3 m y K = 1,0 dan P_cr ≈ 1.097 kN.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Va con el cuadrado de la longitud:</strong> duplicarla reduce la carga crítica a la cuarta parte.</li><li><strong>Esbeltez:</strong> Euler vale para columnas esbeltas; las cortas y gruesas fallan por fluencia.</li><li><strong>Coeficiente de seguridad:</strong> la carga admisible es P_cr dividido entre 2 o más.</li></ul>',
    faq: [
      {
        q: '¿Qué es el pandeo?',
        a: 'Es la flexión lateral que sufre un elemento comprimido antes de alcanzar la resistencia del material; típico en piezas esbeltas.',
      },
      {
        q: '¿Cómo elijo K?',
        a: 'Según las condiciones de apoyo reales. Elegir un valor optimista deja el cálculo del lado inseguro.',
      },
    ],
  },
  'force-calculator': {
    description: '<p>Calculadora que obtiene la fuerza a partir de la masa y la aceleración aplicando la segunda ley de Newton: <strong>F = m · a</strong>.</p><p>Sirve tanto para estudiar física como para estimar rápido qué fuerza actúa en un diseño mecánico o en una comprobación de seguridad.</p>',
    formula: '<h3>Fórmula</h3><p><strong>F = m × a</strong> (F: fuerza en N, m: masa en kg, a: aceleración en m/s²)</p><p>Ejemplo: para acelerar 2 kg a 3 m/s² hacen falta 2 × 3 = 6 N.<br>Al contrario, 10 N sobre 2 kg producen una aceleración de 10 ÷ 2 = 5 m/s².</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Unidades coherentes:</strong> si introduces gramos o cm/s² el resultado saldrá desviado; convierte antes a kg y m/s².</li><li><strong>Masa no es peso:</strong> la masa no cambia de un lugar a otro, pero el peso (W = m·g) depende de la gravedad.</li><li><strong>Varias fuerzas a la vez:</strong> suma los vectores para obtener la fuerza neta y después calcula la aceleración.</li></ul>',
    faq: [
      {
        q: '¿En qué se diferencian masa y peso?',
        a: 'La masa es la cantidad de materia, se mide en kg y no cambia con la gravedad. El peso es la fuerza que la gravedad ejerce sobre esa masa (W = m·g), así que en la Luna es unas seis veces menor.',
      },
      {
        q: '¿Y si no conozco la aceleración?',
        a: 'Divide la variación de velocidad entre el tiempo (a = Δv ÷ t). Si pasas de 0 a 10 m/s en 2 s, la aceleración es de 5 m/s².',
      },
    ],
  },
  'free-fall': {
    description: '<p>Calculadora de la velocidad y la distancia de un objeto en caída libre, con g = 9,81 m/s² y sin resistencia del aire.</p><p>Sirve para estudiar física o para estimar tiempos y velocidades de caída en situaciones prácticas.</p>',
    formula: '<h3>Fórmula</h3><p><strong>v = v₀ + g t</strong><br><strong>y = v₀ t + ½ g t²</strong> (g = 9,81 m/s²)</p><p>Ejemplo: 3 s desde el reposo dan v ≈ 29,4 m/s y unos 44,1 m de caída.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Sin aire:</strong> en la realidad existe velocidad terminal, más notoria en objetos ligeros y de mucha superficie.</li><li><strong>Desde una altura:</strong> el tiempo es t = √(2h ÷ g).</li><li><strong>La gravedad varía:</strong> hay cerca de un 0,5 % de diferencia entre polos y ecuador.</li></ul>',
    faq: [
      {
        q: '¿Cae más rápido un objeto pesado?',
        a: 'En el vacío no. En el aire, uno pesado y pequeño cae antes porque la resistencia le afecta menos.',
      },
      {
        q: '¿Y si lanzo hacia arriba?',
        a: 'Introduce la velocidad inicial con signo positivo: el cálculo incluye la subida y la posterior caída.',
      },
    ],
  },
  'gear-ratio': {
    description: '<p>Calculadora que obtiene la relación de transmisión, la velocidad y el par de salida a partir de los dientes de dos engranajes. Muestra con claridad que al reducir la velocidad aumenta el par.</p><p>Sirve para elegir motorreductores o para valorar la desmultiplicación en bicicletas y robots.</p>',
    formula: '<h3>Fórmula</h3><p><strong>Relación GR = N₂ ÷ N₁</strong><br><strong>RPM₂ = RPM₁ ÷ GR</strong><br><strong>τ₂ = τ₁ × GR</strong></p><p>Ejemplo: 20 y 60 dientes con 1.500 rpm y 10 N·m de entrada dan GR = 3, 500 rpm y 30 N·m de salida.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Reducir multiplica el par:</strong> un tercio de velocidad supone casi el triple de par (sin contar pérdidas).</li><li><strong>Varias etapas:</strong> se multiplican las relaciones de cada etapa.</li><li><strong>Rendimiento:</strong> el par real se reduce por el rendimiento de los engranajes (en rectos, en torno al 97%).</li></ul>',
    faq: [
      {
        q: '¿Relación y reducción son lo mismo?',
        a: 'Se usan casi como sinónimos: un valor mayor que 1 reduce la velocidad y menor que 1 la aumenta.',
      },
      {
        q: '¿Y si los engranajes tienen los mismos dientes?',
        a: 'La relación es 1: no cambian ni velocidad ni par, solo el sentido de giro.',
      },
    ],
  },
  'heat-transfer': {
    description: '<p>Calculadora del calor que atraviesa una pared o un aislante. Con el área, el espesor, la conductividad y la diferencia de temperatura entre caras se obtienen la potencia térmica (W) y el flujo de calor (W/m²).</p><p>Sirve para decidir espesores de aislamiento o estimar las pérdidas y el riesgo de condensación de un equipo.</p>',
    formula: '<h3>Fórmula</h3><p><strong>Q = k × A × (T₁ − T₂) ÷ d</strong></p><p>El flujo por unidad de superficie es <strong>q = Q ÷ A = k × ΔT ÷ d</strong>.</p><p>Ejemplo: aislante de 0,04 W/(m·K) con 0,05 m de espesor, 10 m² y 20 K de diferencia dan Q = 0,04 × 10 × 20 ÷ 0,05 = 160 W.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Doblar el espesor:</strong> reduce el calor a la mitad, la primera medida para aislar mejor.</li><li><strong>k depende del material:</strong> los metales rondan decenas o cientos de W/(m·K); los aislantes, 0,02-0,05.</li><li><strong>No olvides la superficie:</strong> en una pared real también cuenta la resistencia de convección del aire; para eso se usa el valor U.</li></ul>',
    faq: [
      {
        q: '¿Conductividad y coeficiente de convección son lo mismo?',
        a: 'No. La conductividad k describe el interior del material [W/(m·K)] y el coeficiente h la transferencia entre fluido y superficie [W/(m²·K)].',
      },
      {
        q: '¿Cómo se calcula una pared de varias capas?',
        a: 'Suma las resistencias térmicas d ÷ k de cada capa y divide la diferencia de temperatura entre la suma total.',
      },
    ],
  },
  'hydraulic-jump': {
    description: '<p>Calculadora del número de Froude, la profundidad conjugada y la pérdida de energía de un resalto hidráulico, el cambio brusco de régimen en un canal abierto.</p><p>Se emplea en el diseño de cuencos amortiguadores y en el análisis hidráulico de vertederos y escalones.</p>',
    formula: '<h3>Fórmula</h3><p><strong>Fr₁ = v₁ ÷ √(g × y₁)</strong><br><strong>y₂ = (y₁ ÷ 2) × (√(1 + 8 × Fr₁²) − 1)</strong><br><strong>ΔE = (y₂ − y₁)³ ÷ (4 × y₁ × y₂)</strong></p><p>Ejemplo: 0,3 m de calado y 6 m/s dan Fr₁ ≈ 3,5 e y₂ ≈ 1,3 m, con una pérdida de energía notable.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Exige Fr > 1:</strong> el resalto aparece en régimen supercrítico; en subcrítico no ocurre.</li><li><strong>Amortigua energía:</strong> al reducir la velocidad protege el cauce aguas abajo.</li><li><strong>Altura del canal:</strong> la profundidad conjugada define el resguardo necesario aguas abajo.</li></ul>',
    faq: [
      {
        q: '¿Qué es la profundidad conjugada?',
        a: 'La profundidad aguas abajo que tiene la misma energía específica que la inicial; se usa para dimensionar el canal tras el resalto.',
      },
      {
        q: '¿A dónde va la energía perdida?',
        a: 'Se disipa como calor por la turbulencia y los remolinos: es la base del efecto amortiguador del resalto.',
      },
    ],
  },
  'ideal-gas': {
    description: '<p>Con tres de los cuatro valores (presión, volumen, moles y temperatura) se calcula el que falta mediante PV = nRT. Elige primero la magnitud que quieres obtener.</p><p>Útil para estimar el gas que queda en una botella, la subida de presión al calentar un recipiente cerrado o los moles dentro de un reactor.</p>',
    formula: '<h3>Fórmula</h3><p><strong>P V = n R T</strong> (R = 8,314 J/(mol·K))</p><p>La temperatura debe ir en kelvin (T[K] = t[℃] + 273,15).</p><p>Ejemplo: 1 mol a 25 ℃ (298,15 K) y 1 atm (101,325 kPa) ocupa V = nRT ÷ P ≈ 0,0245 m³ (24,5 L).</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Temperatura absoluta:</strong> si usas grados Celsius el resultado se desvía mucho.</li><li><strong>Unidades coherentes:</strong> con P en Pa y V en m³ puedes usar R = 8,314 directamente.</li><li><strong>Gases reales:</strong> a alta presión y baja temperatura las fuerzas intermoleculares hacen que el valor se aleje del medido.</li></ul>',
    faq: [
      {
        q: '¿Cuánto vale R?',
        a: '8,314 J/(mol·K). También puede usarse 0,08206 L·atm/(mol·K) si trabajas con litros y atmósferas.',
      },
      {
        q: '¿Sirve para gases reales?',
        a: 'Para aire o nitrógeno a presión y temperatura normales el error es pequeño. A alta presión hace falta una corrección como la de Van der Waals.',
      },
    ],
  },
  'iso-1127-pipe': {
    description: '<p>Calculadora que obtiene el peso por metro y la sección interior de paso de un tubo de acero inoxidable a partir de sus dimensiones ISO 1127.</p><p>Sirve para estimar pesos en el pedido de material y para comprobar el caudal que admite una línea existente.</p>',
    formula: '<h3>Fórmula</h3><p><strong>W = π × (D − t) × t × ρ ÷ 1000</strong> (D y t en mm, ρ = 7,93 g/cm³)<br><strong>A = π × (D − 2t)² ÷ 4</strong></p><p>Ejemplo: 50,8 mm de diámetro y 1,6 mm de espesor dan unos 1,95 kg/m y una sección de paso de 1.770 mm².</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Más espesor, más peso:</strong> al subir la presión admisible también suben peso y coste.</li><li><strong>Usa el diámetro interior:</strong> para caudal, resta dos veces el espesor.</li><li><strong>Densidad según aleación:</strong> los austeníticos rondan 7,93 g/cm³; los dúplex, algo más.</li></ul>',
    faq: [
      {
        q: '¿Es lo mismo que un tubo JIS?',
        a: 'Las series son parecidas, pero las tolerancias y tablas cambian: revisa la norma del proyecto.',
      },
      {
        q: '¿En qué unidad sale el peso?',
        a: 'En kg/m, es decir, por metro de tubo. Multiplicando por la longitud total tienes el peso completo.',
      },
    ],
  },
  'iso-2533-atmosphere': {
    description: '<p>Calculadora de las propiedades del aire a una altitud determinada con el modelo de atmósfera estándar ISO 2533 (troposfera, de −2 a 11 km): temperatura, presión, densidad y velocidad del sonido.</p><p>Se usa en el análisis de prestaciones de aeronaves y drones, o para estimar el aire disponible en obras a gran altitud.</p>',
    formula: '<h3>Fórmula</h3><p><strong>T = 288,15 − 0,0065 × h</strong> (h en m, T en K)<br><strong>P = 101325 × (T ÷ 288,15)<sup>5,2561</sup></strong><br><strong>ρ = P ÷ (287,05 × T)</strong> y <strong>a = √(1,4 × 287,05 × T)</strong></p><p>Ejemplo: a 1.000 m, T ≈ 281,7 K (8,5 ℃), P ≈ 89,9 kPa y densidad de unos 1,11 kg/m³.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>A más altura, aire más fino:</strong> a 1.000 m la densidad baja un 9 % y el rendimiento de motores y ventiladores también.</li><li><strong>Rango válido:</strong> la fórmula cubre la troposfera (hasta unos 11 km); la estratosfera usa otras expresiones.</li><li><strong>Temperatura estándar:</strong> no refleja el día real, solo el modelo medio.</li></ul>',
    faq: [
      {
        q: '¿Qué es la atmósfera estándar?',
        a: 'Un modelo medio de referencia para aviación e ingeniería, con 15 ℃ y 101,325 kPa al nivel del mar y una ley de variación con la altura.',
      },
      {
        q: '¿Para qué sirve la velocidad del sonido?',
        a: 'Se deduce de la temperatura y sirve de referencia para el número de Mach en aerodinámica.',
      },
    ],
  },
  lmtd: {
    description: '<p>Calculadora que obtiene la diferencia de temperatura media logarítmica (LMTD) a partir de las temperaturas de entrada y salida de ambos lados del intercambiador. Permite alternar entre flujo en contracorriente y en paralelo para comparar su eficacia.</p><p>Es el valor central al estimar la superficie de intercambio, tanto en el diseño como al comprobar la capacidad de un equipo existente.</p>',
    formula: '<h3>Fórmula</h3><p><strong>ΔT₁ = T<sub>h,in</sub> − T<sub>c,out</sub></strong> y <strong>ΔT₂ = T<sub>h,out</sub> − T<sub>c,in</sub></strong> (en contracorriente)</p><p><strong>LMTD = (ΔT₁ − ΔT₂) ÷ ln(ΔT₁ ÷ ΔT₂)</strong></p><p>Ejemplo: caliente de 90 a 60 ℃ y frío de 20 a 50 ℃ en contracorriente dan ΔT₁ = 40 y ΔT₂ = 40, con LMTD = 40 ℃.<br>Si ambos extremos coinciden, no hace falta dividir por el logaritmo: se usa ese valor.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>La contracorriente es más eficaz:</strong> con las mismas temperaturas da un LMTD mayor y requiere menos superficie.</li><li><strong>Flujo cruzado:</strong> en equipos de tubos o aletas multiplica por un factor F (habitualmente 0,8-0,9).</li><li><strong>Cruce de temperaturas:</strong> si la salida fría supera a la caliente, la fórmula no es válida; revisa el orden de las temperaturas.</li></ul>',
    faq: [
      {
        q: '¿En qué se diferencia del promedio aritmético?',
        a: 'El promedio simple suma las diferencias de los extremos y divide entre dos, y sale más alto que el real. La LMTD promedia en escala logarítmica y es la correcta para diseño.',
      },
      {
        q: '¿Qué hago si ΔT₁ y ΔT₂ son iguales?',
        a: 'En ese caso el LMTD es directamente ese valor común; el cociente del logaritmo sería 1 y no hace falta calcularlo.',
      },
    ],
  },
  'mannings-equation': {
    description: '<p>Calculadora que obtiene el radio hidráulico, la velocidad y el caudal de un canal abierto a partir de la rugosidad, la sección, el perímetro mojado y la pendiente.</p><p>Sirve para comprobar la capacidad de canales de riego o drenaje y el caudal de un canal existente.</p>',
    formula: '<h3>Fórmula</h3><p><strong>R = A ÷ P</strong> (radio hidráulico)<br><strong>V = (1 ÷ n) × R<sup>2/3</sup> × S<sup>1/2</sup></strong> (SI)<br><strong>Q = V × A</strong></p><p>Ejemplo: A = 2 m², P = 5 m, n = 0,013 y S = 0,001 dan R = 0,4 m, V ≈ 1,04 m/s y Q ≈ 2,1 m³/s.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Elige bien n:</strong> hormigón 0,013-0,015; canal de tierra en torno a 0,025.</li><li><strong>Radio hidráulico:</strong> un canal más profundo con la misma pendiente aumenta el caudal.</li><li><strong>Unidades:</strong> en el sistema imperial el coeficiente es 1,486.</li></ul>',
    faq: [
      {
        q: '¿Para qué tipo de canal sirve?',
        a: 'Para flujo uniforme en canal abierto. En tramos con cambios bruscos o resalto hace falta otro análisis.',
      },
      {
        q: '¿Dónde consulto n?',
        a: 'Hay tablas de valores típicos en manuales; conviene ajustarlo al estado real del revestimiento.',
      },
    ],
  },
  'meeting-notes': {
    description: '<p>Herramienta que convierte los puntos tratados, los acuerdos y las tareas pendientes en un acta en Markdown lista para compartir. Cada punto guarda su responsable y el debate, así que después es fácil reconstruir cómo se llegó a cada decisión.</p><p>Todo se procesa en tu navegador y no se envía a ningún servidor. Resulta práctica para reuniones periódicas y para equipos que quieren un formato de acta homogéneo.</p>',
    formula: '<h3>Estructura del acta</h3><p>El acta generada se ordena así:</p><ol><li>Título, fecha y asistentes</li><li>Por cada punto: responsable, debate y acuerdo</li><li>Tareas agrupadas por persona</li></ol><p>Al ser Markdown, puedes pegarla directamente en Notion, GitHub, Slack o la wiki interna.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Toma notas en directo:</strong> anotar durante la reunión evita olvidos que aparecen al redactar después.</li><li><strong>Separa debate y acuerdo:</strong> distinguirlos acelera las consultas posteriores.</li><li><strong>Pon plazos:</strong> añadir una fecha a cada tarea aumenta la probabilidad de que se cumpla.</li></ul>',
    faq: [
      {
        q: '¿Se guarda lo que escribo?',
        a: 'No se envía ni se guarda en el servidor. Al cerrar la página se pierde, así que copia el resultado antes de salir.',
      },
      {
        q: '¿Puedo cambiar el formato?',
        a: 'Sí. El Markdown copiado se puede editar en cualquier herramienta: cambia niveles de título y nombres de sección a tu gusto.',
      },
    ],
  },
  'ohms-law': {
    description: '<p>Introduce dos de los cuatro valores (tensión, corriente, resistencia o potencia) y la calculadora obtiene los demás con la ley de Ohm. Así tienes todo el circuito a la vista antes de elegir componentes.</p><p>Resulta práctica para calcular la resistencia de un LED, el calibre de un fusible o la potencia que debe soportar una fuente.</p>',
    formula: '<h3>Fórmula</h3><p><strong>V = I × R</strong><br><strong>P = V × I = I² × R = V² ÷ R</strong></p><p>Ejemplo: una resistencia de 4 Ω conectada a 12 V deja pasar 12 ÷ 4 = 3 A y disipa 12 × 3 = 36 W.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Deja margen:</strong> mantén la potencia disipada bastante por debajo de la nominal de la resistencia (por ejemplo 1/4 W).</li><li><strong>Cables largos:</strong> si la resistencia del cable no es despreciable, calcula la caída de tensión aparte.</li><li><strong>En alterna:</strong> con corriente alterna entra en juego el factor de potencia; la potencia activa es P = V·I·cosφ.</li></ul>',
    faq: [
      {
        q: '¿Hay componentes que no siguen la ley de Ohm?',
        a: 'Sí. Diodos, LED y bombillas incandescentes no son lineales: su tensión y su corriente no son proporcionales.',
      },
      {
        q: '¿Qué pasa si relleno tres valores?',
        a: 'El cálculo usa solo dos. Deja dos campos con valor y borra el resto para que no aparezca el aviso.',
      },
    ],
  },
  'orifice-flow': {
    description: '<p>Calculadora del caudal que pasa por un diafragma a partir de la caída de presión, con la relación de diámetros β y el coeficiente de descarga Cd.</p><p>Sirve para especificar caudalímetros de presión diferencial o para comprobar la lectura de uno existente.</p>',
    formula: '<h3>Fórmula</h3><p><strong>β = d ÷ D</strong><br><strong>A = π × d² ÷ 4</strong><br><strong>Q = Cd × A × √(2 × ΔP ÷ ρ)</strong></p><p>Ejemplo: D = 100 mm, d = 50 mm, ΔP = 20 kPa, ρ = 1000 kg/m³ y Cd = 0,61 dan Q ≈ 0,0068 m³/s (unos 24,5 m³/h).</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>β entre 0,2 y 0,75:</strong> fuera de ese rango la precisión baja.</li><li><strong>Cd depende del diseño:</strong> en un diafragma estándar ronda 0,6.</li><li><strong>Tramo recto:</strong> sin suficiente tubería recta aguas arriba la asimetría del flujo introduce error.</li></ul>',
    faq: [
      {
        q: '¿Dónde se mide la presión diferencial?',
        a: 'Entre la presión estática aguas arriba y la zona de vena contracta, según la posición de tomas que indique la norma.',
      },
      {
        q: '¿Sirve para gases?',
        a: 'Sí, aplicando un factor de expansión y tomando la densidad en las condiciones de entrada.',
      },
    ],
  },
  'pipe-friction': {
    description: '<p>Calculadora de la pérdida por fricción en una tubería. Con la longitud, el diámetro interior, la velocidad, el factor de fricción y la densidad se obtienen a la vez la pérdida de carga (m) y la caída de presión (kPa).</p><p>Es uno de los datos clave para dimensionar la altura de una bomba y también sirve para revisar el diámetro o valorar ahorros energéticos.</p>',
    formula: '<h3>Fórmula</h3><p><strong>h_f = f × (L ÷ D) × (v² ÷ 2g)</strong><br><strong>ΔP = f × (L ÷ D) × (ρ × v² ÷ 2)</strong></p><p>Ejemplo: L = 50 m, D = 0,05 m, v = 2 m/s, f = 0,02 y ρ = 1000 kg/m³ dan h_f ≈ 4,1 m y ΔP ≈ 40 kPa.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>f depende del régimen:</strong> en laminar f = 64 ÷ Re; en turbulento se usa el diagrama de Moody o Colebrook.</li><li><strong>Accesorios aparte:</strong> codos y válvulas añaden pérdidas que se suman por separado.</li><li><strong>Subir el diámetro:</strong> la pérdida crece con el cuadrado de la velocidad, así que un diámetro mayor la reduce mucho.</li></ul>',
    faq: [
      {
        q: '¿Y si no conozco el factor de fricción?',
        a: 'Calcula el número de Reynolds: en laminar usa 64 ÷ Re; en turbulento aproxima con Colebrook usando la rugosidad del tubo.',
      },
      {
        q: '¿Cómo reduzco una pérdida excesiva?',
        a: 'Por orden de eficacia: aumentar el diámetro, acortar el recorrido, reducir codos y bajar la velocidad del flujo.',
      },
    ],
  },
  'prompt-generator': {
    description: '<p>Herramienta para preparar indicaciones (prompts) destinadas a asistentes de IA como ChatGPT o Claude. Basta elegir la tarea (redacción, programación, análisis o creatividad) y el nivel de detalle para obtener un texto con rol, condiciones y formato de salida.</p><p>Ahorra el esfuerzo de redactar cada vez desde cero y mantiene una calidad parecida en todas las peticiones, algo práctico para el trabajo y el estudio.</p>',
    formula: '<h3>Cómo se arma el prompt</h3><p>Cada indicación generada combina cuatro partes:</p><ul><li><strong>Rol:</strong> con qué especialidad debe responder la IA</li><li><strong>Tarea:</strong> la petición concreta</li><li><strong>Condiciones:</strong> extensión, tono y público</li><li><strong>Formato de salida:</strong> lista, tabla, código…</li></ul><p>Cuantas más de estas partes estén claras, menos variará la respuesta.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Añade datos concretos:</strong> nombres propios y cifras mejoran la precisión.</li><li><strong>Una tarea por prompt:</strong> si acumulas peticiones, las instrucciones pierden fuerza.</li><li><strong>Define el formato:</strong> «en una tabla», «en 500 palabras» estabiliza el resultado.</li></ul>',
    faq: [
      {
        q: '¿Puedo usar el prompt tal como sale?',
        a: 'Sirve como base. Añadiendo tu objetivo, tus límites y tu estilo de redacción obtendrás respuestas más ajustadas.',
      },
      {
        q: '¿Funciona en español y en otros idiomas?',
        a: 'Sí. Si quieres la respuesta en un idioma concreto, añade una condición del tipo «responde en español».',
      },
    ],
  },
  psychrometric: {
    description: '<p>Calculadora que obtiene el punto de rocío, la humedad absoluta y la entalpía específica a partir de la temperatura seca y la humedad relativa.</p><p>Es útil para el diseño de climatización, la evaluación del confort, el dimensionado de deshumidificación y la previsión de condensación en ventanas.</p>',
    formula: '<h3>Fórmula</h3><p>Presión de saturación (Magnus-Tetens): <strong>P_ws = 0,61078 × exp(17,27 × T ÷ (T + 237,3))</strong> [kPa]</p><p>Humedad absoluta: <strong>W = 0,622 × P_w ÷ (P − P_w)</strong>; el punto de rocío se despeja de P_w.</p><p>Ejemplo: 25 ℃ y 50 % dan rocío ≈ 13,9 ℃ y humedad absoluta ≈ 9,9 g/kg.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Condensación:</strong> si una superficie está por debajo del punto de rocío aparecen gotas, típico en ventanas y tuberías frías.</li><li><strong>Calefacción:</strong> al subir la temperatura con el mismo vapor, la humedad relativa baja.</li><li><strong>Altitud:</strong> en altura la presión real difiere de la estándar, así que toma el resultado como referencia.</li></ul>',
    faq: [
      {
        q: '¿Qué diferencia hay entre humedad relativa y absoluta?',
        a: 'La relativa es el porcentaje respecto al máximo posible a esa temperatura; la absoluta son los gramos de vapor por kilo de aire seco.',
      },
      {
        q: '¿Cuál es una zona de confort?',
        a: 'Habitualmente entre 20 y 26 ℃ con una humedad relativa del 40 al 60 %.',
      },
    ],
  },
  'pump-affinity': {
    description: '<p>Calculadora que aplica las leyes de similitud para estimar caudal, altura y potencia de una bomba centrífuga al cambiar la velocidad de giro. Muestra en cifras el ahorro de un variador de frecuencia.</p><p>Sirve para ajustar la capacidad de una bomba y para justificar la reducción de consumo eléctrico.</p>',
    formula: '<h3>Fórmula</h3><p><strong>Q₂ = Q₁ × (N₂ ÷ N₁)</strong><br><strong>H₂ = H₁ × (N₂ ÷ N₁)²</strong><br><strong>P₂ = P₁ × (N₂ ÷ N₁)³</strong></p><p>Ejemplo: bajar al 80 % de velocidad deja el caudal al 80 %, la altura al 64 % y la potencia al 51 %.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>La potencia va al cubo:</strong> pequeñas reducciones de velocidad ahorran mucha energía.</li><li><strong>Mejor variador que válvula:</strong> estrangular con válvula apenas reduce la potencia.</li><li><strong>Límites:</strong> las leyes suponen semejanza geométrica; a velocidades muy bajas el rendimiento cae.</li></ul>',
    faq: [
      {
        q: '¿Vale igual al recortar el rodete?',
        a: 'Sí, usando la relación de diámetros (Q∝D, H∝D², P∝D³).',
      },
      {
        q: '¿Qué pasa si bajo demasiado la velocidad?',
        a: 'Puede faltar altura y no alcanzar el caudal requerido; revisa la altura geométrica y las pérdidas.',
      },
    ],
  },
  'radiation-heat': {
    description: '<p>Calculadora del calor neto intercambiado por radiación entre un objeto y su entorno, aplicando Stefan-Boltzmann con la emisividad y la superficie indicadas.</p><p>Sirve para estimar pérdidas de hornos y tuberías calientes, valorar aislamientos o dimensionar calefactores infrarrojos.</p>',
    formula: '<h3>Fórmula</h3><p><strong>Q = ε × σ × A × (T₁⁴ − T₂⁴)</strong> (σ = 5,67×10⁻⁸ W/m²K⁴)</p><p>Ejemplo: ε = 0,9, A = 1 m², T₁ = 373 K (100 ℃) y T₂ = 293 K (20 ℃) dan Q ≈ 620 W.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>La temperatura a la cuarta:</strong> el peso de la radiación crece muy rápido con la temperatura.</li><li><strong>La emisividad depende de la superficie:</strong> pintura negra ronda 0,9 y el metal pulido baja hasta 0,05.</li><li><strong>Trabaja en kelvin:</strong> con grados Celsius el resultado se desvía mucho.</li></ul>',
    faq: [
      {
        q: '¿Qué emisividad elijo?',
        a: 'Depende del material y su acabado: superficies pintadas unos 0,9; aluminio o acero inoxidable pulidos, por debajo de 0,1.',
      },
      {
        q: '¿Incluye la convección?',
        a: 'No, solo radiación. La pérdida real suma la convección, que se calcula aparte con su coeficiente.',
      },
    ],
  },
  'rc-circuit': {
    description: '<p>Calculadora que obtiene la constante de tiempo y la carga máxima de un circuito RC a partir de la resistencia, la capacidad y la tensión de la fuente.</p><p>Resulta práctica para circuitos temporizadores, filtros y antirrebote de interruptores.</p>',
    formula: '<h3>Fórmula</h3><p><strong>τ = R × C</strong> (R en Ω, C en F, τ en segundos)<br><strong>Q = C × V</strong> (Q en culombios)</p><p>Ejemplo: R = 10 kΩ y C = 100 μF dan τ = 1 s; a los 5τ (unos 5 s) la carga está prácticamente completa.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Cinco constantes:</strong> la carga alcanza más del 99 % a los 5τ.</li><li><strong>Filtros:</strong> la frecuencia de corte es f = 1 ÷ (2πRC).</li><li><strong>Unidades:</strong> 1 μF son 10⁻⁶ F; olvidar la conversión desvía mucho el resultado.</li></ul>',
    faq: [
      {
        q: '¿Qué representa la constante de tiempo?',
        a: 'El tiempo que tarda el condensador en alcanzar el 63 % de su tensión final durante la carga.',
      },
      {
        q: '¿La descarga usa el mismo valor?',
        a: 'Sí. En la descarga, τ es el tiempo en bajar hasta el 37 % de la tensión inicial.',
      },
    ],
  },
  'reynolds-number': {
    description: '<p>Calculadora que indica si el fluido que circula por una tubería o un conducto está en régimen laminar (ordenado) o turbulento (caótico). Con la densidad, la velocidad, el diámetro interior y la viscosidad se obtiene el número de Reynolds.</p><p>Como las fórmulas de pérdida de carga y de transmisión de calor cambian según el régimen, es el primer dato que conviene comprobar al diseñar tuberías o intercambiadores.</p>',
    formula: '<h3>Fórmula</h3><p><strong>Re = (ρ × v × D) ÷ μ</strong> (ρ en kg/m³, v en m/s, D en m, μ en Pa·s)</p><p>Criterios: menos de 2300 laminar, 2300-4000 transitorio, más de 4000 turbulento.<br>Ejemplo: ρ = 1000 kg/m³, v = 1 m/s, D = 0,05 m y μ = 0,001 Pa·s dan Re = 50.000, es decir, flujo turbulento.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Usa unidades SI:</strong> 1 cP equivale a 0,001 Pa·s y 1 mm a 0,001 m (puedes cambiar la unidad en la propia pantalla).</li><li><strong>Diámetro interior:</strong> utiliza el diámetro real interior, no el nominal.</li><li><strong>Conductos no circulares:</strong> emplea el diámetro equivalente (4 × área ÷ perímetro mojado) para un resultado cercano.</li></ul>',
    faq: [
      {
        q: '¿Qué cambia entre flujo laminar y turbulento?',
        a: 'Cambia la fórmula de pérdida de carga. En laminar la pérdida es proporcional a la velocidad; en turbulento crece casi con el cuadrado de la velocidad.',
      },
      {
        q: '¿Cómo interpreto la zona de transición?',
        a: 'Entre 2300 y 4000 el régimen no está definido. Para quedarte del lado seguro, calcula la pérdida como si fuera turbulento.',
      },
    ],
  },
  'sensible-heat': {
    description: '<p>Calculadora de la potencia térmica necesaria para calentar o enfriar un fluido, a partir del caudal másico, el calor específico y la diferencia de temperatura.</p><p>Sirve para dimensionar intercambiadores, resistencias calefactoras o cargas de climatización.</p>',
    formula: '<h3>Fórmula</h3><p><strong>Q = m × C_p × (T₂ − T₁)</strong></p><p>Ejemplo: 1 kg/s de agua de 20 a 60 ℃ con C_p = 4,18 kJ/(kg·K) exige Q = 1 × 4,18 × 40 = 167 kW.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Cambios de fase:</strong> si hay ebullición o congelación, suma el calor latente.</li><li><strong>C_p variable:</strong> con grandes saltos térmicos conviene usar el calor específico medio.</li><li><strong>Caudal:</strong> kg/s y kg/h no son intercambiables; revisa la unidad.</li></ul>',
    faq: [
      {
        q: '¿Qué diferencia hay entre calor sensible y latente?',
        a: 'El sensible cambia la temperatura; el latente se emplea en el cambio de fase y no altera la temperatura.',
      },
      {
        q: '¿Vale para gases?',
        a: 'Sí, usando el calor específico a presión constante y suponiendo que la presión no varía mucho.',
      },
    ],
  },
  'sound-pressure': {
    description: '<p>Calculadora que estima cuánto baja el nivel de presión sonora al alejarse de la fuente, aplicando la ley del inverso del cuadrado en campo libre.</p><p>Ayuda a prever el ruido de una máquina en el puesto de trabajo o a valorar el efecto de una pantalla acústica.</p>',
    formula: '<h3>Fórmula</h3><p><strong>L₂ = L₁ − 20 × log₁₀(r₂ ÷ r₁)</strong></p><p>Ejemplo: una fuente de 85 dB a 1 m da 85 − 20 × log₁₀4 ≈ 73 dB a 4 m. Cada duplicación de distancia resta unos 6 dB.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>En interior baja menos:</strong> las reflexiones hacen que el valor medido sea mayor que el calculado.</li><li><strong>Regla de 6 dB:</strong> duplicar la distancia resta 6 dB; útil en campo.</li><li><strong>Varias fuentes:</strong> se suman energías, así que dos máquinas iguales suben unos 3 dB.</li></ul>',
    faq: [
      {
        q: '¿Cómo se perciben 6 dB menos?',
        a: 'Como la mitad de sonoridad, aproximadamente. Con 10 dB menos la sensación se reduce aún más claramente.',
      },
      {
        q: '¿Sirve para fuentes directivas?',
        a: 'En el eje y en campo libre es una buena aproximación; con fuerte directividad hace falta corregir por dirección.',
      },
    ],
  },
  'specific-speed': {
    description: '<p>Calculadora que obtiene la velocidad específica de una bomba a partir de la velocidad, el caudal y la altura, e indica el tipo de rodete más adecuado.</p><p>Ayuda en la primera fase de selección de una bomba para acertar con la familia de rodetes.</p>',
    formula: '<h3>Fórmula</h3><p><strong>N_s = N × √Q ÷ H<sup>0,75</sup></strong></p><p>Orientación: valores bajos corresponden a rodetes radiales (poco caudal, mucha altura), los medios a rodetes mixtos y los altos a rodetes axiales (mucho caudal, poca altura).</p><p>Ejemplo: N = 1.750 rpm, Q = 0,05 m³/s y H = 30 m dan N_s ≈ 56, cercano a radial.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Caudal y altura:</strong> a más caudal y menos altura, más axial resulta el rodete.</li><li><strong>Rendimiento:</strong> si el tipo no encaja con la velocidad específica, el rendimiento baja.</li><li><strong>Bombas multietapa:</strong> calcula con la altura por etapa.</li></ul>',
    faq: [
      {
        q: '¿La velocidad específica tiene unidades?',
        a: 'Dependiendo de la definición se adimensionaliza; en la práctica también se usan valores con unidades. Compara siempre con la misma definición.',
      },
      {
        q: '¿Qué implica una velocidad específica alta?',
        a: 'Un diseño más axial: mucho caudal, poca altura y, a menudo, menor margen frente a cavitación.',
      },
    ],
  },
  'spring-rate': {
    description: '<p>Calculadora de la constante elástica de un muelle helicoidal a compresión a partir de sus dimensiones y del material, con el diámetro medio calculado automáticamente.</p><p>Sirve para elegir muelles en un diseño mecánico o para comprobar uno existente.</p>',
    formula: '<h3>Fórmula</h3><p><strong>k = (G × d⁴) ÷ (8 × D³ × n_a)</strong> (D = D_o − d)</p><p>Ejemplo: d = 2 mm, D_o = 20 mm, n_a = 10 y G = 78.500 MPa (acero para muelles) dan k ≈ 0,68 N/mm.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>El alambre a la cuarta:</strong> un poco más de diámetro endurece mucho el muelle.</li><li><strong>Más espiras, menos rigidez:</strong> la constante baja de forma proporcional.</li><li><strong>Altura sólida:</strong> con gran deformación las espiras se tocan y el muelle se vuelve más rígido.</li></ul>',
    faq: [
      {
        q: '¿Qué son las espiras activas?',
        a: 'Las que realmente flexan, sin contar las de los extremos cerrados. No coinciden con el número total.',
      },
      {
        q: '¿Qué G uso?',
        a: 'Unos 78.500 MPa para acero de muelles y 68.600 MPa para inoxidable (SUS304).',
      },
    ],
  },
  'stress-strain': {
    description: '<p>Calculadora que obtiene la tensión, la deformación unitaria y el módulo de Young de una pieza sometida a tracción o compresión.</p><p>Sirve para comprobar resultados de ensayo o estimar la deformación de un elemento estructural.</p>',
    formula: '<h3>Fórmula</h3><p><strong>σ = F ÷ A</strong> (tensión en Pa)<br><strong>ε = ΔL ÷ L₀</strong> (deformación, adimensional)<br><strong>E = σ ÷ ε</strong> (módulo de Young en Pa)</p><p>Ejemplo: 10 kN sobre 100 mm² con un alargamiento de 0,5 mm en 1 m dan σ = 100 MPa, ε = 0,0005 y E = 200 GPa, típico del acero.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Régimen elástico:</strong> por encima del límite elástico la proporción se pierde y la fórmula no vale.</li><li><strong>Unidades:</strong> con N y mm² la tensión sale directamente en MPa.</li><li><strong>Margen de seguridad:</strong> en diseño se trabaja muy por debajo de la tensión admisible.</li></ul>',
    faq: [
      {
        q: '¿La deformación tiene unidades?',
        a: 'No, es adimensional. En la práctica se expresa en microdeformaciones (10⁻⁶).',
      },
      {
        q: '¿Por qué no coincide con el valor del material?',
        a: 'Por errores de medida, deformación plástica o efecto de la forma de la probeta; usa el tramo lineal elástico.',
      },
    ],
  },
  'thermal-expansion': {
    description: '<p>Calculadora de la dilatación lineal de un material por efecto de la temperatura. Al elegir el material se carga su coeficiente y se obtienen la variación y la longitud final.</p><p>Sirve para prever el alargamiento de tuberías, las juntas de puentes o la deformación de equipos de precisión.</p>',
    formula: '<h3>Fórmula</h3><p><strong>ΔL = α × L₀ × (T₂ − T₁)</strong><br><strong>L₁ = L₀ + ΔL</strong></p><p>Ejemplo: 10 m de acero (α ≈ 12×10⁻⁶ /K) de 20 a 60 ℃ se alargan 12×10⁻⁶ × 10 × 40 = 4,8 mm.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Varía mucho por material:</strong> el aluminio dilata casi el doble que el acero.</li><li><strong>Prever holguras:</strong> en tuberías se usan liras o juntas de dilatación.</li><li><strong>Usa la diferencia:</strong> trabaja con ΔT, no con temperaturas absolutas.</li></ul>',
    faq: [
      {
        q: '¿En qué unidades se da α?',
        a: 'En 1/K (o 1/℃), normalmente expresado en 10⁻⁶ /K.',
      },
      {
        q: '¿Y la dilatación superficial o volumétrica?',
        a: 'Se aproximan con 2α y 3α respectivamente; esta calculadora trabaja solo la longitud.',
      },
    ],
  },
  'torque-calculator': {
    description: '<p>El par (o torque) mide la capacidad de una fuerza para hacer girar un objeto alrededor de un eje. A diferencia de un empuje lineal, aquí importa no solo la fuerza, sino también <strong>la distancia entre el eje y el punto donde se aplica</strong>.</p><p>Por eso una puerta se abre con facilidad empujando el picaporte, lejos de las bisagras, y cuesta mucho más empujando cerca de ellas. Se usa en motores, apriete de tornillos, pedales de bicicleta y cualquier sistema que gire.</p>',
    formula: '<h3>Fórmula</h3><p><strong>τ = F × r</strong> (τ: par en N·m, F: fuerza en N, r: distancia al eje en m)</p><p>Ejemplo: una llave de 0,3 m de brazo con 100 N de fuerza produce 100 × 0,3 = 30 N·m.<br>Con la misma fuerza a 0,6 m se obtienen 60 N·m: el doble de par sin esfuerzo extra.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Fuerza perpendicular:</strong> si aplicas la fuerza en ángulo, solo cuenta la componente perpendicular (τ = F·r·sinθ).</li><li><strong>Respeta el par de apriete:</strong> pasarse del valor indicado deforma o afloja la unión; usa una llave dinamométrica.</li><li><strong>Ojo con las unidades:</strong> 1 kgf·m equivale a 9,81 N·m, no es lo mismo que 1 N·m.</li></ul>',
    faq: [
      {
        q: '¿Qué diferencia hay entre fuerza y par?',
        a: 'La fuerza desplaza un objeto en línea recta; el par lo hace girar. La misma fuerza genera más par cuanto más lejos del eje se aplica.',
      },
      {
        q: '¿Desde dónde se mide la distancia?',
        a: 'Desde el eje de giro (la bisagra o el centro del tornillo) hasta el punto donde actúa la fuerza, medida en perpendicular.',
      },
    ],
  },
  'torque-power': {
    description: '<p>Calculadora que obtiene la potencia mecánica transmitida por un eje a partir del par y la velocidad de giro.</p><p>Es útil para verificar la potencia de motores y reductores o para evaluar la capacidad de una máquina.</p>',
    formula: '<h3>Fórmula</h3><p><strong>P = τ × 2π × N ÷ 60</strong> (P en W, τ en N·m, N en rpm)</p><p>Fórmula rápida: <strong>P [kW] ≈ τ [N·m] × N [rpm] ÷ 9550</strong>.</p><p>Ejemplo: 50 N·m a 1.450 rpm equivalen a unos 7,6 kW.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Recuerda el 9550:</strong> es la conversión habitual entre kW, N·m y rpm.</li><li><strong>Rendimiento:</strong> con reductor hace falta algo más de potencia por las pérdidas.</li><li><strong>Arranque:</strong> al acelerar se necesita más par que en régimen nominal.</li></ul>',
    faq: [
      {
        q: '¿Qué diferencia hay entre par y potencia?',
        a: 'El par mide la fuerza de giro; la potencia, el trabajo por unidad de tiempo. A más revoluciones, la misma potencia exige menos par.',
      },
      {
        q: '¿Si no gira, la potencia es cero?',
        a: 'Sí, según la fórmula. Cuando hace falta par de retención se evalúa por par, no por potencia.',
      },
    ],
  },
  'tube-pressure-drop': {
    description: '<p>Calculadora de la pérdida de presión y de carga dentro de los tubos de un intercambiador, a partir de la longitud, el diámetro, la velocidad, la densidad y el factor de fricción.</p><p>Ayuda a estimar la altura necesaria de la bomba y a revisar el diámetro o el número de pasos.</p>',
    formula: '<h3>Fórmula</h3><p><strong>ΔP = f × (L ÷ D) × (ρ × v² ÷ 2)</strong><br><strong>h_f = f × (L ÷ D) × (v² ÷ 2g)</strong></p><p>Ejemplo: L = 3 m, D = 20 mm, v = 1,5 m/s, ρ = 1000 kg/m³ y f = 0,025 dan ΔP ≈ 4,2 kPa.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Más pasos, más pérdida:</strong> al subir la velocidad la pérdida crece con el cuadrado.</li><li><strong>Suciedad:</strong> la incrustación reduce el diámetro y aumenta la pérdida.</li><li><strong>Accesorios:</strong> entradas, codos y retornos suman pérdidas locales.</li></ul>',
    faq: [
      {
        q: '¿De dónde saco el factor de fricción?',
        a: 'Del diagrama de Moody o de Colebrook con el Reynolds y la rugosidad; en turbulento suele estar entre 0,02 y 0,03.',
      },
      {
        q: '¿Pérdida de carga y de presión son lo mismo?',
        a: 'Describen el mismo fenómeno: una en metros de columna y otra en pascales. Se convierten multiplicando por ρg.',
      },
    ],
  },
  'u-value': {
    description: '<p>Calculadora de la resistencia térmica total y la transmitancia (valor U) de muros, cubiertas o ventanas de varias capas, incluyendo los coeficientes de convección interior y exterior.</p><p>Permite comparar soluciones de aislamiento y comprobar requisitos de eficiencia energética.</p>',
    formula: '<h3>Fórmula</h3><p><strong>R_t = 1/h_i + d₁/k₁ + d₂/k₂ + … + 1/h_o</strong><br><strong>U = 1 ÷ R_t</strong> (W/m²K)</p><p>Ejemplo: interior 8 y exterior 23 W/m²K, aislante de 0,04 W/mK y 0,1 m, hormigón de 1,6 W/mK y 0,15 m dan U ≈ 0,35 W/m²K.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Menor U, mejor aislamiento:</strong> comparar valores U resume la calidad de la solución.</li><li><strong>El aislante manda:</strong> la mayor parte de la resistencia está en esa capa.</li><li><strong>No confundas R y U:</strong> la resistencia y su inversa; cuida las unidades.</li></ul>',
    faq: [
      {
        q: '¿Sirve para ventanas?',
        a: 'Sí, tratando vidrio, cámara de aire y marco como capas, y considerando los puentes térmicos del marco.',
      },
      {
        q: '¿Puedo evaluar condensaciones?',
        a: 'Con el valor U solo no; hace falta comparar la temperatura de cada capa con el punto de rocío.',
      },
    ],
  },
  'velocity-calculator': {
    description: '<p>Calculadora que obtiene la velocidad media a partir de la distancia recorrida y el tiempo empleado. En la pestaña de aceleración se calcula el cambio de velocidad por unidad de tiempo.</p><p>Es útil para comprobar el ritmo de una carrera, resolver ejercicios de física o valorar la velocidad de un vehículo o de una cinta transportadora.</p>',
    formula: '<h3>Fórmula</h3><p><strong>v = d ÷ t</strong> (v: velocidad en m/s, d: distancia en m, t: tiempo en s)</p><p><strong>a = (v − v₀) ÷ t</strong> (a: aceleración en m/s², v₀: velocidad inicial, v: velocidad final)</p><p>Ejemplo: 100 m en 20 s dan una velocidad media de 5 m/s. Pasar de 0 a 20 m/s en 10 s supone 2 m/s².</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Pasar a km/h:</strong> multiplica los m/s por 3,6. Así, 5 m/s son 18 km/h.</li><li><strong>Es una media:</strong> incluye las paradas intermedias; no es la velocidad instantánea.</li><li><strong>Unidades coherentes:</strong> si tienes km y minutos, convierte antes a metros y segundos.</li></ul>',
    faq: [
      {
        q: '¿Velocidad y rapidez son lo mismo?',
        a: 'En física la velocidad incluye la dirección y la rapidez es su magnitud. Esta calculadora obtiene la rapidez media a partir de la distancia.',
      },
      {
        q: '¿Puede salir una aceleración negativa?',
        a: 'Sí. Si la velocidad final es menor que la inicial, la aceleración es negativa e indica que el objeto está frenando.',
      },
    ],
  },
  'voltage-drop': {
    description: '<p>Calculadora que obtiene la caída de tensión a partir del material, la sección, la longitud y la corriente del cable. El resultado se muestra en voltios y en porcentaje para compararlo con los límites habituales de la instalación (3-5 %).</p><p>Es útil en tendidos largos o cuando la máquina está lejos del cuadro, para comprobar que llega tensión suficiente al extremo.</p>',
    formula: '<h3>Fórmula</h3><p><strong>Monofásico: V_drop = 2 × I × R × L ÷ 1000</strong><br><strong>Trifásico: V_drop = √3 × I × R × L ÷ 1000</strong></p><p>R es la resistencia por kilómetro [Ω/km] y L la longitud de ida [m]. Se duplica en monofásico por la ida y la vuelta, y se multiplica por √3 en trifásico por el desfase de las tres fases.</p><p>Ejemplo: cobre de 2,5 mm² (unos 8,9 Ω/km), 30 m y 20 A en monofásico dan 2 × 20 × 8,9 × 30 ÷ 1000 ≈ 10,7 V, es decir, un 5,3 % sobre 200 V.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Límites habituales:</strong> hasta un 3 % en alumbrado y circuitos generales, y un 5 % en fuerza.</li><li><strong>Sube una sección:</strong> al bajar la resistencia la caída disminuye casi en la misma proporción.</li><li><strong>Temperatura:</strong> el conductor caliente tiene más resistencia, así que deja margen.</li></ul>',
    faq: [
      {
        q: '¿Por qué se multiplica por 2 y por √3?',
        a: 'En monofásico cuentan la ida y la vuelta, de ahí el 2. En trifásico las tres tensiones están desfasadas 120° y su combinación da un factor √3.',
      },
      {
        q: '¿Sobre qué tensión se calcula el porcentaje?',
        a: 'Sobre la tensión nominal del circuito. Si es de 200 V, una caída de 10 V equivale al 5 %.',
      },
    ],
  },
  'water-hammer': {
    description: '<p>Calculadora de la sobrepresión (golpe de ariete) que aparece al detener bruscamente el flujo en una tubería, mediante la ecuación de Joukowsky.</p><p>Sirve para decidir la velocidad de cierre de válvulas y para comprobar el margen de presión de tuberías y soportes.</p>',
    formula: '<h3>Fórmula</h3><p><strong>ΔP = ρ × a × (v₁ − v₂)</strong> (ρ en kg/m³, a en m/s)</p><p>Ejemplo: ρ = 1000 kg/m³, a = 1.200 m/s y una parada de 2 m/s dan ΔP = 2,4 MPa.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>El tiempo de cierre manda:</strong> cerrar en más de 2L/a reduce mucho la sobrepresión.</li><li><strong>La celeridad depende del tubo:</strong> 1.000-1.300 m/s en acero y varios cientos en plástico.</li><li><strong>Ventajas de aire:</strong> una bolsa de aire reduce la celeridad y amortigua el golpe.</li></ul>',
    faq: [
      {
        q: '¿Por qué se produce?',
        a: 'Porque la energía cinética del flujo se convierte en presión al frenarse de golpe, por cierre de válvula o parada de bomba.',
      },
      {
        q: '¿Cuánto sube la presión?',
        a: 'La sobrepresión se suma a la presión de servicio; si supera la de diseño puede romper la tubería o dañar apoyos.',
      },
    ],
  },
};
