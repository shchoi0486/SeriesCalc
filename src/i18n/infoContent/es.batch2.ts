import type { InfoContent } from './types';

/** es 본문 — 2차 배치. 해당 언어 독자를 위해 새로 쓴 요약.
 *  1차 배치(src/i18n/infoContent/es.ts)와 합쳐서 쓴다. */
export const esContentBatch2: InfoContent = {
  'base64-decoder': {
    description: '<p>Devuelve al texto original una cadena codificada en Base64. Resulta útil para leer rápidamente valores Base64 que aparecen en respuestas de API, registros o archivos de configuración.</p><p>El proceso se realiza en el navegador y el contenido no se envía a ningún servidor.</p>',
    formula: '<h3>Cómo se decodifica</h3><p>Cada grupo de 4 caracteres se convierte de nuevo en 3 bytes y se interpretan con la codificación de caracteres habitual (UTF-8). Se produce un error si <strong>la longitud no es múltiplo de 4</strong> o si hay caracteres ajenos a Base64.</p><p>Ejemplo: «SGVsbG8=» vuelve a ser «Hello».</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Copias incompletas:</strong> si falta un fragmento, la decodificación falla; selecciona la cadena entera.</li><li><strong>Si salen caracteres raros:</strong> comprueba que el texto original estuviera en UTF-8.</li><li><strong>Variante de URL:</strong> las cadenas con «-» o «_» son Base64 seguro para URL.</li></ul>',
    faq: [
      {
        q: 'Me da error y no decodifica.',
        a: 'La cadena está cortada o contiene caracteres que no son Base64. Quita espacios y saltos de línea e inténtalo de nuevo.',
      },
      {
        q: '¿Se pueden recuperar imágenes?',
        a: 'Se pueden mostrar como texto, pero no se reconstruye la imagen; habría que guardarla como archivo.',
      },
    ],
  },
  'base64-encoder': {
    description: '<p>Convierte texto en una cadena Base64. Se usa cuando hay que llevar datos binarios por canales que solo admiten texto: correo, JSON, URL o archivos de configuración.</p><p>La conversión ocurre en el navegador, así que nada de lo que escribes se envía a un servidor.</p>',
    formula: '<h3>Cómo se codifica</h3><p>Los datos se dividen en grupos de 6 bits y cada uno se representa con uno de los 64 caracteres <strong>A–Z, a–z, 0–9, + y /</strong>. Como 3 bytes (24 bits) se convierten en 4 caracteres, la salida es un 33 % más larga.</p><p>Ejemplo: «Hello» son 5 bytes y en Base64 quedan «SGVsbG8=». El «=» final ajusta la longitud a un múltiplo de 4.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Imágenes en JSON:</strong> los iconos pequeños se pueden incrustar directamente codificados.</li><li><strong>Ojo al tamaño:</strong> al crecer un 33 %, no sirve para archivos grandes.</li><li><strong>No es cifrado:</strong> cualquiera puede revertirlo; no lo uses para ocultar información.</li></ul>',
    faq: [
      {
        q: '¿Base64 es un cifrado?',
        a: 'No: es una codificación reversible sin clave. Para proteger datos confidenciales hace falta cifrarlos.',
      },
      {
        q: '¿Se guarda el texto convertido?',
        a: 'No. Se procesa en el navegador y no se envía a ningún servidor.',
      },
    ],
  },
  cagr: {
    description: '<p>El CAGR es la tasa media anual a la que habría crecido una inversión si lo hubiera hecho de forma compuesta y constante. Resume las subidas y bajadas de cada año en una sola cifra y permite comparar activos con periodos distintos en igualdad de condiciones.</p><p>Encaja bien con acciones, fondos o inmuebles mantenidos varios años. Es una medida del rendimiento pasado, no una promesa de resultados futuros.</p>',
    formula: '<h3>Fórmula</h3><p><strong>CAGR = (valor final ÷ valor inicial)<sup>1 ÷ años</sup> − 1</strong></p><p>Ejemplo: si 10.000 pasan a 25.000 en cinco años, 2,5<sup>1/5</sup> − 1 ≈ 20,1 %. No es «un 30 % anual» por dividir 1,5 entre 5: con capitalización, la media correcta se obtiene con la raíz del crecimiento total.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Comparar periodos distintos:</strong> un 50 % en tres años equivale a un 14,5 % anual y un 80 % en cinco años a un 12,5 %; el primero es más eficiente.</li><li><strong>La volatilidad es otra cosa:</strong> el CAGR oculta el camino. Acompáñalo de la desviación estándar o de la caída máxima.</li><li><strong>Con aportaciones:</strong> si hay entradas o salidas de dinero, el CAGR se aleja del rendimiento real.</li></ul>',
    faq: [
      {
        q: '¿Qué es la regla del 72?',
        a: 'Dividir 72 entre el CAGR da los años aproximados para duplicar el capital: al 12 % anual, unos 6 años.',
      },
      {
        q: '¿Puede ser negativo?',
        a: 'Sí. Si el valor final es menor que el inicial, el CAGR es negativo e indica una contracción media anual.',
      },
    ],
  },
  'coin-flip': {
    description: '<p>Cara o cruz al azar con un solo clic. Además del resultado, se cuentan los lanzamientos y se muestra la proporción entre cara y cruz, de modo que al repetir se aprecia cómo se reparte la probabilidad.</p><p>Sirve para decidir turnos, resolver una elección de dos opciones o practicar conceptos básicos de probabilidad.</p>',
    formula: '<h3>Probabilidad</h3><p>En una moneda justa <strong>P(cara) = P(cruz) = 0,5</strong>. Por la ley de los grandes números, cuantos más lanzamientos se acumulan, más se acerca la proporción al 50:50.</p><p>La probabilidad de que salga el mismo lado n veces seguidas es (1/2)ⁿ, y cada lanzamiento es independiente de los anteriores.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Elección justa:</strong> ideal cuando las dos opciones valen lo mismo.</li><li><strong>Turnos:</strong> decide rápido el orden de un juego o de una tarea.</li><li><strong>Repite:</strong> un solo lanzamiento se desvía con facilidad; tres o cinco y la mayoría da una impresión más justa.</li></ul>',
    faq: [
      {
        q: '¿Está trucada a favor de cara?',
        a: 'No. Se genera un número entre 0 y 1 en cada lanzamiento: por debajo de 0,5 es cara y por encima, cruz, al 50 %.',
      },
      {
        q: '¿Se guardan los resultados?',
        a: 'Solo mientras la página está abierta; al recargarla, el contador vuelve a cero.',
      },
    ],
  },
  'color-picker': {
    description: '<p>Un selector que convierte entre HEX, RGB y HSL y previsualiza el color al instante. Aunque no conozcas el código, basta elegir el color con el selector para ver sus valores en los tres formatos.</p><p>Resulta útil para definir el color de marca de un sitio, mantener una paleta coherente en un diseño o comprobar el contraste entre texto y fondo.</p>',
    formula: '<h3>Cómo se convierte</h3><p><strong>HEX → RGB:</strong> se pasa cada par de dígitos hexadecimales a decimal. Por ejemplo, #FF8000 es R=255, G=128 y B=0.</p><p><strong>RGB → HSL:</strong> a partir del máximo y el mínimo de los valores RGB se obtienen tono (H), saturación (S) y luminosidad (L). La saturación indica la viveza y la luminosidad la cercanía al blanco o al negro.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>HEX:</strong> el formato más común en web (#RRGGBB) y válido en CSS tal cual.</li><li><strong>HSL:</strong> facilita crear variantes de una paleta cambiando brillo y saturación.</li><li><strong>Contraste:</strong> una relación de 4,5:1 o más entre texto y fondo hace la página legible para la mayoría.</li></ul>',
    faq: [
      {
        q: '¿Se puede usar HEX de 3 dígitos (#FFF)?',
        a: 'Sí: cada dígito se duplica, así que #FFF equivale a #FFFFFF.',
      },
      {
        q: '¿Se puede indicar transparencia?',
        a: 'Esta pantalla no gestiona la opacidad; para eso usa RGBA o HEX de 8 dígitos.',
      },
    ],
  },
  'currency-converter': {
    description: '<p>Cambiar dinero para un viaje, comprar en una tienda extranjera, enviar una remesa o invertir fuera exige convertir divisas con frecuencia. Esta calculadora admite seis monedas —dólar, euro, yen, yuan, won y libra— y muestra un importe en todas ellas a la vez.</p><p>El tipo mostrado es el medio de mercado o, si no se puede consultar, un valor de referencia, útil para hacerse una idea. Para un cambio o una transferencia real hay que mirar el tipo de la entidad, con comisiones y margen incluidos.</p>',
    formula: '<h3>Cómo se calcula</h3><p><strong>Importe convertido = importe × tipo de la divisa destino ÷ tipo de la divisa base</strong>, tomando el precio de una unidad en la tabla de tipos.</p><p>Ejemplo: con 1 USD = 1.350 KRW, 100 USD son 135.000 KRW y 1.000.000 KRW equivalen a unos 740,74 USD.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Suma las comisiones:</strong> casas de cambio y bancos incluyen margen en el tipo; compara el importe final que recibes.</li><li><strong>Revisa la hora del tipo:</strong> bajo el resultado aparece la actualización; si es antigua, vuelve a comprobarla antes de operar.</li><li><strong>Los importes pequeños notan más el margen:</strong> a veces conviene cambiar una cantidad mayor de una vez.</li></ul>',
    faq: [
      {
        q: '¿Puedo cambiar dinero con este tipo?',
        a: 'No: es un tipo de referencia. En una operación real se aplican el tipo y las comisiones de la entidad.',
      },
      {
        q: '¿El tipo de cambio cambia todos los días?',
        a: 'Sí, se mueve con el mercado. Como aquí se actualiza una vez al día, comprueba el último tipo antes de una operación importante.',
      },
    ],
  },
  'discount-calculator': {
    description: '<p>Sirve para saber al instante cuánto se paga y cuánto se ahorra con una rebaja, y también para lo contrario: a partir de lo que se pagó, calcular qué porcentaje se aplicó. Con dos modos, cubre las dos preguntas habituales de cualquier compra.</p><p>Evita hacer cuentas de cabeza en cada escaparate y ayuda a comparar cupones o a revisar cómo se fijan los precios en una tienda.</p>',
    formula: '<h3>Fórmulas</h3><p><strong>Descuento = precio original × (porcentaje ÷ 100)</strong> y <strong>precio final = precio original − descuento</strong>.</p><p>En sentido inverso, <strong>descuento (%) = (precio original − importe pagado) ÷ precio original × 100</strong>. Ejemplo: un artículo de 50.000 KRW comprado por 40.000 KRW tiene un descuento del (50.000 − 40.000) ÷ 50.000 × 100 = 20 %.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Los descuentos no se suman:</strong> «30 % y luego otro 20 %» equivalen a un 44 % (1 − 0,7 × 0,8), no al 50 %.</li><li><strong>El orden importa:</strong> cuando se acumulan descuentos de tarjeta, cupones y puntos, el importe final cambia según el orden.</li><li><strong>Cuidado con las falsas rebajas:</strong> conocer el precio habitual permite distinguir una oferta real.</li></ul>',
    faq: [
      {
        q: '¿Conviene comparar por porcentaje o por importe?',
        a: 'En compras grandes, por importe descontado; al comparar varios artículos, por el ahorro total, que refleja mejor la realidad.',
      },
      {
        q: '¿Se puede pasar un precio con impuestos a precio rebajado con impuestos?',
        a: 'Sí: calcula aquí el precio rebajado y aplica después el tipo de impuesto correspondiente.',
      },
    ],
  },
  'energy-converter': {
    description: '<p>La energía se expresa con unidades distintas según el contexto: kcal en los alimentos, kWh en la factura de la luz, J o BTU en ingeniería térmica. Este conversor lleva un solo valor a las siete unidades a la vez para evitar malentendidos por cambio de unidad.</p><p>Sirve para comparar la energía de una etiqueta nutricional con el consumo de un electrodoméstico o para leer especificaciones extranjeras de calderas y equipos de climatización.</p>',
    formula: '<h3>Relaciones de conversión</h3><p><strong>1 cal = 4,184 J</strong>, <strong>1 kcal = 4.184 J = 4,184 kJ</strong>, <strong>1 Wh = 3.600 J</strong>, <strong>1 kWh = 3,6 MJ</strong> y <strong>1 BTU ≈ 1.055 J</strong>. Todas las conversiones se apoyan en el julio.</p><p>Ejemplo: 2 kWh son 2 × 3.600 = 7.200 kJ; al contrario, 1.000 J son 1.000 ÷ 4.184 ≈ 0,239 kcal.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>La «Caloría» de las etiquetas es kcal:</strong> la C mayúscula indica kilocalorías, mil veces la cal de la física.</li><li><strong>Consumo de electrodomésticos:</strong> una bombilla LED de 10 W durante 8 horas son 80 Wh; un aire acondicionado de 1 kW durante 8 horas, 8 kWh.</li><li><strong>Combustibles:</strong> 1 L de gasolina ronda las 8.900 kcal (unos 37.000 kJ) y una batería de 100 kWh equivale a unos 400 km de autonomía.</li></ul>',
    faq: [
      {
        q: '¿Cuándo se usa kcal y cuándo cal?',
        a: 'Para alimentación y ejercicio se usa kcal; en química y física, cal o J. Como la diferencia es de mil veces, conviene fijarse en el símbolo.',
      },
      {
        q: '¿En qué se diferencian kWh y kW?',
        a: 'kW es la potencia instantánea y kWh la energía consumida durante un periodo. Un equipo de 1 kW durante una hora gasta 1 kWh.',
      },
    ],
  },
  'fraction-calculator': {
    description: '<p>Calculadora que suma, resta, multiplica y divide dos fracciones. Muestra el resultado como fracción simplificada y como decimal, además de los pasos intermedios.</p><p>Resulta práctica para ajustar cantidades de una receta, calcular proporciones o comprobar los deberes de matemáticas.</p>',
    formula: '<h3>Fórmulas</h3><p>Suma y resta: se reducen a común denominador y se operan los numeradores, <strong>a/b ± c/d = (a×d ± c×b) ÷ (b×d)</strong>.</p><p>Multiplicación: <strong>(a/b) × (c/d) = (a×c) ÷ (b×d)</strong>.</p><p>División: se multiplica por el inverso, <strong>(a/b) ÷ (c/d) = (a×d) ÷ (b×c)</strong>.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Simplifica antes:</strong> trabajar con números más pequeños reduce los errores.</li><li><strong>Dividir es multiplicar por el inverso:</strong> recuérdalo para no confundir la operación.</li><li><strong>Compara con el decimal:</strong> el resultado decimal ayuda a ver de un vistazo qué fracción es mayor.</li></ul>',
    faq: [
      {
        q: '¿Se pueden introducir números mixtos?',
        a: 'En esta pantalla hay que escribirlos como fracción impropia (7/3); si los conviertes antes, el cálculo sale igual.',
      },
      {
        q: '¿Qué pasa si el denominador es 0?',
        a: 'La operación no está definida, así que no se puede calcular; usa un denominador distinto de cero.',
      },
    ],
  },
  'inflation-calculator': {
    description: '<p>Muestra cuánto vale hoy un importe de años atrás según la evolución de los precios. A partir de los índices y de los años transcurridos calcula el multiplicador de precios, la variación del poder adquisitivo y la inflación media anual.</p><p>Sirve para comparar dinero en momentos distintos: cuánto equivale hoy el sueldo de hace diez años o cuánto habrá que acumular para la jubilación si los precios suben.</p>',
    formula: '<h3>Fórmulas</h3><p>Multiplicador: <strong>índice actual ÷ índice pasado</strong>.</p><p>Poder adquisitivo actual: <strong>importe pasado × multiplicador</strong>.</p><p>Inflación media anual: <strong>(índice actual ÷ índice pasado)<sup>1 ÷ años</sup> − 1</strong>.</p><p>Ejemplo: si el índice pasa de 100 a 121 en cinco años, el multiplicador es 1,21 y la tasa media 1,21<sup>1/5</sup> − 1 ≈ 3,9 %.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Misma serie:</strong> mezclar años base distintos desvirtúa el cálculo.</li><li><strong>Media geométrica:</strong> como los precios se componen, la media simple no refleja la realidad.</li><li><strong>Objetivos en moneda futura:</strong> añade la inflación al objetivo actual antes de planificar.</li></ul>',
    faq: [
      {
        q: '¿Dónde consigo los índices de precios?',
        a: 'En los institutos de estadística: el INE publica el IPC en España y la BLS en Estados Unidos, entre otros.',
      },
      {
        q: '¿Por qué sale menos de lo que percibo?',
        a: 'El índice usa una cesta media de gasto; si tu presupuesto pesa más en restaurantes o vivienda, la sensación difiere.',
      },
    ],
  },
  'interest-rate-calculator': {
    description: '<p>Convierte tipos de interés anuales, mensuales y diarios entre sí y calcula el tipo efectivo teniendo en cuenta la capitalización. Permite comparar productos financieros que se anuncian con unidades distintas.</p><p>Resulta útil al comparar depósitos y préstamos o al comprobar qué supone en términos anuales un «interés diario» o «mensual» de una tarjeta o un pago a plazos.</p>',
    formula: '<h3>Fórmulas</h3><p>Conversión nominal: <strong>anual = mensual × 12 = diario × 365</strong>.</p><p>Tipo efectivo: <strong>i<sub>ef</sub> = (1 + nominal ÷ n)<sup>n</sup> − 1</strong>, con n capitalizaciones al año.</p><p>Ejemplo: un nominal del 5 % con capitalización mensual (n = 12) da (1 + 0,05 ÷ 12)<sup>12</sup> − 1 ≈ 5,116 %.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Anualiza siempre:</strong> las cifras diarias o mensuales parecen pequeñas; pásalas a año antes de decidir.</li><li><strong>Compara en efectivo:</strong> con frecuencias de capitalización distintas, usa el tipo efectivo y no el nominal.</li><li><strong>Incluye comisiones:</strong> suma apertura, mantenimiento y amortización anticipada al comparar el coste total.</li></ul>',
    faq: [
      {
        q: '¿Qué diferencia hay entre interés simple y compuesto?',
        a: 'En el simple solo genera intereses el capital; en el compuesto, los intereses también. La diferencia crece con el plazo.',
      },
      {
        q: '¿Cómo se obtiene el tipo real?',
        a: 'Restando la inflación al nominal; de forma exacta, (1 + nominal) ÷ (1 + inflación) − 1.',
      },
    ],
  },
  'internet-speed-test': {
    description: '<p>Muestra una referencia de la velocidad de bajada y subida de tu conexión, junto con la latencia (ping). Sirve para comprobar si la línea de casa u oficina se acerca a la velocidad contratada y si los juegos en línea o las videollamadas irán con fluidez.</p><p>El test funciona como simulación y no mide el tráfico real. Para cifras exactas hay que usar un servicio de medición específico.</p>',
    formula: '<h3>Cómo leer los datos</h3><p>El <strong>ping</strong> es el tiempo de ida y vuelta hasta el servidor en milisegundos: cuanto menor, más rápida la respuesta, algo clave en juegos y llamadas.</p><p>La <strong>velocidad (Mbps)</strong> indica cuántos datos se transfieren por segundo; 8 Mbps equivalen a 1 MB/s. La bajada es la recepción y la subida, el envío desde tu equipo.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Prueba por cable:</strong> evita las interferencias del Wi-Fi y estabiliza el resultado.</li><li><strong>Para los demás equipos:</strong> el streaming y las actualizaciones en segundo plano consumen ancho de banda.</li><li><strong>Referencias:</strong> 5 a 10 Mbps para web y HD, 25 Mbps para 4K, 10 a 20 Mbps para videollamadas y menos de 20 ms de ping para jugar.</li></ul>',
    faq: [
      {
        q: '¿Por qué mido menos de lo contratado?',
        a: 'Influyen el Wi-Fi, el uso de otros equipos y la congestión por horas. Repite la medición y compara media y mínimo.',
      },
      {
        q: '¿Este resultado es la velocidad real?',
        a: 'No: los valores de esta página son una simulación. Para una medición real usa un servicio especializado.',
      },
    ],
  },
  'invoice-generator': {
    description: '<p>Basta introducir los datos de la empresa, del cliente y los conceptos para obtener una factura con subtotal, impuestos y total calculados, lista para imprimir. Todo se hace en el navegador, sin abrir una hoja de cálculo ni un programa de contabilidad.</p><p>Resulta práctico para autónomos y pequeños negocios que necesitan preparar rápido el documento que respalda un trabajo y su cobro.</p>',
    formula: '<h3>Cómo se calcula</h3><p>Para cada concepto se multiplica <strong>cantidad × precio unitario</strong> y el conjunto forma el subtotal. Después, <strong>impuesto = subtotal × tipo ÷ 100</strong> y <strong>total = subtotal + impuesto</strong>.</p><p>Ejemplo: con un subtotal de 10.000 y un tipo del 10 %, el impuesto es 1.000 y el total 11.000. Los conceptos exentos deben llevar un 0 %.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Conceptos claros:</strong> describe cada partida para que el cliente entienda qué paga.</li><li><strong>Número y fecha:</strong> una numeración correlativa facilita el seguimiento de los cobros.</li><li><strong>Usa las notas:</strong> incluye vencimiento, cuenta bancaria y condiciones para evitar disputas.</li></ul>',
    faq: [
      {
        q: '¿Se guarda la factura creada?',
        a: 'No: al cerrar la página se pierden los datos. Imprímela o guárdala en PDF antes de salir.',
      },
      {
        q: '¿Qué tipo de impuesto debo aplicar?',
        a: 'El tipo general que corresponda a la operación; si está exenta, indica 0 %.',
      },
    ],
  },
  'ip-lookup': {
    description: '<p>Muestra la IP pública de tu conexión y la información que se deduce de ella: país, región, ciudad y proveedor. Viene bien para ver cómo te ve internet.</p><p>También sirve para comprobar si la VPN está activa o si la IP cambia al salir de una red corporativa.</p>',
    formula: '<h3>Cómo funciona</h3><p>Al abrir la página, el navegador consulta un servicio externo y muestra la IP pública devuelta junto con su ubicación. La ubicación se estima a partir del bloque de direcciones asignado, sin precisión de calle.</p><p>Con VPN o datos móviles pueden aparecer el servidor de salida o la zona de la operadora en lugar de tu ubicación real.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Comprobar la VPN:</strong> al activarla, el país y el proveedor que se muestran cambian por los del servidor.</li><li><strong>Privacidad:</strong> publicar tu IP pública revela la zona aproximada; cuidado al compartir capturas.</li><li><strong>IP fija:</strong> si al actualizar no cambia, es probable que sea fija o de larga duración.</li></ul>',
    faq: [
      {
        q: '¿Se puede saber la dirección exacta?',
        a: 'No: se muestra una ubicación aproximada a nivel de ciudad o país según el proveedor.',
      },
      {
        q: '¿Cambia la dirección IP?',
        a: 'En muchas conexiones cambia al reconectar o con el tiempo; con una IP fija contratada, no.',
      },
    ],
  },
  'kinetic-energy-calculator': {
    description: '<p>Calcula la energía que posee un cuerpo en movimiento. Admite el caso lineal, con masa y velocidad, y el rotacional, con momento de inercia y velocidad angular.</p><p>Como la energía cinética crece con el cuadrado de la velocidad, al duplicarla la energía se multiplica por cuatro. Resulta útil para estimar distancias de frenado, valorar riesgos en colisiones o diseñar motores y volantes de inercia.</p>',
    formula: '<h3>Fórmulas</h3><p>Movimiento lineal: <strong>E<sub>k</sub> = ½mv²</strong> (m en kg, v en m/s, resultado en J).</p><p>Movimiento rotacional: <strong>E<sub>k</sub> = ½Iω²</strong> (I en kg·m², ω en rad/s).</p><p>Ejemplo: un coche de 1.000 kg a 72 km/h (20 m/s) tiene E<sub>k</sub> = ½ × 1.000 × 20² = 200.000 J.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>La velocidad pesa el doble:</strong> al duplicarla, la energía se cuadruplica y la distancia de frenado crece mucho.</li><li><strong>Unifica unidades:</strong> pasa los km/h a m/s dividiendo entre 3,6 antes de calcular.</li><li><strong>Cuerpos giratorios:</strong> con la misma masa, cuanto más lejos del eje está la masa, mayor es el momento de inercia y la energía almacenada.</li></ul>',
    faq: [
      {
        q: '¿Puede salir una energía negativa?',
        a: 'No, porque se usa el cuadrado de la velocidad. Si se trabaja con magnitudes vectoriales, el signo indica el sentido del movimiento.',
      },
      {
        q: '¿En qué se diferencia de la energía potencial?',
        a: 'La cinética proviene del movimiento y la potencial de la posición o la deformación. Sin rozamiento, su suma se mantiene constante.',
      },
    ],
  },
  'molarity-calculator': {
    description: '<p>Calcula la molaridad de una disolución en mol/L. Ofrece dos caminos: introducir directamente los moles y el volumen, o partir de la masa de soluto y su masa molar para obtener los moles.</p><p>Se usa a menudo al preparar reactivos en el laboratorio, al calcular concentraciones o al planificar diluciones.</p>',
    formula: '<h3>Fórmulas</h3><p>Molaridad: <strong>c = n ÷ V</strong> (n en mol, V en litros, resultado en mol/L).</p><p>Desde la masa: se calcula <strong>n = m ÷ M</strong> (m en g, M en g/mol) y se sustituye en c = n ÷ V.</p><p>Ejemplo: 4 g de NaOH (masa molar 40) disueltos hasta 0,5 L dan n = 0,1 mol y c = 0,1 ÷ 0,5 = 0,2 mol/L.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>El volumen es el total:</strong> se divide por el volumen final de la disolución, no por el del disolvente.</li><li><strong>Diluciones:</strong> como los moles no cambian al diluir, se cumple c₁V₁ = c₂V₂.</li><li><strong>Masa molar:</strong> en hidratos o mezclas, usa la del compuesto que realmente se disuelve.</li></ul>',
    faq: [
      {
        q: '¿En qué se diferencia de la concentración en % masa?',
        a: 'La molaridad indica moles por litro de disolución y el porcentaje en masa, la masa de soluto respecto a la disolución. Como el volumen cambia con la temperatura, conviene tenerlo en cuenta.',
      },
      {
        q: '¿Cómo paso a mM o µM?',
        a: 'Multiplica por 1.000 para mmol/L (mM) y por 1.000.000 para µmol/L (µM).',
      },
    ],
  },
  notepad: {
    description: '<p>Un bloc para apuntar cualquier idea mientras el navegador está abierto. El contenido se guarda solo y sigue ahí aunque cierres la pestaña.</p><p>Muestra caracteres, palabras, líneas y bytes mientras escribes, lo que resulta útil cuando hay un límite de caracteres. Vale para ideas rápidas, listas de tareas o guardar un fragmento de código.</p>',
    formula: '<h3>Cómo se guarda y se cuenta</h3><p>El texto se guarda en el almacenamiento local del navegador (localStorage). Un segundo después de dejar de escribir se graba solo y, al volver a abrir el navegador, el contenido se recupera.</p><p>Los caracteres se cuentan por longitud del texto, las palabras por separación con espacios y los bytes en UTF-8. Como cada carácter no ASCII ocupa varios bytes, el número de bytes supera al de caracteres.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Al momento:</strong> apunta ideas en reuniones o desplazamientos sin abrir otra app.</li><li><strong>Límites de caracteres:</strong> comprueba la longitud antes de publicar en redes o rellenar un formulario.</li><li><strong>Precaución:</strong> no guardes contraseñas ni datos personales sensibles.</li></ul>',
    faq: [
      {
        q: '¿Puedo ver la nota en otro dispositivo?',
        a: 'No: cada navegador guarda sus propios datos. Si quieres compartirla, cópiala y envíala.',
      },
      {
        q: '¿Qué pasa si borro los datos del navegador?',
        a: 'Las notas se eliminan con ellos. Antes conviene copiar lo importante a un archivo de texto.',
      },
    ],
  },
  npsh: {
    description: '<p>Calcula el NPSH (altura neta positiva de succión), el indicador de si una bomba puede aspirar el líquido sin problemas. Compara el NPSH disponible con el requerido por la bomba para valorar el margen frente a la cavitación.</p><p>La cavitación aparece cuando la presión del líquido baja de su presión de vapor: forma burbujas, reduce el rendimiento y daña el rodete y la carcasa. Comprobarlo es imprescindible al elegir y situar una bomba.</p>',
    formula: '<h3>Fórmula</h3><p><strong>NPSHa = (P<sub>s</sub> − P<sub>v</sub>) ÷ (ρ × g) ± H<sub>s</sub> − H<sub>l</sub></strong></p><p>P<sub>s</sub> es la presión absoluta en la aspiración, P<sub>v</sub> la presión de vapor, ρ la densidad, g la gravedad (9,81 m/s²), H<sub>s</sub> el desnivel entre el líquido y la bomba y H<sub>l</sub> la pérdida por fricción. Si el líquido está por encima de la bomba, H<sub>s</sub> suma; si está por debajo, resta.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Reduce la aspiración:</strong> colocar el depósito cerca y alto respecto a la bomba aumenta el margen.</li><li><strong>Tubería más ancha:</strong> un diámetro mayor baja la velocidad y la pérdida por fricción.</li><li><strong>Controla la temperatura:</strong> al subir, crece la presión de vapor y baja el NPSHa.</li></ul>',
    faq: [
      {
        q: '¿Qué debe ser mayor, NPSHa o NPSHr?',
        a: 'El disponible debe superar al requerido; si la diferencia es pequeña, el riesgo de cavitación aumenta.',
      },
      {
        q: '¿Cuánto margen conviene dejar?',
        a: 'Se recomienda al menos 1 m de margen, y más en instalaciones con condiciones exigentes.',
      },
    ],
  },
  'password-generator': {
    description: '<p>Combina mayúsculas, minúsculas, números y símbolos para crear al instante una contraseña aleatoria difícil de adivinar. Basta elegir la longitud y los tipos de caracteres para obtener un valor distinto cada vez.</p><p>Si reutilizas la misma contraseña en varios servicios, este es un buen momento para cambiarla por una distinta en cada uno. El valor desaparece al cerrar la página, así que guárdalo de inmediato en tu gestor de contraseñas.</p>',
    formula: '<h3>Cómo se genera</h3><p>Los tipos de caracteres elegidos se reúnen en un conjunto y se extraen al azar tantas veces como indique la longitud. El número de combinaciones es <strong>tamaño del conjunto<sup>longitud</sup></strong>: cada carácter adicional multiplica la dificultad de un ataque por fuerza bruta.</p><p>Ejemplo: con 94 caracteres posibles y longitud 12 hay unas 94¹² ≈ 4,8×10²³ combinaciones.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Prioriza la longitud:</strong> alargar la contraseña refuerza más que añadir símbolos.</li><li><strong>No la reutilices:</strong> una contraseña distinta por servicio evita que una filtración afecte a las demás.</li><li><strong>Revísalas de vez en cuando:</strong> en cuentas importantes, cambiar cada pocos años es una buena precaución.</li></ul>',
    faq: [
      {
        q: '¿La contraseña se envía a un servidor?',
        a: 'No. Se genera íntegramente en el navegador y no sale de tu dispositivo.',
      },
      {
        q: '¿Qué longitud es recomendable?',
        a: 'Para servicios habituales, entre 12 y 16 caracteres; para banca o trabajo, 16 o más.',
      },
    ],
  },
  'percentage-calculator': {
    description: '<p>Reúne en un solo lugar los cálculos con porcentajes: «cuánto es el B% de A», «qué porcentaje es A de B» y «cuánto queda al subir o bajar A un B%».</p><p>Sirve para descuentos en una compra, variaciones de ventas o proporciones de una encuesta, tanto en lo cotidiano como en el trabajo.</p>',
    formula: '<h3>Fórmulas</h3><p><strong>B% de A = A × (B ÷ 100)</strong>, <strong>qué % es A de B = A ÷ B × 100</strong> y <strong>A ± B% = A × (1 + B ÷ 100)</strong>.</p><p>Ejemplo: el 30 % de 200.000 es 200.000 × 0,3 = 60.000. La variación es (valor nuevo − valor anterior) ÷ valor anterior × 100, así que pasar de 50 a 60 es un 20 % más.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>No mezcles % y puntos:</strong> subir del 3 % al 5 % son 2 puntos, aunque en términos relativos sea cerca de un 67 % más.</li><li><strong>Descuentos encadenados:</strong> 30 % y luego 20 % equivalen a un 44 % (1 − 0,7 × 0,8), no al 50 %.</li><li><strong>Cálculo inverso:</strong> el precio original se obtiene dividiendo el rebajado entre (1 − tasa).</li></ul>',
    faq: [
      {
        q: '¿Se puede dividir entre cero?',
        a: 'No. Si B es 0 en «qué % es A de B», la operación no está definida.',
      },
      {
        q: '¿Admite porcentajes con decimales?',
        a: 'Sí, por ejemplo 12,5 %.',
      },
    ],
  },
  'power-converter': {
    description: '<p>La potencia también se mide con unidades distintas según el caso: W en los electrodomésticos, hp en los motores, kW o MW en las instalaciones y BTU/h en la climatización. Este conversor pasa un valor a las cinco unidades a la vez y evita errores al comparar catálogos extranjeros con normas locales.</p><p>Es útil para elegir motores y generadores, estimar el coste eléctrico o comparar la capacidad de equipos de aire acondicionado.</p>',
    formula: '<h3>Relaciones de conversión</h3><p><strong>1 kW = 1.000 W</strong>, <strong>1 MW = 1.000 kW</strong>, <strong>1 hp (mecánico) = 745,7 W</strong> y <strong>1 BTU/h = 0,293 W</strong>. Todas las conversiones se apoyan en el vatio.</p><p>Ejemplo: 150 hp son 150 × 0,7457 = 111,86 kW; al contrario, 2,5 kW son 2,5 × 1,341 ≈ 3,35 hp.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Potencia cotidiana:</strong> una bombilla LED de 10 a 20 W, un ventilador de 50 a 100 W y un aire acondicionado de 800 a 2.000 W.</li><li><strong>Ojo con el tipo de hp:</strong> el mecánico son 745,7 W, el eléctrico 746 W y el métrico (PS) 735,5 W. Comprueba la norma de la fuente.</li><li><strong>Selección de equipos:</strong> al elegir un motor conviene añadir un margen de seguridad y, al calcular la potencia de entrada, tener en cuenta el factor de potencia y el rendimiento.</li></ul>',
    faq: [
      {
        q: '¿En qué se diferencian kW y kWh?',
        a: 'kW es la potencia instantánea y kWh la energía consumida en un periodo; la factura eléctrica se calcula en kWh.',
      },
      {
        q: '¿Se puede pasar de BTU/h a vatios?',
        a: 'Sí: multiplica los BTU/h por 0,293 para obtener vatios, porque 1 BTU/h ≈ 0,293 W.',
      },
    ],
  },
  'pump-power': {
    description: '<p>A partir del caudal, la altura manométrica y la densidad del fluido, calcula la potencia al eje que necesita la bomba y la potencia del motor, teniendo en cuenta su rendimiento. Es una primera referencia para seleccionar una bomba.</p><p>Sirve para diseñar instalaciones, evaluar el consumo o comprobar la capacidad de una bomba existente.</p>',
    formula: '<h3>Fórmulas</h3><p>Potencia teórica: <strong>P = ρ × g × Q × H ÷ 1000</strong> (kW, con ρ en kg/m³, Q en m³/s, H en m y g = 9,81 m/s²).</p><p>Con rendimientos: <strong>P<sub>eje</sub> = P ÷ η<sub>bomba</sub></strong> y <strong>P<sub>motor</sub> = P<sub>eje</sub> ÷ η<sub>motor</sub></strong>.</p><p>Ejemplo: bombear agua a 0,01 m³/s (36 m³/h) con 20 m de altura exige 9,81 × 0,01 × 20 ≈ 1,96 kW teóricos.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Añade margen:</strong> en la práctica se suma un 10 a 20 % de seguridad al elegir el motor.</li><li><strong>Caudal en m³/s:</strong> si lo tienes en m³/h, divídelo entre 3.600.</li><li><strong>Densidad real:</strong> con líquidos distintos del agua o a alta temperatura, usa la densidad de trabajo.</li></ul>',
    faq: [
      {
        q: '¿Qué diferencia hay entre potencia al eje y del motor?',
        a: 'La del eje es la que entrega la bomba y la del motor incluye las pérdidas del motor, por eso es mayor.',
      },
      {
        q: '¿Qué rendimientos se usan?',
        a: 'En bombas centrífugas habituales, entre el 50 y el 80 %; en motores, entre el 85 y el 95 %. Prioriza los datos de la ficha técnica.',
      },
    ],
  },
  'qr-generator': {
    description: '<p>Escribe un texto o una URL y obtén un código QR que cualquier móvil puede leer con la cámara. Un enlace web, un contacto o un mensaje breve caben en una sola imagen.</p><p>El código se descarga en PNG y sirve para tarjetas, carteles, cartas de menú o folletos. Todo ocurre en el navegador, sin registro ni instalación.</p>',
    formula: '<h3>Cómo funciona</h3><p>El texto se codifica en una cuadrícula de módulos blancos y negros según la norma QR. <strong>A más información, módulos más pequeños</strong> y mayor resolución necesaria para leerlos.</p><p>Existen cuatro niveles de corrección de errores; esta herramienta usa M (recupera cerca del 15 %). Para usos donde el código puede ensuciarse o dañarse conviene un nivel superior.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Cuanto más corto, mejor:</strong> con un acortador de URL los módulos quedan más grandes y se leen con más facilidad.</li><li><strong>Deja margen:</strong> sin la zona de silencio alrededor del código, el lector no localiza bien las esquinas.</li><li><strong>Pruébalo antes de imprimir:</strong> escanéalo en pantalla con el móvil antes de mandarlo a papel.</li></ul>',
    faq: [
      {
        q: '¿Se guarda el código que genero?',
        a: 'No. La imagen se crea en el navegador y no se envía a ningún servidor; descárgala cuando la necesites.',
      },
      {
        q: '¿Admite acentos y otros alfabetos?',
        a: 'Sí, admite UTF-8, pero cada carácter no ASCII ocupa más espacio y hace los módulos más densos.',
      },
    ],
  },
  'random-email-generator': {
    description: '<p>Genera direcciones de correo aleatorias para pruebas, registros o para proteger la privacidad. Puedes elegir entre dominios habituales o escribir uno propio y obtener direcciones con el formato que necesites.</p><p>Combina adjetivos, sustantivos y números para que el usuario resulte natural y fácil de recordar, y sirve para preparar cuentas de prueba en desarrollo y control de calidad.</p>',
    formula: '<h3>Cómo se genera</h3><p>La dirección sigue el formato <strong>usuario@dominio</strong>, donde el usuario se compone de «adjetivo + sustantivo + número». El número de combinaciones depende de la cantidad de palabras y de dígitos: cuantos más dígitos, menos probable es repetir.</p><p>Ejemplo: con 20 adjetivos, 30 sustantivos y 3 dígitos hay 20 × 30 × 1.000 = 600.000 combinaciones posibles.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Desarrollo y pruebas:</strong> útiles para comprobar formularios o registrar lotes de cuentas de prueba.</li><li><strong>Desechables:</strong> en sitios poco fiables, una dirección temporal protege tu bandeja de entrada.</li><li><strong>Cuidado:</strong> estas direcciones no existen y no reciben correo; si necesitas recibirlo, usa un servicio de correo temporal.</li></ul>',
    faq: [
      {
        q: '¿Llegan correos a estas direcciones?',
        a: 'No: son direcciones ficticias, solo con apariencia real.',
      },
      {
        q: '¿Cuántas puedo generar a la vez?',
        a: 'Hasta 50 en una sola tanda.',
      },
    ],
  },
  'random-number-generator': {
    description: '<p>Elige un rango y una cantidad para obtener números al azar. Sirve para sorteos, muestreos o datos de prueba, y admite opciones para evitar repetidos y ordenar los resultados.</p><p>Es una herramienta de uso general, tanto para decidir un orden en un juego como para preparar datos de prueba en desarrollo.</p>',
    formula: '<h3>Cómo se genera</h3><p>La fórmula base es <strong>random = floor(random() × (max − min + 1)) + min</strong>: se toma un número entre 0 y 1, se multiplica por la amplitud del rango, se redondea hacia abajo y se suma el mínimo.</p><p>Si se prohíben repetidos, se registran los valores ya obtenidos y se vuelve a tirar cuando coinciden. La cantidad no puede superar el tamaño del rango.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Sorteos:</strong> con «sin repetidos» y orden ascendente obtienes una lista de ganadores clara.</li><li><strong>Datos de prueba:</strong> generar valores dentro de un rango ahorra tiempo al probar una aplicación.</li><li><strong>Cuidado:</strong> para sorteos oficiales o autenticación usa un generador criptográficamente seguro (crypto.getRandomValues).</li></ul>',
    faq: [
      {
        q: '¿Qué pasa si el mínimo es mayor que el máximo?',
        a: 'Se intercambian automáticamente para tratar el rango correcto, así que el resultado siempre es válido.',
      },
      {
        q: '¿Los números están sesgados?',
        a: 'Cada valor se elige de forma independiente con la misma probabilidad, así que el sesgo estadístico es despreciable.',
      },
    ],
  },
  'random-string-generator': {
    description: '<p>Crea al instante cadenas aleatorias para usar como tokens de seguridad, contraseñas, claves de API o identificadores temporales. Solo hay que elegir los tipos de carácter y fijar longitud y cantidad.</p><p>En desarrollo y operaciones resulta útil para emitir contraseñas temporales, generar tokens de sesión o preparar datos de prueba.</p>',
    formula: '<h3>Cómo se genera</h3><p>Se forma un conjunto con los tipos de carácter elegidos y se extraen al azar tantas posiciones como indique la longitud. Con un conjunto de tamaño N y longitud L, el número de cadenas posibles es <strong>N<sup>L</sup></strong>.</p><p>Ejemplo: con 62 caracteres y longitud 16 hay 62¹⁶ ≈ 4,7×10²⁸ combinaciones. El azar se obtiene con <strong>crypto.getRandomValues</strong>, criptográficamente seguro.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Longitud suficiente:</strong> para cuentas importantes, 12 caracteres como mínimo y preferiblemente 16.</li><li><strong>Los símbolos:</strong> en algunos entornos causan problemas de escape; para claves de API conviene usar solo letras y números.</li><li><strong>No reutilices:</strong> no uses la misma cadena en varios sitios y cámbiala al sospechar una filtración.</li></ul>',
    faq: [
      {
        q: '¿Se guardan las cadenas generadas?',
        a: 'No: solo se muestran en pantalla. Guarda los valores importantes en un gestor de contraseñas.',
      },
      {
        q: '¿Cuántas puedo generar a la vez?',
        a: 'Hasta 50 en una sola tanda.',
      },
    ],
  },
  'regular-installment-savings': {
    description: '<p>Calcula cuánto recibirás al vencimiento si ahorras una cantidad fija cada mes. Permite comparar el interés simple con el compuesto mensual y aplicar la fiscalidad correspondiente.</p><p>Sirve para fijar un objetivo a partir de lo que puedes apartar cada mes o para valorar un aumento en los meses con ingresos extra. El importe mostrado es después de impuestos.</p>',
    formula: '<h3>Fórmulas</h3><p>Con interés simple, cada aportación genera intereses solo por el tiempo que permanece depositada, lo que equivale a <strong>interés = aportación mensual × meses × (meses + 1) ÷ 2 × tipo mensual</strong>.</p><p>Con compuesto mensual se repite cada mes <strong>saldo = (saldo + aportación) × (1 + tipo anual ÷ 12)</strong>.</p><p>Ejemplo: 100.000 al mes al 3 % anual durante 12 meses generan algo menos de 20.000 de intereses antes de impuestos.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Revisa la fiscalidad:</strong> los intereses tributan; el tipo aplicado cambia el importe final.</li><li><strong>Amplía el plazo:</strong> el capital crece de forma lineal, pero los intereses pesan más en la segunda mitad.</li><li><strong>La diferencia es pequeña:</strong> en ahorro programado a corto plazo, simple y compuesto apenas se distinguen.</li></ul>',
    faq: [
      {
        q: '¿Qué pasa si retiro antes de tiempo?',
        a: 'Normalmente se pierde el tipo pactado y se aplica uno mucho más bajo; consulta las condiciones del producto.',
      },
      {
        q: '¿El importe mostrado es neto?',
        a: 'Sí, se descuentan los impuestos según la opción de fiscalidad elegida.',
      },
    ],
  },
  'speed-converter': {
    description: '<p>Cada ámbito mide la velocidad con su propia unidad: las señales de tráfico usan km/h, la aviación y la náutica nudos, la física m/s y los catálogos anglosajones mph. Este conversor toma un solo valor y lo muestra en las cinco unidades a la vez.</p><p>Resulta útil para leer fichas técnicas de coches y motos importados, comparar la velocidad del viento de un pronóstico o interpretar la velocidad de un buque en unidades que nos resulten familiares.</p>',
    formula: '<h3>Relaciones de conversión</h3><p><strong>1 m/s = 3,6 km/h</strong> y <strong>1 km/h = 0,2778 m/s</strong>. Un nudo es la velocidad de avanzar una milla náutica (1,852 km) por hora, así que <strong>1 nudo = 1,852 km/h</strong>; un pie por segundo son <strong>0,3048 m/s</strong>.</p><p>Todas las conversiones pasan por m/s: se lleva el valor introducido a m/s y se divide por el coeficiente de cada unidad. Por ejemplo, 100 km/h son 100 ÷ 3,6 = 27,78 m/s, que equivalen a unos 62,14 mph.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Viento fuerte:</strong> un aviso de «viento de 17 m/s o más» equivale a unos 61 km/h.</li><li><strong>Velocidad máxima:</strong> los 250 km/h de un coche europeo son unos 155 mph.</li><li><strong>Aviación y náutica:</strong> las velocidades de despegue y de crucero se gestionan en nudos; pasarlas a km/h ayuda a hacerse una idea.</li></ul>',
    faq: [
      {
        q: '¿Es mejor usar km/h o m/s?',
        a: 'En la calle y en el parte meteorológico, km/h; en física e ingeniería, m/s. Unificar en m/s evita confusiones en cálculos y ejercicios.',
      },
      {
        q: '¿Por qué el nudo se basa en la milla náutica?',
        a: 'Porque la milla náutica equivale aproximadamente a un minuto de latitud y encaja con las distancias de las cartas náuticas y aeronáuticas, lo que facilita calcular el tiempo de travesía.',
      },
    ],
  },
  'standard-deviation-calculator': {
    description: '<p>Calcula de una vez la media, la varianza y la desviación estándar de los números introducidos. Muestra los resultados tanto para una población como para una muestra, para elegir según el caso.</p><p>La desviación estándar mide la dispersión de los datos y se usa en notas, ventas, control de calidad o análisis de resultados experimentales.</p>',
    formula: '<h3>Fórmulas</h3><p>Media: <strong>μ = Σx ÷ n</strong>.</p><p>Varianza poblacional: <strong>σ² = Σ(x − μ)² ÷ n</strong>; su raíz cuadrada es la desviación poblacional.</p><p>Varianza muestral: <strong>s² = Σ(x − μ)² ÷ (n − 1)</strong>. Dividir entre n−1 (cuasivarianza) reduce el sesgo al estimar la población.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Población o muestra:</strong> si tienes todos los datos, usa la desviación poblacional; si estimas la población a partir de una parte, la muestral.</li><li><strong>Mírala junto a la media:</strong> con la misma media, una desviación mayor indica datos más dispersos.</li><li><strong>Valores atípicos:</strong> un solo valor extremo cambia mucho el resultado.</li></ul>',
    faq: [
      {
        q: '¿Qué indica una desviación grande?',
        a: 'Que los valores se alejan de la media; cuanto menor sea, más concentrados están alrededor de ella.',
      },
      {
        q: '¿Qué pasa con un solo dato?',
        a: 'La desviación muestral no se puede calcular porque n−1 es 0; la poblacional resulta 0.',
      },
    ],
  },
  'stock-compound-interest': {
    description: '<p>Con la inversión inicial, la aportación mensual, la rentabilidad anual prevista y el periodo, calcula año a año el valor de la cartera si se reinvierten los beneficios.</p><p>Cuanto más largo es el plazo, más pesa el interés compuesto, ya que los beneficios generan nuevos beneficios. Comparar el efecto de las aportaciones mensuales frente a una inversión única ayuda a ver qué aporta más.</p>',
    formula: '<h3>Cómo se calcula</h3><p>Cada año se suma la aportación anual y se aplica el rendimiento: <strong>valoración = (valoración + aportación anual) × (1 + rentabilidad)</strong>, donde la aportación anual es la mensual × 12.</p><p>Ejemplo: 1.000.000 iniciales, 50.000 al mes y un 15 % anual durante 20 años multiplican el capital de forma notable (sin descontar impuestos ni comisiones).</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>El plazo manda:</strong> alargar cinco años el periodo suele influir más que subir un punto la rentabilidad.</li><li><strong>Sé realista:</strong> un 15 % anual es muy optimista; prueba también con un 5 o un 7 % para ver el abanico.</li><li><strong>Impuestos y comisiones:</strong> el resultado es antes de impuestos; revisa el importe neto real.</li></ul>',
    faq: [
      {
        q: '¿Se supone que se invierte todo a final de año?',
        a: 'Sí: se suma la aportación mensual × 12 como bloque anual y se capitaliza una vez al año, lo que difiere ligeramente de invertir mes a mes.',
      },
      {
        q: '¿Puede perderse dinero?',
        a: 'La bolsa puede bajar. Esta calculadora supone una rentabilidad positiva constante, así que es una simulación, no una garantía.',
      },
    ],
  },
  tank: {
    description: '<p>Calcula el volumen y la capacidad de tanques cilíndricos, rectangulares y cónicos, tanto verticales como horizontales, aplicando la fórmula correspondiente a cada forma.</p><p>Resulta útil para dimensionar equipos, comprobar capacidades, estimar pintura o aislamiento, o conocer el contenido a partir de la altura del líquido.</p>',
    formula: '<h3>Fórmulas principales</h3><p>Cilindro vertical: <strong>V = π × r² × h</strong> (r, radio; h, altura).</p><p>Tanque rectangular: <strong>V = largo × ancho × alto</strong>.</p><p>Cono: <strong>V = (1/3) × π × r² × h</strong>.</p><p>Ejemplo: un cilindro de 2 m de diámetro y 3 m de altura tiene r = 1 m y V = π × 1² × 3 ≈ 9,42 m³ (unos 9.420 L).</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Medidas interiores:</strong> si hay espesor de pared, usa las dimensiones internas.</li><li><strong>Altura del líquido:</strong> para saber cuánto queda, mide desde el fondo hasta la superficie.</li><li><strong>Unidades coherentes:</strong> comprueba que diámetro y altura estén en la misma unidad.</li></ul>',
    faq: [
      {
        q: '¿Sirve para cilindros horizontales?',
        a: 'Sí. Al indicar la altura del líquido se calcula el volumen parcial, incluida la parte circular.',
      },
      {
        q: '¿Para qué se usa la superficie?',
        a: 'Para estimar la cantidad de pintura, aislamiento o revestimiento necesaria.',
      },
    ],
  },
  'text-summarizer': {
    description: '<p>Extrae las frases más relevantes de un texto largo para construir un resumen breve. Se puede elegir entre tres longitudes y la herramienta indica cuánto se ha reducido respecto al original.</p><p>Viene bien para hacerse una idea rápida de un informe o un artículo, condensar el acta de una reunión o quedarse solo con lo esencial para una publicación. No se envía a ninguna IA externa: todo se procesa en el navegador.</p>',
    formula: '<h3>Cómo resume</h3><p>El texto se divide en frases y se puntúa cada una según la frecuencia de sus palabras. Sumando la puntuación de las palabras con contenido (sustantivos, verbos…) se eligen <strong>las frases con mayor peso, conservando el orden original</strong>: es un resumen extractivo.</p><p>La longitud determina cuántas frases se conservan: corto en torno al 20 %, medio al 35 % y largo al 50 %.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Mejor con textos largos:</strong> con varios párrafos se identifican mejor las ideas principales.</li><li><strong>Consulta el original:</strong> como es una extracción, cifras y condiciones deben verificarse en el texto fuente.</li><li><strong>Prueba longitudes:</strong> comparar corto y largo ayuda a ver qué es realmente esencial.</li></ul>',
    faq: [
      {
        q: '¿Reescribe el texto con otras palabras?',
        a: 'No: selecciona frases literales del original. Si necesitas otra redacción, parte de ellas y edítalas.',
      },
      {
        q: '¿El texto se envía fuera?',
        a: 'No. Se procesa íntegramente en el navegador y no se envía a ningún servidor.',
      },
    ],
  },
  'timezone-converter': {
    description: '<p>Coordinar una reunión con un equipo en el extranjero, calcular la llegada de un vuelo o saber a qué hora empieza una retransmisión son situaciones que exigen convertir husos horarios. Esta herramienta muestra a la vez siete zonas: UTC, este y oeste de EE. UU., Londres, Tokio, Seúl y Shanghái.</p><p>Basta elegir la zona base y la fecha para ver qué hora será en el destino y decidir si es un momento adecuado para escribir.</p>',
    formula: '<h3>Cómo se calcula</h3><p>Se suman o restan los desfases respecto a UTC: <strong>hora del destino = hora base − desfase base + desfase del destino</strong>.</p><p>Ejemplo: las 10:00 UTC son las 19:00 en Seúl (UTC+9), las 05:00 en Nueva York (UTC−5) y las 10:00 en Londres (UTC+0).</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Horario de verano:</strong> en Europa y EE. UU. se aplica de marzo a noviembre y el desfase cambia una hora.</li><li><strong>Cambio de fecha:</strong> con desfases grandes cambia el día, así que revisa la fecha en reservas y plazos.</li><li><strong>Reuniones:</strong> fija primero la franja en la que coinciden los horarios laborales y elige la hora dentro de ella.</li></ul>',
    faq: [
      {
        q: '¿Hay diferencia horaria entre Corea y Japón?',
        a: 'No: KST (UTC+9) y JST (UTC+9) comparten desfase.',
      },
      {
        q: '¿Cuántas horas separan la costa este y la oeste de EE. UU.?',
        a: 'Tres horas, también durante el horario de verano.',
      },
    ],
  },
  'triangle-calculator': {
    description: '<p>Introduce algunos lados y ángulos de un triángulo y obtén los que faltan, además del área. Admite cuatro formas de partida: dos lados y el ángulo entre ellos, tres lados, dos ángulos con su lado, o dos ángulos y otro lado.</p><p>Es útil para comprobar planos, dibujo técnico, trabajos manuales o el estudio de trigonometría.</p>',
    formula: '<h3>Fórmulas principales</h3><p>Teorema del seno: <strong>a ÷ sin A = b ÷ sin B = c ÷ sin C</strong>.</p><p>Teorema del coseno: <strong>c² = a² + b² − 2ab·cos C</strong>, para obtener ángulos a partir de los lados.</p><p>Área: <strong>S = ½ab·sin C</strong>; con tres lados, la fórmula de Herón <strong>S = √(s(s−a)(s−b)(s−c))</strong>.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Con tres lados:</strong> los ángulos salen del teorema del coseno y el área de Herón.</li><li><strong>Comprueba la condición:</strong> si la suma de dos lados no supera al tercero, no hay triángulo.</li><li><strong>Unidades de ángulo:</strong> aquí se trabaja en grados; cuidado con los radianes en la calculadora científica.</li></ul>',
    faq: [
      {
        q: '¿Sirve para triángulos no rectángulos?',
        a: 'Sí, porque usa los teoremas del seno y del coseno, válidos para cualquier triángulo.',
      },
      {
        q: '¿Puede haber más de una solución?',
        a: 'En algunos casos, como dos ángulos y un lado no comprendido, existen dos triángulos posibles; conviene dibujarlos para confirmar.',
      },
    ],
  },
  'typing-speed': {
    description: '<p>Un test que mide palabras por minuto y precisión mientras escribes el texto propuesto. El cronómetro arranca con la primera pulsación y cada carácter se muestra en verde si es correcto o en rojo si falla, con la respuesta al instante.</p><p>Para quien trabaja con el teclado —oficina, programación, redacción— sirve como referencia objetiva de su nivel actual.</p>',
    formula: '<h3>Cómo se calcula</h3><p><strong>PPM = (caracteres escritos ÷ 5) ÷ minutos transcurridos</strong>. Se cuenta una palabra como cinco caracteres: 250 caracteres en un minuto son 50 PPM.</p><p>La precisión es <strong>(caracteres correctos ÷ caracteres totales) × 100</strong>. Como los errores reducen la velocidad efectiva, conviene mirar ambas cifras juntas.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Primero la precisión:</strong> reducir los errores acaba dando más velocidad que forzar el ritmo.</li><li><strong>Postura de diez dedos:</strong> los índices en F y J, y practicar sin mirar el teclado.</li><li><strong>Un poco cada día:</strong> de 10 a 15 minutos diarios se notan en cuestión de un mes.</li></ul>',
    faq: [
      {
        q: '¿En qué se diferencian PPM y pulsaciones por minuto?',
        a: 'Las PPM cuentan palabras de cinco caracteres; las pulsaciones cuentan teclas reales. En idiomas con conversión, las pulsaciones reflejan mejor el esfuerzo.',
      },
      {
        q: '¿Se guarda el resultado?',
        a: 'No. Se procesa en la memoria del navegador y desaparece al cerrar la página; si quieres conservarlo, haz una captura.',
      },
    ],
  },
  'url-decoder': {
    description: '<p>Convierte una URL codificada con %XX de nuevo en texto legible. Es práctica para entender direcciones largas de la barra del navegador o parámetros que aparecen en registros.</p><p>Todo se procesa en el navegador y la URL introducida no sale del dispositivo.</p>',
    formula: '<h3>Cómo se recupera</h3><p>Cada <strong>%</strong> con dos dígitos hexadecimales se convierte en un byte y la secuencia se interpreta con la codificación de caracteres (normalmente UTF-8). Así, %20 es un espacio y %E3%81%82 es una vocal japonesa.</p><p>Se produce un error si tras «%» no hay dos dígitos hexadecimales o si los bytes no forman un carácter válido.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Análisis de registros:</strong> permite leer los términos de búsqueda y los parámetros tal cual.</li><li><strong>Si sale ilegible:</strong> revisa si el texto original estaba en UTF-8.</li><li><strong>Doble codificación:</strong> si aparecen %25, el valor está codificado dos veces; decodifícalo otra vez.</li></ul>',
    faq: [
      {
        q: 'Se decodifican también los separadores de la URL.',
        a: 'Es lo que hace decodeURIComponent; para conservar la estructura usa decodeURI.',
      },
      {
        q: 'El «+» no se convierte en espacio.',
        a: 'En rutas y consultas el «+» es un signo más; solo en datos de formulario representa un espacio.',
      },
    ],
  },
  'url-encoder': {
    description: '<p>Convierte los caracteres que no se pueden incluir en una URL a un formato seguro (%XX). Es necesario cuando la dirección lleva espacios o texto no ASCII.</p><p>Admite las dos variantes habituales: <strong>encodeURI</strong>, que conserva la estructura de la URL, y <strong>encodeURIComponent</strong>, que codifica también los separadores.</p>',
    formula: '<h3>Cómo funciona</h3><p>Cada carácter se convierte primero a bytes UTF-8 y cada byte se escribe como <strong>%</strong> y dos dígitos hexadecimales. Un espacio (0x20) queda como <strong>%20</strong> y una vocal japonesa como <strong>%E3%81%82</strong>.</p><p>Los separadores con significado en la URL (<strong>/ ? & = :</strong>) se conservan con encodeURI y se codifican con encodeURIComponent, según el uso.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Valores de parámetros con encodeURIComponent:</strong> un «&» o «=» dentro del valor se interpretaría como separador.</li><li><strong>URL completa con encodeURI:</strong> conserva la estructura y solo transforma el texto no ASCII.</li><li><strong>Cuidado con la doble codificación:</strong> si el valor ya tiene «%», pásalo tal cual.</li></ul>',
    faq: [
      {
        q: '¿«+» y «%20» son lo mismo?',
        a: 'En el envío de formularios «+» representa un espacio, pero en la ruta de una URL es un carácter más; depende del contexto.',
      },
      {
        q: 'El resultado es muy largo.',
        a: 'Cada carácter no ASCII ocupa hasta nueve caracteres codificados. Para textos largos conviene usar POST o acortar la URL.',
      },
    ],
  },
  'virtual-dice': {
    description: '<p>Dados virtuales para obtener un número del 1 al 6 sin tener dados a mano. Se pueden lanzar de uno a cuatro a la vez, con animación y el resultado al instante.</p><p>Sirven para juegos de mesa, rol, decidir turnos o explicar probabilidad. El historial de las últimas tiradas permite ver si la distribución se reparte de forma razonable.</p>',
    formula: '<h3>Cómo se calcula la probabilidad</h3><p>En un dado justo de seis caras cada resultado tiene una probabilidad de <strong>1/6 ≈ 16,67 %</strong>. Al lanzar n dados, el valor esperado de la suma es <strong>E(suma) = n × 3,5</strong>.</p><p>Ejemplo: con dos dados la media es 7 y los resultados tienden a concentrarse alrededor de ese valor; cuantas más tiradas, más se acercan a 3,5 × n.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Juegos de mesa:</strong> sustituyen a los dados cuando no los tienes a mano.</li><li><strong>Rol:</strong> útiles para tiradas en juegos de mesa narrativos; con varios dados se suman los resultados.</li><li><strong>Aprendizaje:</strong> con dos o más dados la suma forma una campana, ideal para explicar probabilidad.</li></ul>',
    faq: [
      {
        q: '¿Es raro que salga el mismo número varias veces?',
        a: 'No. Cada tirada es independiente y la probabilidad de repetir es siempre 1/6; en pocas tiradas las rachas se ven grandes.',
      },
      {
        q: '¿Se puede manipular el resultado?',
        a: 'No: cada tirada la decide el generador aleatorio del navegador.',
      },
    ],
  },
  'volume-converter': {
    description: '<p>Las unidades de volumen y capacidad cambian según el ámbito: cocina, laboratorio, logística o cilindrada de un motor. Este conversor lleva un solo valor a nueve unidades a la vez: mL, L, galón, cuarto, pinta, taza, onza líquida, m³ y cm³.</p><p>Viene bien para adaptar recetas extranjeras a las tazas y cucharadas locales, entender la capacidad de un depósito en litros o distinguir el galón estadounidense del imperial.</p>',
    formula: '<h3>Relaciones de conversión</h3><p><strong>1 L = 1.000 mL = 1.000 cm³</strong> y <strong>1 m³ = 1.000 L</strong>. El galón estadounidense equivale a <strong>3,78541 L</strong> y el imperial a <strong>4,546 L</strong>: la misma palabra esconde una diferencia de casi el 20 %.</p><p>Ejemplo: 2 L son 2 ÷ 3,78541 = 0,528 galones estadounidenses. Una taza son unos 236,6 mL, una cucharada unos 14,8 mL y una cucharadita unos 4,9 mL.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Cocina:</strong> las recetas locales usan mL y L; las anglosajonas, tazas y cucharadas. Una taza son unos 236,6 mL.</li><li><strong>Tipos de galón:</strong> el estadounidense y el imperial difieren un 20 %, así que identifica primero cuál usa el documento.</li><li><strong>Volumen y masa:</strong> en el agua 1 mL pesa casi 1 g, pero otros líquidos tienen densidades distintas; no los mezcles al calcular concentraciones.</li></ul>',
    faq: [
      {
        q: '¿mL y cc son lo mismo?',
        a: 'Sí: 1 mL = 1 cc (cm³). Ambas notaciones aparecen en jeringas y en la cilindrada de los motores.',
      },
      {
        q: '¿La onza líquida (fl oz) es igual que la onza (oz)?',
        a: 'No. La fl oz mide volumen y la oz, masa. Una onza líquida de agua son unos 29,57 mL, pero el peso cambia según la sustancia.',
      },
    ],
  },
  'weight-loss': {
    description: '<p>A partir del peso actual, la altura, la edad, el sexo y el nivel de actividad, calcula cuánto conviene comer al día para perder peso y cuánto tiempo puede llevar llegar al objetivo. Estima el gasto diario a partir del metabolismo basal y la actividad, y fija una ingesta razonable por debajo de ese gasto.</p><p>Saber cuánto y hasta cuándo, en lugar de solo «cuántos kilos», hace mucho más fácil planificar. Si necesitas una pauta médica, consulta siempre con un profesional.</p>',
    formula: '<h3>Cómo se calcula</h3><p>Primero se estima el metabolismo basal con la <strong>ecuación de Mifflin-St Jeor</strong>: en hombres, <strong>10×peso + 6,25×altura − 5×edad + 5</strong>; en mujeres, <strong>10×peso + 6,25×altura − 5×edad − 161</strong>.</p><p>Se multiplica por un factor de actividad (1,2 a 1,9) para obtener el gasto diario total y se resta un déficit de unas 500 kcal. Perder 1 kg de grasa requiere un déficit de unas 7.200 kcal.</p>',
    tips: '<h3>Consejos de uso</h3><ul><li><strong>Hasta 0,5 kg por semana:</strong> a ese ritmo se preserva mejor el músculo y se evita el efecto rebote.</li><li><strong>No bajes demasiado:</strong> por debajo de unas 1.500 kcal (hombres) o 1.200 (mujeres) aparecen carencias y baja el metabolismo.</li><li><strong>Cuida la proteína:</strong> entre 1,6 y 2,2 g por kilo de peso ayuda a mantener la masa muscular durante el déficit.</li></ul>',
    faq: [
      {
        q: '¿Si como lo que indica el resultado, perderé peso seguro?',
        a: 'Es una estimación y cada persona gasta una cantidad distinta. Observa cómo cambia tu peso durante 2 o 4 semanas y ajusta poco a poco.',
      },
      {
        q: '¿Por qué dejo de perder peso?',
        a: 'Al bajar de peso también baja el gasto energético. Recalcula con tu peso actual y revisa la actividad y la ingesta.',
      },
    ],
  },
};
