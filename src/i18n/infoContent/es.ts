import type { InfoContent } from './types';

/**
 * Textos en español. Redactados de nuevo para el lector hispanohablante,
 * no una traducción literal del inglés.
 */
export const esContent: InfoContent = {
  'compound-interest': {
    description:
      '<p>El interés compuesto suma los intereses al capital para que, en el siguiente periodo, generen a su vez nuevos intereses. Con el mismo tipo, crece más que el interés simple y la diferencia se amplía con el tiempo.</p><p>Esta calculadora estima, mes a mes, el capital aportado, los intereses y el valor final a partir de una inversión inicial, una aportación mensual, el tipo anual y el plazo. Puedes elegir aportación a principio o a final de mes y comparar ambas.</p>',
    formula:
      '<h3>Fórmulas</h3><p>Solo inversión inicial: <strong>VF = P × (1 + r)<sup>n</sup></strong></p><p>Con aportación mensual al final del mes: <strong>VF = P × (1 + r)<sup>n</sup> + M × ((1 + r)<sup>n</sup> − 1) ÷ r</strong></p><p>Si aportas a principio de mes, multiplica el resultado por (1 + r). P es la inversión inicial, M la aportación mensual, r el tipo mensual (anual ÷ 12) y n el número de meses.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>El tiempo pesa más que el tipo.</strong> Empezar cinco años antes suele cambiar más el resultado final que subir medio punto el tipo.</li><li><strong>No retires los intereses.</strong> Lo que retiras deja de crecer como capital.</li><li><strong>Piensa en neto.</strong> El resultado es antes de impuestos: los intereses tributan, así que revisa la cantidad neta antes de decidir.</li></ul>',
    faq: [
      {
        q: '¿Es mejor aportar a principio o a final de mes?',
        a: 'Aportar a principio de mes genera un mes más de intereses, así que es algo mejor. La diferencia crece con el plazo.',
      },
      {
        q: '¿El resultado es después de impuestos?',
        a: 'No. Muestra el crecimiento antes de impuestos. Para comparar productos, usa la cantidad neta tras impuestos y comisiones.',
      },
    ],
  },
  'loan-interest': {
    description:
      '<p>Con el mismo importe y tipo, el sistema de amortización cambia por completo la cuota y los intereses totales. Esta calculadora compara cuota constante (francés), cuota decreciente (alemán) y pago único final.</p><p>Elegir depende de si priorizas una cuota estable o pagar menos intereses. También sirve como referencia antes de refinanciar o amortizar anticipadamente.</p>',
    formula:
      '<h3>Fórmulas</h3><p>Cuota constante: <strong>A = P × r ÷ (1 − (1 + r)<sup>−n</sup>)</strong></p><p>Amortización de capital constante: <strong>A<sub>k</sub> = P ÷ n + (P − (k − 1) × P ÷ n) × r</strong></p><p>P es el capital, r el tipo mensual (anual ÷ 12), n el número de cuotas y k la cuota actual. Los intereses totales son la suma de los intereses de cada mes.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>La cuota decreciente paga menos intereses</strong> pero exige más al principio; encaja si tus ingresos son estables.</li><li><strong>Amortizar antes ahorra más.</strong> Los intereses se calculan sobre el saldo, así que amortizar en la primera mitad del plazo ahorra más.</li><li><strong>Compara el coste total.</strong> Suma comisiones de apertura, aval y amortización anticipada.</li></ul>',
    faq: [
      {
        q: '¿La cuota mensual es siempre igual?',
        a: 'En la cuota constante sí; en la amortización de capital constante el capital baja cada mes y la cuota también.',
      },
      {
        q: '¿Basta con mirar los intereses totales?',
        a: 'Es un buen criterio, pero la cuota inicial también importa: comprueba que el máximo no ponga en aprietos tu presupuesto.',
      },
    ],
  },
  'deposit-interest': {
    description:
      '<p>Calcula el importe al vencimiento de un depósito eligiendo interés simple o compuesto mensual y el tratamiento fiscal. Como los intereses tributan, el importe mostrado no coincide con lo que llega a tu cuenta.</p><p>Con el mismo tipo, simple y compuesto, o antes y después de impuestos, dan resultados distintos. Para comparar productos, ordena siempre por importe neto.</p>',
    formula:
      '<h3>Fórmulas</h3><p>Interés simple: <strong>Interés = capital × tipo anual × (meses ÷ 12)</strong></p><p>Compuesto mensual: <strong>Importe final = capital × (1 + tipo anual ÷ 12)<sup>meses</sup></strong></p><p>Interés neto = interés − (interés × retención). Puedes elegir retención general, reducida o exenta según las condiciones de tu producto.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Revisa la fiscalidad antes de alargar el plazo.</strong> La diferencia de retención puede equivaler a varios meses de intereses.</li><li><strong>El compuesto gana a largo plazo.</strong> La diferencia es pequeña a un año y grande a diez.</li><li><strong>Comprueba si el tipo es fijo.</strong> En productos con tipo variable o por tramos, revisa el periodo de cada tipo.</li></ul>',
    faq: [
      {
        q: '¿El importe final es lo que recibo?',
        a: 'Es el importe antes de impuestos. Consulta la columna de impuestos para estimar el neto.',
      },
      {
        q: '¿Qué es mejor, simple o compuesto?',
        a: 'A igual tipo y plazo, el compuesto genera más intereses. Como los tipos varían entre productos, compara el importe neto.',
      },
    ],
  },
  'unit-converter': {
    description:
      '<p>Convierte unidades de longitud, superficie, volumen, temperatura, caudal, presión, energía, masa y entalpía en un solo lugar. Elige la categoría y las unidades y verás el mismo valor en todas las unidades a la vez.</p><p>En cocina, bricolaje, laboratorio o revisión de planos, confundir unidades provoca errores caros. Las pestañas separan unidades básicas y de ingeniería para llegar antes a lo que necesitas.</p>',
    formula:
      '<h3>Cómo se calcula</h3><p>Las unidades proporcionales (longitud, superficie, volumen, masa) se convierten con el coeficiente de una unidad de referencia: <strong>valor convertido = valor × (coeficiente destino ÷ coeficiente de referencia)</strong></p><p>La temperatura tiene orígenes distintos y usa fórmulas propias: <strong>F = C × 1,8 + 32</strong>.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>La temperatura no es proporcional.</strong> Celsius, Fahrenheit y kelvin se calculan con fórmulas específicas.</li><li><strong>Ajusta los decimales.</strong> Más decimales que la precisión de la medida resta credibilidad.</li><li><strong>Verifica dos veces las cifras críticas.</strong> Presión y energía son campos propensos a errores de unidad.</li></ul>',
    faq: [
      {
        q: '¿En qué sistema se muestra el resultado?',
        a: 'Se muestran todas las unidades de la misma categoría a la vez, tanto del sistema métrico como del imperial.',
      },
      {
        q: '¿Sirve para trabajo profesional?',
        a: 'Usa factores publicados internacionalmente, pero en contratos y normas prevalece siempre el estándar oficial de cada sector.',
      },
    ],
  },
  'distance-converter': {
    description:
      '<p>Convierte entre milímetros, centímetros, metros y kilómetros, y entre pulgadas, pies, yardas y millas. Resulta útil al leer fichas técnicas importadas o planos extranjeros.</p><p>En construcción, obra civil, viajes o registro deportivo, evita errores cuando conviven unidades distintas.</p>',
    formula:
      '<h3>Cómo se calcula</h3><p><strong>valor convertido = valor × (coeficiente destino ÷ coeficiente de referencia)</strong></p><p>Se toma 1 pulgada = 2,54 cm, 1 pie = 0,3048 m, 1 yarda = 0,9144 m y 1 milla = 1,609344 km.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Revisa la unidad del plano.</strong> Pasa pies y pulgadas a metros antes de comparar con la obra.</li><li><strong>La milla náutica es otra cosa.</strong> En aviación y marina se usa 1 milla náutica = 1,852 km.</li><li><strong>Anota los decimales.</strong> En medidas precisas, conserva los dígitos acordes a la precisión del instrumento.</li></ul>',
    faq: [
      {
        q: '¿En qué se diferencia la milla náutica?',
        a: 'La milla terrestre equivale a 1,609344 km y la náutica a 1,852 km; esta última se usa en aviación y navegación.',
      },
      {
        q: '¿Una pulgada son exactamente 2,54 cm?',
        a: 'Sí, por acuerdo internacional se define como 2,54 cm exactos.',
      },
    ],
  },
  'weight-converter': {
    description:
      '<p>Convierte entre miligramos, gramos, kilogramos y toneladas, y entre onzas y libras. Sirve para recetas, etiquetas nutricionales y cálculo de pesos en logística.</p><p>Las recetas y etiquetas extranjeras mezclan gramos y onzas; unificar la unidad antes de calcular evita errores.</p>',
    formula:
      '<h3>Cómo se calcula</h3><p><strong>valor convertido = valor × (coeficiente destino ÷ coeficiente de referencia)</strong></p><p>Se toma 1 kg = 1.000 g = 2,20462 lb y 1 oz = 28,3495 g. La tonelada usada es la métrica (1.000 kg).</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Cuidado con la tonelada.</strong> La métrica son 1.000 kg; la corta (EE. UU.) unos 907 kg y la larga (Reino Unido) unos 1.016 kg.</li><li><strong>Repostería en gramos.</strong> Convertir onzas y tazas a gramos da resultados más estables.</li><li><strong>Lee la unidad de la etiqueta.</strong> Confundir g y mg altera la interpretación de una dieta.</li></ul>',
    faq: [
      {
        q: '¿Cuántos kilos tiene una tonelada?',
        a: 'Esta calculadora usa la tonelada métrica (1.000 kg). La corta son unos 907 kg y la larga unos 1.016 kg.',
      },
      {
        q: '¿Cuántos gramos tiene una libra?',
        a: 'Una libra equivale a 453,592 g y una onza a 28,3495 g.',
      },
    ],
  },
  'data-size-converter': {
    description:
      '<p>Convierte entre bytes, kilobytes, megabytes, gigabytes, terabytes y petabytes. Útil para tamaños de archivo, capacidad de almacenamiento y consumo de datos.</p><p>Esta calculadora usa la base binaria (1 KB = 1.024 bytes). Muchos fabricantes usan la decimal (1 KB = 1.000 bytes), y esa diferencia explica por qué la capacidad real parece menor.</p>',
    formula:
      '<h3>Cómo se calcula</h3><p><strong>valor convertido = valor × (coeficiente destino ÷ coeficiente de referencia)</strong></p><p>En base binaria, 1 KB = 2<sup>10</sup> = 1.024 bytes y 1 MB = 1.024 KB. En base decimal, 1 KB = 1.000 bytes.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Capacidad anunciada frente a real.</strong> Un disco de 1 TB aparece como unos 931 GB por la diferencia entre base decimal y binaria.</li><li><strong>El vídeo ocupa mucho.</strong> Una hora en 4K puede superar varias decenas de GB; comprueba el espacio antes de grabar.</li><li><strong>Unifica unidades al comparar precios.</strong> No mezcles GB y TB en la misma tabla.</li></ul>',
    faq: [
      {
        q: '¿1 KB son 1.000 o 1.024 bytes?',
        a: 'Los sistemas operativos suelen usar 1.024 (binario) y los fabricantes 1.000 (decimal); de ahí la diferencia de capacidad percibida.',
      },
      {
        q: '¿GB y GiB son lo mismo?',
        a: 'No: GB es decimal (10<sup>9</sup> bytes) y GiB binario (2<sup>30</sup> bytes). Esta calculadora muestra la base binaria.',
      },
    ],
  },
  'bmi-calculator': {
    description:
      '<p>El IMC (índice de masa corporal) estima el estado del peso a partir de altura y peso: peso (kg) ÷ altura (m)². La clasificación de la OMS distingue bajo peso, normopeso, sobrepeso y obesidad.</p><p>El IMC no refleja masa muscular, grasa corporal, complexión ni edad. Si entrenas fuerza o tienes más de 65 años, acompáñalo de porcentaje de grasa o perímetro de cintura y consulta a un profesional.</p>',
    formula:
      '<h3>Fórmula</h3><p><strong>IMC = peso (kg) ÷ altura (m)<sup>2</sup></strong></p><p>Ejemplo: 65 kg con 1,70 m → 65 ÷ (1,70 × 1,70) = 22,5, normopeso.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Ten en cuenta el músculo.</strong> Un deportista puede tener IMC alto y grasa baja.</li><li><strong>Mide la cintura.</strong> Un IMC normal con grasa abdominal alta también implica riesgo.</li><li><strong>Vigila los cambios bruscos.</strong> Variaciones grandes en poco tiempo merecen revisión médica.</li></ul>',
    faq: [
      {
        q: '¿Un IMC alto significa obesidad?',
        a: 'No siempre: con mucha masa muscular el IMC sube aunque la grasa sea baja. Interpreta el dato junto al porcentaje de grasa y la cintura.',
      },
      {
        q: '¿Los criterios de la OMS y de España coinciden?',
        a: 'La OMS sitúa el sobrepeso en 25 o más; en España se habla de obesidad a partir de 25 en algunos contextos clínicos, así que revisa la referencia de tu profesional.',
      },
    ],
  },
  'bmr-calculator': {
    description:
      '<p>La tasa metabólica basal (TMB) es la energía que gastas en reposo absoluto. Se estima con edad, sexo, altura y peso, y es la base de tu gasto calórico diario.</p><p>Conocerla ayuda a fijar cuánto comer al planificar una dieta o un entrenamiento. Combínala con el factor de actividad para estimar el gasto total.</p>',
    formula:
      '<h3>Fórmula (Mifflin–St Jeor)</h3><p><strong>Hombres: TMB = 10 × peso + 6,25 × altura − 5 × edad + 5</strong></p><p><strong>Mujeres: TMB = 10 × peso + 6,25 × altura − 5 × edad − 161</strong></p><p>Peso en kg, altura en cm y edad en años. El gasto diario se obtiene multiplicando por un factor de actividad (1,2–1,9).</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Multiplica por la actividad.</strong> La TMB es el reposo; tu gasto real es mayor.</li><li><strong>Es una estimación.</strong> La composición corporal cambia el resultado de una persona a otra.</li><li><strong>Evita restricciones extremas.</strong> Comer muy por debajo de la TMB frena el metabolismo y favorece el efecto rebote.</li></ul>',
    faq: [
      {
        q: '¿TMB y gasto calórico son lo mismo?',
        a: 'No. La TMB es el gasto en reposo; el gasto diario añade la actividad cotidiana y el ejercicio.',
      },
      {
        q: '¿Qué fórmula se usa?',
        a: 'La ecuación de Mifflin–St Jeor, una de las más usadas en nutrición clínica.',
      },
    ],
  },
  'date-difference': {
    description:
      '<p>Calcula cuántos días, meses y años hay entre dos fechas. Puedes incluir o no el día inicial, algo decisivo en contratos, antigüedad o cuentas atrás.</p><p>En plazos administrativos y nóminas, contar o no el primer día cambia el resultado en un día: fija el criterio antes de calcular.</p>',
    formula:
      '<h3>Cómo se calcula</h3><p>Se obtiene la diferencia en días y se descompone en años, meses y días. Si incluyes la fecha inicial, se suma un día al resultado.</p><p>Los años bisiestos se respetan según el calendario, de modo que el 29 de febrero se tiene en cuenta automáticamente.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Decide si cuentas hoy.</strong> Incluir la fecha de inicio supone empezar a contar ese mismo día.</li><li><strong>Deja margen en los plazos.</strong> Unos días de holgura evitan sustos en trámites.</li><li><strong>Los meses son aproximados.</strong> Al tener distinta duración, el número de meses es orientativo.</li></ul>',
    faq: [
      {
        q: '¿Qué significa incluir la fecha inicial?',
        a: 'Que el día de inicio cuenta como día 1; si lo incluyes, el resultado aumenta en un día.',
      },
      {
        q: '¿Se tienen en cuenta los años bisiestos?',
        a: 'Sí, se cuenta con el calendario real, por lo que el 29 de febrero se refleja correctamente.',
      },
    ],
  },
  anniversary: {
    description:
      '<p>Calcula cuánto tiempo ha pasado desde una fecha especial —una boda, el inicio de una relación o cualquier aniversario— y cuántos días faltan para el siguiente. Muestra años, meses, semanas y días.</p><p>Sirve para preparar celebraciones, planificar regalos o llevar un registro ordenado de fechas importantes.</p>',
    formula:
      '<h3>Cómo se calcula</h3><p>Se cuentan los días desde la fecha base hasta hoy y se descomponen en años, meses, semanas y días. Para el siguiente aniversario se toma la misma fecha del año en curso (o del siguiente si ya pasó).</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Anticipa los aniversarios redondos.</strong> Los de 1, 5 y 10 años requieren más preparación.</li><li><strong>Usa semanas y días.</strong> Para planes cercanos, las unidades cortas son más útiles.</li><li><strong>Agrupa varias fechas.</strong> Resulta cómodo para organizar los aniversarios familiares.</li></ul>',
    faq: [
      {
        q: '¿Cómo se cuenta el siguiente aniversario?',
        a: 'Si la fecha aún no ha llegado este año, se cuenta hasta ese día; si ya pasó, hasta la del año siguiente.',
      },
      {
        q: '¿Los años mostrados son exactos?',
        a: 'Se calculan con el calendario real; un año puede tener 365 o 366 días según el caso.',
      },
    ],
  },
  'json-prettifier': {
    description:
      '<p>Da formato legible a un JSON comprimido en una sola línea, añadiendo sangría y saltos de línea. Muy útil para revisar respuestas de API y archivos de configuración.</p><p>El contenido no cambia: solo se ordena. La sangría de 2 o 4 espacios es la más habitual.</p>',
    formula:
      '<h3>Cómo se usa</h3><p>Pega el JSON, elige la sangría y pulsa «Formatear». Si hay un error de sintaxis, se indica la línea problemática.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Dos espacios suelen bastar.</strong> Se lee bien y genera diferencias claras.</li><li><strong>Valida antes de formatear.</strong> Si aparece un error, revisa comas y comillas sin cerrar.</li><li><strong>Comprime al publicar.</strong> Una vez validado, minifica la versión que distribuyes.</li></ul>',
    faq: [
      {
        q: '¿Se modifican los datos al formatear?',
        a: 'No. Solo cambian espacios y saltos de línea; los valores y la estructura se mantienen.',
      },
      {
        q: '¿Se guarda el JSON que pego?',
        a: 'No. El proceso ocurre en tu navegador y no se envía a ningún servidor.',
      },
    ],
  },
  'json-minifier': {
    description:
      '<p>Elimina espacios, saltos de línea y sangría de un JSON ya formateado para reducir el tamaño del archivo sin cambiar su contenido. Ideal para distribuir o enviar datos.</p><p>Muy útil para aligerar respuestas de API y archivos de configuración.</p>',
    formula:
      '<h3>Cómo se usa</h3><p>Pega el JSON formateado y pulsa «Minificar». Verás el resultado en una línea, junto al tamaño original, el final y el porcentaje ahorrado.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Formato para desarrollar, minificado para publicar.</strong> Separar ambos usos simplifica el mantenimiento.</li><li><strong>Añade gzip.</strong> Comprimir la transferencia reduce aún más el peso.</li><li><strong>Revisa en la versión formateada.</strong> Las diferencias en una línea son difíciles de leer.</li></ul>',
    faq: [
      {
        q: '¿Se puede romper el JSON al minificar?',
        a: 'No: solo se eliminan espacios y saltos fuera de las cadenas, que se conservan intactas.',
      },
      {
        q: '¿Cuánto se reduce?',
        a: 'Depende del formato original; cuanto más sangrado, mayor ahorro. La herramienta muestra el porcentaje.',
      },
    ],
  },
  'json-generator': {
    description:
      '<p>Genera datos JSON de prueba a partir de los nombres de campo y la cantidad que indiques. Perfecto para mocks de API y pruebas de pantallas.</p><p>Puedes copiar o descargar el resultado y usarlo directamente en tus pruebas.</p>',
    formula:
      '<h3>Cómo se usa</h3><p>Indica la cantidad y los nombres de campo separados por comas, y pulsa «Generar». Obtendrás un array JSON con esos campos. Usa nombres alfanuméricos.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Usa los nombres reales.</strong> Si coinciden con tu esquema, la prueba sirve tal cual.</li><li><strong>Empieza con pocos registros.</strong> Revisa la forma y luego aumenta la cantidad.</li><li><strong>Son datos ficticios.</strong> No introduzcas información personal real.</li></ul>',
    faq: [
      {
        q: '¿Se guardan los datos generados?',
        a: 'No. La generación ocurre en el navegador y no se envía nada al servidor.',
      },
      {
        q: '¿Puedo usar nombres de campo con acentos?',
        a: 'JSON lo permite, pero para pruebas reproducibles se recomiendan nombres alfanuméricos.',
      },
    ],
  },
  'yaml-generator': {
    description:
      '<p>Genera datos YAML de prueba a partir de los nombres de campo y la cantidad indicada. Útil para esbozar configuraciones de aplicaciones y flujos de CI.</p><p>YAML representa la jerarquía con sangría, así que los espacios importan. Partir de una plantilla generada reduce errores.</p>',
    formula:
      '<h3>Cómo se usa</h3><p>Indica la cantidad y los nombres de campo separados por comas y pulsa «Generar». Copia o descarga el YAML resultante.</p>',
    tips:
      '<h3>Consejos prácticos</h3><ul><li><strong>Usa espacios, no tabuladores.</strong> YAML falla con tabulaciones.</li><li><strong>Trátalo como plantilla.</strong> Sustituye los valores por los reales antes de usar.</li><li><strong>Valida tras editar.</strong> Un comprobador de sintaxis evita sorpresas en el despliegue.</li></ul>',
    faq: [
      {
        q: '¿En qué se diferencia YAML de JSON?',
        a: 'Ambos representan datos, pero YAML usa sangría y admite comentarios; JSON es más estricto y sencillo de procesar por programas.',
      },
      {
        q: '¿Se guardan los datos generados?',
        a: 'No. Se generan en el navegador y no se envían al servidor.',
      },
    ],
  },
};
