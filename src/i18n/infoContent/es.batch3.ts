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
};
