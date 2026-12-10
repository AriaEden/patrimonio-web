/* ============================================================================
 * ARIA — Asistente Inclusiva Dual (Voz 🎙️ + Texto ✍️) de Patrimonio Inteligente
 * - Accesibilidad WCAG / Lectores de pantalla (NVDA, JAWS, VoiceOver, TalkBack)
 * - Atajos de teclado: Alt+A (abrir/enfocar), Alt+M (micrófono), Alt+S (silenciar), Esc (cerrar)
 * - Base de conocimiento 100% educativa y cerrada ($0/mes, cero alucinaciones, cero custodia)
 * ============================================================================ */
(function () {
  'use strict';

  const KNOWLEDGE_BASE = [
    {
      id: 'saludo_inclusion',
      tags: ['hola', 'buenos dias', 'buenas tardes', 'buenas noches', 'quien eres', 'que eres', 'aria', 'ayuda', 'como te uso', 'no veo', 'ciego', 'discapacidad visual', 'voz', 'accesibilidad'],
      display: `
        <p>¡Hola! Soy <strong>Aria</strong>, tu guía educativa de <strong>Patrimonio Inteligente</strong>.</p>
        <p>Puedes conversar conmigo <strong>por voz 🎙️</strong> o <strong>por escrito ✍️</strong> eligiendo el modo arriba de esta ventana:</p>
        <ul>
          <li><strong>Modo Voz:</strong> presiona el botón del micrófono (o <kbd>Alt + M</kbd>) para preguntarme hablando, y leeré cada respuesta en voz alta con tono natural.</li>
          <li><strong>Modo Texto:</strong> ideal si estás en un lugar silencioso; puedes escribir normalmente y pulsar 🔊 solo cuando quieras escuchar una respuesta.</li>
          <li><strong>Atajos de teclado:</strong> <kbd>Alt + A</kbd> abre o enfoca a Aria · <kbd>Alt + S</kbd> detiene la voz al instante.</li>
        </ul>
        <p>Pregúntame con total naturalidad sobre <strong>Actinver solo</strong>, <strong>Bitso solo</strong>, la <strong>modalidad híbrida</strong>, <strong>cuándo conviene dar el salto</strong>, comisiones o seguridad.</p>
      `,
      spoken: 'Hola, soy Aria, tu guía educativa de Patrimonio Inteligente. Puedes conversar conmigo por voz o por escrito eligiendo el modo en la parte superior. Si usas teclado, presiona Alt más M para hablarme por micrófono, y Alt más S para detener mi voz en cualquier momento. Pregúntame con total naturalidad cómo funciona Actinver solo, Bitso solo, la modalidad híbrida o cuándo conviene dar el salto.'
    },
    {
      id: 'actinver_solo',
      tags: ['actinver solo', 'solo actinver', 'bursanet solo', 'solo bursanet', 'como funciona actinver', 'actinver por si solo', 'que es actinver', 'que es bursanet', 'bolsa mexicana', 'bmv', 'tradicional', 'conservador'],
      display: `
        <p><strong>🏢 Cómo funciona Actinver / Bursanet por sí solo:</strong></p>
        <p>Actinver (a través de su app <strong>Bursanet / Actinver Trade</strong>) es una casa de bolsa mexicana regulada por la CNBV. Usarla <strong>por sí sola</strong> significa construir un patrimonio en el mercado financiero tradicional y regulado, operando en horario hábil de la Bolsa Mexicana (lunes a viernes de 8:30 a 15:00 hrs CDMX).</p>
        <p>Dentro de nuestra metodología educativa se apoya en tres pilares tranquilos:</p>
        <ul>
          <li><strong>Liquidez diaria (ej. ACTIREN B):</strong> dinero estacionado en deuda gubernamental de bajo riesgo que genera rendimiento diario mientras esperas oportunidades.</li>
          <li><strong>Rentas inmobiliarias (FIBRAs como FIBRAMQ12):</strong> fideicomisos que pagan rentas trimestrales, con beneficios fiscales importantes bajo el Art. 188 de la LISR cuando distribuyen reembolso de capital.</li>
          <li><strong>Crecimiento global indexado (ETFs como IVVPESO o QQQM):</strong> inviertes en cientos de grandes empresas (como el S&amp;P 500) con comisiones muy bajas.</li>
        </ul>
        <p><strong>¿Para quién es ideal?</strong> Para quien busca paz mental, estabilidad, horizonte de largo plazo y prefiere no lidiar todavía con la volatilidad 24/7 de las criptomonedas.</p>
      `,
      spoken: 'Usar Actinver o Bursanet por sí solo significa construir tu patrimonio en una casa de bolsa mexicana regulada, operando de lunes a viernes en horario de bolsa. Se enfoca en tres pilares tranquilos: fondos de deuda líquida diaria como Actiren B para tu reserva, FIBRAs inmobiliarias que pagan rentas trimestrales con beneficios fiscales, y fondos indexados como IVVPESO para crecer junto a las mayores empresas del mundo. Es el camino ideal si buscas estabilidad y paz mental sin la volatilidad diaria de las criptomonedas.'
    },
    {
      id: 'bitso_solo',
      tags: ['bitso solo', 'solo bitso', 'como funciona bitso', 'bitso por si solo', 'bitso alpha', 'solo bitcoin', 'puro bitcoin', 'puro bitso', 'cripto solo', 'que es bitso'],
      display: `
        <p><strong>🪙 Cómo funciona Bitso (Bitso Alpha) por sí solo:</strong></p>
        <p>Bitso es una plataforma de activos virtuales donde compras y vendes fracciones de Bitcoin (<em>satoshis</em>) 24/7. <strong>Nota regulatoria:</strong> en México los depósitos/retiros en pesos (SPEI) operan mediante una IFPE regulada (<em>Nvio Pagos México</em>), mientras que la compraventa y custodia de criptoactivos operan bajo entidad internacional (Gibraltar/GFSC), sin supervisión CNBV/Banxico y sin seguro IPAB.</p>
        <p>Usarlo <strong>por sí solo</strong> bajo nuestra metodología educativa consiste en:</p>
        <ul>
          <li><strong>Evitar compras por impulso:</strong> en vez del botón rápido caro, se enseña a usar <strong>órdenes Límite Maker en Bitso Alpha</strong> (comisiones Maker más bajas que la compra rápida (alrededor de 0.50%–0.60% en nivel inicial BTC/MXN y 0.30% en BTC/USD; puede bajar según volumen; verifica el tarifario vigente en Bitso)).</li>
          <li><strong>Disciplina con termómetro técnico:</strong> monitorear el indicador <strong>RSI</strong> para acumular de forma escalonada en caídas fuertes (sobreventa) y proteger utilidades con un <strong>Escudo Stop-Limit</strong> cuando el mercado sube demasiado.</li>
          <li><strong>Cuidado fundamental:</strong> Bitcoin puede bajar o subir 10% o 20% en pocos días; por eso solo debe usarse con capital que <strong>no necesites a corto plazo</strong>.</li>
        </ul>
        <p><strong>¿Para quién es ideal?</strong> Para quien desea empezar con montos pequeños para aprender cómo se mueve Bitcoin paso a paso, aceptando su volatilidad y manteniendo la calma.</p>
      `,
      spoken: 'Usar Bitso por sí solo te permite operar fracciones de Bitcoin, llamadas satoshis, las veinticuatro horas del día con pesos mexicanos por SPEI. En nuestra metodología educativa evitamos el botón rápido y usamos órdenes límite Maker en Bitso Alpha para pagar menos comisiones, apoyándonos en el termómetro RSI para comprar de forma escalonada en caídas y proteger ganancias cuando el precio sube fuerte. Es útil para empezar con montos pequeños y aprender, pero recuerda que Bitcoin es muy volátil y nunca debe llevar dinero que necesites pronto.'
    },
    {
      id: 'modalidad_hibrida',
      tags: ['hibrido', 'hibrida', 'modalidad hibrida', 'como funciona el hibrido', 'los dos', 'ambos', 'actinver y bitso', 'bitso y actinver', 'dualidad', 'barbell', 'combinar', 'mezclar'],
      display: `
        <p><strong>⚖️ Cómo funciona la Modalidad Híbrida (Actinver + Bitso juntos):</strong></p>
        <p>La modalidad híbrida une lo mejor de los dos mundos mediante la <strong>Arquitectura Barbell (Dualidad Patrimonial)</strong>:</p>
        <ul>
          <li><strong>🛡️ Bolsillo Core en Actinver (70% a 80%):</strong> es tu base sólida e intocable de largo plazo (deuda líquida, FIBRAs que pagan rentas y ETFs indexados). Te da estabilidad y tranquilidad pase lo que pase en el mercado cripto.</li>
          <li><strong>⚡ Bolsillo Satélite en Bitso (máximo 20% a 30%):</strong> es tu motor táctico 24/7 en Bitcoin. Aprovecha las caídas fuertes para acumular satoshis y, en ciclos alcistas, permite cosechar excedentes para fortalecer tu base estable en Actinver.</li>
        </ul>
        <p><strong>¿Por qué funciona tan bien en equipo?</strong> Porque si Bitcoin cae una semana, tu base en Actinver protege tu patrimonio y tus nervios; y cuando Bitcoin despega, potencia tu crecimiento global sin haber arriesgado todo tu dinero.</p>
      `,
      spoken: 'La modalidad híbrida combina Actinver y Bitso mediante una estrategia llamada Barbell. Entre el setenta y el ochenta por ciento de tu patrimonio se mantiene en Actinver como base sólida con deuda líquida, FIBRAs que pagan rentas y fondos indexados. El veinte a treinta por ciento restante trabaja en Bitso aprovechando los ciclos de Bitcoin las veinticuatro horas. Así, si Bitcoin cae, tu estabilidad sigue protegida, y cuando Bitcoin sube, impulsa todo tu patrimonio sin arriesgar tu tranquilidad.'
    },
    {
      id: 'cuando_saltar_hibrido',
      tags: ['cuando conviene', 'cuando saltar', 'cuando pasar', 'cuando cambiar', 'cuando me conviene hibrido', 'pasar a hibrido', 'saltar a hibrido', 'brincar a hibrido', 'estoy listo', 'cuando combinar', 'momento para hibrido'],
      display: `
        <p><strong>🚀 ¿Cuándo conviene saltar a la Modalidad Híbrida?</strong></p>
        <p>No hay prisa ni obligación: empezar en una sola plataforma es totalmente sano. Desde un enfoque educativo prudente, suele tener sentido dar el salto a la <strong>modalidad híbrida</strong> cuando cumples estas <strong>4 señales de madurez</strong>:</p>
        <ol>
          <li><strong>Ya tienes base de tranquilidad:</strong> cuentas con un fondo de emergencia o reserva líquida aparte para imprevistos, de modo que nunca te veas forzado a vender en mal momento.</li>
          <li><strong>Dominas primero una plataforma:</strong> ya sabes fondear por SPEI, leer tu saldo real y colocar una orden límite básica sin sentir nervios.</li>
          <li><strong>Tienes horizonte de 3 a 6+ meses y temple emocional:</strong> puedes ver una caída temporal de 15% o 20% en Bitcoin sin entrar en pánico ni vender en pérdida.</li>
          <li><strong>Respetas tu equilibrio:</strong> el capital que destinas a la segunda plataforma mantiene una proporción prudente (por ejemplo, manteniendo 70%–80% en activos estables y máximo 20%–30% en activos volátiles).</li>
        </ol>
        <p><em>Recuerda:</em> la decisión de cuándo y cuánto asignar a cada plataforma siempre es 100% tuya según tus metas, deudas y situación familiar.</p>
      `,
      spoken: 'No hay ninguna prisa por pasar al modo híbrido; empezar en una sola plataforma es totalmente válido. Por lo general conviene dar el salto a la modalidad híbrida cuando se cumplen cuatro señales: primero, ya tienes un fondo de emergencia para imprevistos; segundo, ya dominas con calma al menos una plataforma y sabes poner órdenes límite sin nervios; tercero, cuentas con capital extra que puedes dejar trabajar de tres a seis meses o más sin vender por pánico ante una caída; y cuarto, mantienes un equilibrio prudente dejando la mayoría de tu dinero en tu base estable. Por supuesto, el momento exacto siempre lo decides tú según tu vida financiera.'
    },
    {
      id: 'seguridad_custodia',
      tags: ['seguro', 'seguridad', 'custodia', 'tocan mi dinero', 'robar', 'estafa', 'claves', 'contrasena', 'cnbv', 'legal', 'confiable', 'fintech', 'riesgo'],
      display: `
        <p><strong>🔒 Seguridad y Cero Custodia (Tu dinero siempre está a tu nombre):</strong></p>
        <p><strong>Patrimonio Inteligente nunca recibe, toca ni custodia tu dinero.</strong> Tampoco te pedimos contraseñas bancarias ni llaves privadas.</p>
        <p>Tu capital permanece al 100% en tus propias cuentas externas: casas de bolsa reguladas en México (<strong>Actinver / Bursanet</strong> ante CNBV/Indeval) y/o plataformas de activos virtuales (<strong>Bitso</strong>: pesos MXN vía Nvio IFPE; cripto vía entidad extranjera GFSC sin IPAB). Nuestro sistema funciona estrictamente como una herramienta educativa y de monitoreo técnico informativo (conforme al marco del Art. 225 de la LMV): tú siempre conservas el control absoluto y ejecutas tus operaciones manualmente.</p>
      `,
      spoken: 'Tu seguridad es lo primero. Patrimonio Inteligente nunca recibe, toca ni custodia tu dinero, y jamás te pediremos contraseñas ni claves privadas. Tu capital permanece siempre cien por ciento a tu nombre dentro de tus propias cuentas en Actinver o Bitso. Nosotros solo te damos educación financiera y lecturas técnicas informativas para que tú tomes tus propias decisiones.'
    },
    {
      id: 'comisiones',
      tags: ['comision', 'comisiones', 'tarifa', 'tarifas', 'cuanto cobra bitso', 'cuanto cobra actinver', 'cuanto cobra bursanet', 'maker', 'taker', 'barato'],
      display: `
        <p><strong>💳 Comisiones reales en cada plataforma:</strong></p>
        <ul>
          <li><strong>Bitso Alpha (Orden Límite Maker):</strong> alrededor de <strong>0.50%–0.60% en BTC/MXN</strong> para cuentas iniciales (0.30% en BTC/USD; baja conforme aumenta el volumen mensual; verifica el tarifario vigente en Bitso).</li>
          <li><strong>Bitso App (Orden rápida / Mercado):</strong> suele ser más alta (0.36% o spread de conversión rápida).</li>
          <li><strong>Actinver / Bursanet (Acciones, ETFs y FIBRAs):</strong> aproximadamente <strong>0.25% + IVA (0.29% neto)</strong> por operación.</li>
          <li><strong>Fondos de deuda propios de Actinver (como ACTIREN B):</strong> <strong>0% comisión de corretaje</strong> al comprar o vender.</li>
        </ul>
      `,
      spoken: 'Sobre las comisiones: en Bitso Alpha con orden límite Maker la comisión inicial ronda cero punto cincuenta a cero punto sesenta por ciento en pesos mexicanos, menor que el botón rápido, y varía según tu volumen mensual. En Actinver o Bursanet, comprar acciones, ETFs o FIBRAs cuesta alrededor de cero punto veintinueve por ciento ya con IVA, mientras que fondos de deuda propios como Actiren B tienen cero comisión de corretaje.'
    },
    {
      id: 'rsi_indicador',
      tags: ['rsi', 'termometro', 'sobreventa', 'sobrecompra', 'indicador', 'resorte', 'cuando comprar', 'cuando vender'],
      display: `
        <p><strong>🌡️ ¿Qué es el RSI y cómo lo usamos?</strong></p>
        <p>Imagina el <strong>RSI</strong> como un termómetro que mide del 0 al 100 qué tan «estirado» está el precio de un activo:</p>
        <ul>
          <li><strong>RSI ≤ 35 (Zona fría / Sobreventa):</strong> el precio ha caído con fuerza y suele acercarse a zonas de descuento donde conviene observar compras escalonadas con calma.</li>
          <li><strong>RSI entre 36 y 64 (Zona neutral):</strong> el mercado respira normal; suele ser momento de paciencia y seguimiento.</li>
          <li><strong>RSI ≥ 65 a 70 (Zona caliente / Sobrecompra):</strong> el precio subió muy rápido; es zona de alerta para proteger ganancias o colocar un Escudo Stop-Limit.</li>
        </ul>
      `,
      spoken: 'Imagina el RSI como un termómetro del cero al cien. Cuando baja de treinta y cinco significa que el precio cayó con fuerza y está en zona fría de sobreventa o descuento. Entre treinta y seis y sesenta y cuatro está en zona tranquila de paciencia. Y cuando supera sesenta y cinco o setenta está en zona caliente de sobrecompra, donde conviene cuidar ganancias o activar un escudo de protección.'
    },
    {
      id: 'escudo_stop_limit',
      tags: ['escudo', 'stop limit', 'stop-limit', 'stop loss', 'blindar', 'proteger ganancias', 'caida nocturna', 'trailing'],
      display: `
        <p><strong>🛡️ ¿Qué es el Escudo de Ganancias (Stop-Limit)?</strong></p>
        <p>Es como un <strong>arnés de seguridad</strong> que colocas únicamente cuando tu operación ya va en ganancia. Configuras dos precios en Bitso Alpha:</p>
        <ul>
          <li><strong>Precio Stop (la alarma):</strong> si el mercado se da la vuelta mientras duermes y toca ese nivel, despierta tu orden.</li>
          <li><strong>Precio Límite (el mínimo aceptado):</strong> el precio mínimo al que aceptas vender para asegurar tu ganancia neta ya libres de comisiones.</li>
        </ul>
        <p><em>Advertencia técnica:</em> una orden Stop-Limit es una herramienta de apoyo, pero <strong>no garantiza ejecución ni riesgo cero</strong> si el precio cae bruscamente con brecha de liquidez por debajo del límite.</p>
      `,
      spoken: 'El Escudo de Ganancias es una orden Stop Limit que colocas cuando ya vas ganando. Funciona como un arnés de seguridad: fijas un precio Stop que despierta la orden si el mercado cae mientras duermes, y un precio Límite mínimo aceptado. Recuerda que no existe riesgo cero y en caídas muy bruscas la orden puede no ejecutarse si falta liquidez.'
    },
    {
      id: 'empezar_monto',
      tags: ['con cuanto empezar', 'monto minimo', 'cuanto dinero', 'poco dinero', 'principiante', 'como empiezo', 'como empezar', 'primera vez'],
      display: `
        <p><strong>🌱 ¿Cómo y con cuánto puedes empezar?</strong></p>
        <p>No necesitas una fortuna para aprender con disciplina:</p>
        <ul>
          <li><strong>En Bitso:</strong> puedes empezar a practicar incluso desde <strong>$100 a $200 MXN</strong> para familiarizarte con el SPEI, los satoshis y las órdenes Límite Maker sin estrés.</li>
          <li><strong>En Actinver / Bursanet:</strong> puedes abrir tu cuenta y empezar adquiriendo títulos accesibles como <strong>ACTIREN B</strong> (~$11 MXN), <strong>FIBRAMQ12</strong> (~$44 MXN) o <strong>IVVPESO</strong> (~$150 MXN).</li>
        </ul>
        <p>Lo más valioso al inicio no es el monto, sino construir el hábito y entender cómo funciona cada herramienta antes de escalar capital.</p>
      `,
      spoken: 'No necesitas mucho dinero para comenzar. En Bitso puedes practicar desde cien o doscientos pesos mexicanos para aprender a usar órdenes límite sin estrés. En Actinver o Bursanet existen títulos muy accesibles, desde once pesos en fondos de liquidez, alrededor de cuarenta y cuatro pesos en FIBRAs, o ciento cincuenta pesos en el fondo del S y P quinientos. Lo más importante al principio es aprender el proceso con calma antes de subir el monto.'
    },
    {
      id: 'fibras_impuestos',
      tags: ['fibra', 'fibras', 'impuesto', 'impuestos', 'sat', 'isr', 'rentas', 'dividendos', '188', '129', 'bodegas'],
      display: `
        <p><strong>🏢 FIBRAs inmobiliarias e impuestos básicos en México:</strong></p>
        <p>Las <strong>FIBRAs</strong> te permiten ser copropietario de naves industriales, oficinas o centros comerciales y cobrar <strong>rentas periódicas</strong> en tu cuenta bursátil.</p>
        <ul>
          <li><strong>FIBRAs (Arts. 187 y 188 LISR):</strong> las distribuciones dependen del aviso oficial de cada emisora: la parte por <em>Resultado Fiscal</em> conlleva <strong>retención provisional del 30% de ISR</strong> (acumulable en Declaración Anual); la parte por <em>Reembolso de Capital</em> no tiene retención inmediata pero reduce tu costo fiscal; y la ganancia de capital al vender en bolsa para personas físicas está exenta.</li>
          <li><strong>Acciones y ETFs de renta variable (Art. 129 LISR):</strong> tasa definitiva del 10% sobre ganancia real declarable en Declaración Anual (validar compatibilidad si tributas en RESICO).</li>
          <li><strong>Bitcoin / Criptoactivos:</strong> NO aplica el 10% del Art. 129 LISR; las ganancias tributan bajo reglas generales de la LISR (Enajenación de Bienes / Otros Ingresos). Consulta siempre a un contador.</li>
        </ul>
      `,
      spoken: 'Las FIBRAs te permiten invertir en bienes raíces industriales o comerciales desde la bolsa y recibir rentas periódicas en tu cuenta. En materia fiscal, las distribuciones de FIBRAs por resultado fiscal tienen retención del treinta por ciento de ISR, mientras que el reembolso de capital no lleva retención inmediata pero ajusta tu costo fiscal. Las ganancias al vender acciones o ETFs de renta variable tributan al diez por ciento en tu declaración anual, mientras que Bitcoin tributa bajo reglas generales del ISR. Consulta siempre a un contador.'
    },
    {
      id: 'bot_telegram',
      tags: ['telegram', 'bot', 'comandos', 'copiloto', 'alertas', 'simular', 'portafolio', 'como funciona el bot', 'patrimonio inteligente'],
      display: `
        <p><strong>🤖 Cómo te ayuda el Copiloto en Telegram:</strong></p>
        <p>Nuestro copiloto vigila el mercado 24/7 en Bitso y en horario hábil de la Bolsa Mexicana para enviarte alertas claras directo a tu celular, además de responder comandos prácticos como:</p>
        <ul>
          <li><code>/simular_bitso</code> y <code>/simular_actinver</code>: calculan tu valuación en vivo, comisiones y contexto técnico.</li>
          <li><code>/portafolio</code> y <code>/libro</code>: llevan el espejo de tus posiciones y tu precio promedio.</li>
          <li><code>/escudo</code> y <code>/comisiones</code>: te ayudan a calcular órdenes límite y blindajes.</li>
        </ul>
        <p>También puedes consultar la pestaña <strong>Copiloto</strong> de esta web para ver los videos demostrativos y el simulador interactivo.</p>
      `,
      spoken: 'El Copiloto en Telegram vigila Bitcoin las veinticuatro horas y la Bolsa Mexicana en horario hábil para avisarte de movimientos clave. Además cuenta con comandos como simular bitso, portafolio, escudo y comisiones para que veas tus números claros en segundos sin complicaciones. Puedes explorar la sección Copiloto de esta página para ver cómo funciona paso a paso.'
    },
    {
      id: 'cortesia_registro',
      tags: ['prueba', 'gratis', 'gratuita', 'cortesia', 'registro', 'suscripcion', 'precio', 'cuanto cuesta', 'membresia', 'costo', 'plan fundador', 'pagar', 'spei', 'klar'],
      display: `
        <p><strong>🎁 30 Días de Cortesía + Licencia Educativa Plan Fundador:</strong></p>
        <ul>
          <li><strong>Primer mes gratis (30 días):</strong> pruebas el Copiloto en Telegram, guías y simuladores sin tarjeta y sin cobros automáticos.</li>
          <li><strong>Plan Fundador Mensual:</strong> <strong>$199 MXN / mes (IVA incluido)</strong> — sin cargos automáticos.</li>
          <li><strong>Plan Fundador Anual:</strong> <strong>$1,990 MXN / año (IVA incluido)</strong> — ahorras 2 meses (5 días hábiles de revocación LFPC; CFDI en <code>patrimonio.privacidad@gmail.com</code>).</li>
        </ul>
        <p>El pago es únicamente por la licencia de uso del software educativo (vía transferencia SPEI en <strong>Klar</strong> solicitada en privado con <code>/planes</code> dentro de Telegram). Nunca tocamos ni custodiamos tu dinero.</p>
      `,
      spoken: 'Primero tienes treinta días de cortesía gratuita sin tarjeta ni compromisos. Al terminar tu mes, si decides continuar, la licencia educativa Plan Fundador cuesta ciento noventa y nueve pesos al mes con IVA incluido, o mil novecientos noventa pesos al año con IVA incluido y dos meses gratis, sin cargos automáticos, mediante transferencia SPEI en Klar solicitada en privado dentro de Telegram con el comando planes. Nunca tocamos ni custodiamos tu dinero.'
    },
    {
      id: 'ninos_familia',
      tags: ['ninos', 'ninas', 'hijos', 'menores', 'familia', 'escuela', 'frascos', 'domingo', 'juego', 'aprende jugando', 'padres', 'tutor'],
      display: `
        <p><strong>👨‍👩‍👧‍👦 Modo Niños y Niñas (Siempre en Equipo con un Adulto):</strong></p>
        <p>En la pestaña <strong>Copiloto &amp; Guías</strong> encontrarás el rincón <strong>Aprende Jugando</strong> con el cuento animado, la actividad interactiva de los <strong>3 Frascos Mágicos del Domingo</strong> y el <strong>Reto de las 3 Estrellas</strong>.</p>
        <p>🛡️ <em>Importante:</em> Es un espacio 100% educativo para jugar acompañado de mamá, papá, docente o tutor. En México, las cuentas reales de ahorro o inversión solo pueden ser abiertas por mayores de 18 años.</p>
      `,
      spoken: 'En la sección Copiloto y Guías tenemos el Modo Niños y Niñas con el cuento animado, el juego interactivo de los Tres Frascos Mágicos del Domingo y el Reto de las Tres Estrellas. Es un espacio cien por ciento educativo para aprender siempre acompañados de mamá, papá o un tutor, ya que en México las cuentas reales solo pueden abrirlas mayores de dieciocho años.'
    },
    {
      id: 'privacidad_legal',
      tags: ['privacidad', 'arco', 'borrar datos', 'indautor', 'autor', 'derechos de autor', 'propiedad intelectual', 'ia', 'folio'],
      display: `
        <p><strong>📜 Privacidad y Propiedad Intelectual:</strong></p>
        <p>Patrimonio Inteligente es una obra intelectual registrada ante el <strong>INDAUTOR</strong> bajo el Folio Federal <code>03-2026-120711105400-01</code>, con reserva expresa frente a minería de datos e inteligencia artificial (TDM Opt-Out).</p>
        <p>Tus datos están protegidos conforme a la LFPDPPP vigente (DOF 20/03/2025) y en el bot puedes ejercer tus derechos ARCO con <code>/borrar_datos</code>. Patrimonio Inteligente no está afiliado ni patrocinado por ninguna casa de bolsa, banco o plataforma mencionada. Consulta la pestaña <strong>Legal</strong>.</p>
      `,
      spoken: 'Patrimonio Inteligente es una obra intelectual registrada ante el INDAUTOR bajo folio federal y protegida por las leyes mexicanas de derechos de autor y privacidad. Nunca vendemos tus datos y dentro del bot puedes borrar tu historial en cualquier momento con el comando borrar datos.'
    }
  ];

  const FALLBACK_ENTRY = {
    id: 'fallback',
    display: `
      <p>Gracias por tu pregunta. Para cuidar tu seguridad y darte solo información verificada, estoy enfocada únicamente en los contenidos de <strong>Patrimonio Inteligente</strong> y en el funcionamiento educativo de <strong>Actinver / Bursanet</strong> y <strong>Bitso</strong>.</p>
      <p>Si tu consulta es sobre un tema particular de tu cuenta bancaria o soporte técnico directo, te recomiendo revisar el centro de ayuda oficial de <strong>Bitso</strong> o <strong>Actinver</strong>. Si quieres aprender sobre nuestra plataforma, prueba preguntarme por ejemplo: <em>«¿Cómo funciona Actinver solo?»</em>, <em>«¿Cómo funciona Bitso solo?»</em> o <em>«¿Cuándo conviene saltar a híbrido?»</em>.</p>
    `,
    spoken: 'Gracias por tu pregunta. Para darte únicamente información confiable y verificada, estoy concentrada en Patrimonio Inteligente y en el uso educativo de Actinver y Bitso. Si necesitas soporte directo sobre tu cuenta, te recomiendo contactar al soporte oficial de tu plataforma. Si gustas, puedes preguntarme cómo funciona Actinver solo, cómo funciona Bitso solo, qué es la modalidad híbrida o cuándo conviene dar el salto.'
  };

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s/]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function findBestAnswer(rawQuestion) {
    const q = normalizeText(rawQuestion);
    if (!q) return KNOWLEDGE_BASE[0];

    // Intent overrides for high-precision natural phrasing on the 4 core pillars
    if (/(cuando|momento|listo|conviene|saltar|pasar|brincar|cambiar)/.test(q) && /(hibrid|dos|ambos|mezcl|combin)/.test(q)) {
      return KNOWLEDGE_BASE.find(e => e.id === 'cuando_saltar_hibrido');
    }
    if (/(hibrid|dualidad|barbell|los dos|ambos|combinar|mezclar)/.test(q) || (q.includes('actinver') && q.includes('bitso') && !q.includes('comision'))) {
      return KNOWLEDGE_BASE.find(e => e.id === 'modalidad_hibrida');
    }
    if (/(actinver|bursanet)/.test(q) && /(solo|sola|por si|como funciona|que es|unicamente|puro)/.test(q)) {
      return KNOWLEDGE_BASE.find(e => e.id === 'actinver_solo');
    }
    if (/(bitso|bitcoin)/.test(q) && /(solo|sola|por si|como funciona|que es|unicamente|puro)/.test(q)) {
      return KNOWLEDGE_BASE.find(e => e.id === 'bitso_solo');
    }

    const tokens = q.split(' ').filter(t => t.length >= 2);
    let bestEntry = null;
    let bestScore = 0;

    for (const entry of KNOWLEDGE_BASE) {
      let score = 0;
      for (const tag of entry.tags) {
        const nTag = normalizeText(tag);
        if (q.includes(nTag)) {
          score += nTag.includes(' ') ? 8 : 4;
        } else {
          const tagTokens = nTag.split(' ');
          let hits = 0;
          for (const tt of tagTokens) {
            if (tt.length >= 3 && tokens.some(tok => tok === tt || tok.startsWith(tt) || tt.startsWith(tok))) {
              hits++;
            }
          }
          if (hits > 0 && hits === tagTokens.length) score += 3;
          else if (hits > 0) score += hits * 0.8;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestEntry = entry;
      }
    }

    return bestScore >= 2.2 ? bestEntry : FALLBACK_ENTRY;
  }

  // Speech Synthesis (Natural Spanish Voice selector)
  let preferredVoice = null;
  function loadNaturalSpanishVoice() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return;
    const priorityNames = ['dalia', 'sabina', 'paulina', 'google español', 'monica', 'mónica', 'elena', 'sofia', 'sofía', 'natural'];
    const esVoices = voices.filter(v => (v.lang || '').toLowerCase().startsWith('es'));
    preferredVoice =
      esVoices.find(v => (v.lang || '').toLowerCase().includes('mx') && priorityNames.some(p => v.name.toLowerCase().includes(p))) ||
      esVoices.find(v => priorityNames.some(p => v.name.toLowerCase().includes(p))) ||
      esVoices.find(v => (v.lang || '').toLowerCase().includes('mx')) ||
      esVoices[0] ||
      null;
  }

  if ('speechSynthesis' in window) {
    loadNaturalSpanishVoice();
    window.speechSynthesis.onvoiceschanged = loadNaturalSpanishVoice;
  }

  function stopSpeaking() {
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    const stopBtn = document.getElementById('ariaStopVoiceBtn');
    if (stopBtn) stopBtn.hidden = true;
    document.querySelectorAll('.aria-orb-core, .aria-orb-mini').forEach(el => el.classList.remove('is-speaking'));
  }

  function speakNatural(text) {
    if (!('speechSynthesis' in window) || !text) return;
    stopSpeaking();
    loadNaturalSpanishVoice();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = preferredVoice ? preferredVoice.lang : 'es-MX';
    if (preferredVoice) utter.voice = preferredVoice;
    utter.rate = 0.98;
    utter.pitch = 1.02;
    const stopBtn = document.getElementById('ariaStopVoiceBtn');
    const setSpeaking = (on) => {
      if (stopBtn) stopBtn.hidden = !on;
      document.querySelectorAll('.aria-orb-core, .aria-orb-mini').forEach(el => el.classList.toggle('is-speaking', on));
    };
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utter);
  }

  function initAriaWidget() {
    if (document.getElementById('ariaWidgetRoot')) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition || null;
    const hasSpeechRec = Boolean(SpeechRecognition);
    const hasSpeechOut = 'speechSynthesis' in window;

    let interactionMode = 'voice'; // 'voice' | 'text'
    let isListening = false;
    let recognition = null;

    const root = document.createElement('div');
    root.id = 'ariaWidgetRoot';
    root.className = 'aria-widget-root';
    root.innerHTML = `
      <button
        type="button"
        id="ariaFab"
        class="aria-fab aria-fab-orb"
        aria-label="Abrir asistente Aria por voz o por escrito. Atajo de teclado: Alt más A"
        aria-expanded="false"
        aria-controls="ariaPanel"
        title="Habla o escribe con Aria (Alt + A)"
      >
        <span class="aria-label-pill">
          <span class="aria-label-title">✨ Pregúntale a Aria</span>
          <span class="aria-label-sub">🎙️ Voz o ✍️ Texto · Alt+A</span>
        </span>
        <span class="aria-orb-wrapper" aria-hidden="true">
          <span class="aria-pulse-ring"></span>
          <span class="aria-pulse-ring"></span>
          <span class="aria-orb-core"></span>
        </span>
      </button>

      <section
        id="ariaPanel"
        class="aria-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="ariaTitle"
        aria-describedby="ariaSubtitle"
        hidden
      >
        <header class="aria-header">
          <div class="aria-header-info">
            <span class="aria-orb-mini" aria-hidden="true"></span>
            <div>
              <h2 id="ariaTitle" class="aria-title">Aria · Guía Inclusiva</h2>
              <p id="ariaSubtitle" class="aria-subtitle">Voz o Texto · Actinver, Bitso e Híbrido</p>
            </div>
          </div>
          <div class="aria-header-actions">
            <button type="button" id="ariaStopVoiceBtn" class="aria-icon-btn aria-stop-btn" aria-label="Detener voz de Aria (Alt más S)" title="Detener voz (Alt + S)" hidden>
              ⏹️ Silenciar
            </button>
            <button type="button" id="ariaCloseBtn" class="aria-icon-btn" aria-label="Cerrar asistente Aria (Escape)" title="Cerrar (Esc)">
              ✕
            </button>
          </div>
        </header>

        <!-- Selector explícito de modo Voz vs Escrito -->
        <div class="aria-mode-bar" role="radiogroup" aria-label="Elige cómo deseas interactuar con Aria">
          <button type="button" id="ariaModeVoice" class="aria-mode-btn is-active" role="radio" aria-checked="true">
            🎙️ Modo Voz <span class="aria-mode-hint">(habla y escucha)</span>
          </button>
          <button type="button" id="ariaModeText" class="aria-mode-btn" role="radio" aria-checked="false">
            ✍️ Modo Texto <span class="aria-mode-hint">(silencioso)</span>
          </button>
        </div>

        <!-- Píldoras de preguntas rápidas -->
        <div class="aria-quick-pills" role="group" aria-label="Preguntas frecuentes rápidas">
          <button type="button" class="aria-pill" data-q="¿Cómo funciona Actinver por sí solo?">🏢 Actinver solo</button>
          <button type="button" class="aria-pill" data-q="¿Cómo funciona Bitso por sí solo?">🪙 Bitso solo</button>
          <button type="button" class="aria-pill" data-q="¿Cómo funciona la modalidad híbrida?">⚖️ Modo Híbrido</button>
          <button type="button" class="aria-pill" data-q="¿Cuándo conviene saltar a la modalidad híbrida?">🚀 ¿Cuándo pasar a Híbrido?</button>
          <button type="button" class="aria-pill" data-q="¿Es seguro? ¿Ustedes tocan mi dinero?">🔒 Seguridad</button>
          <button type="button" class="aria-pill" data-q="¿Qué comisiones cobran Bitso y Actinver?">💳 Comisiones</button>
        </div>

        <!-- Historial accesible con aria-live para lectores de pantalla -->
        <div id="ariaMessages" class="aria-messages" role="log" aria-live="polite" aria-atomic="false" aria-relevant="additions" tabindex="0"></div>

        <!-- Estado de micrófono para accesibilidad -->
        <div id="ariaStatus" class="aria-status" role="status" aria-live="polite"></div>

        <!-- Controles de entrada (Voz + Texto) -->
        <form id="ariaForm" class="aria-input-area" autocomplete="off">
          <button
            type="button"
            id="ariaMicBtn"
            class="aria-mic-btn"
            aria-label="Activar micrófono para preguntar hablando (Alt más M)"
            aria-pressed="false"
            title="Hablar por micrófono (Alt + M)"
            ${hasSpeechRec ? '' : 'disabled'}
          >
            <span aria-hidden="true">🎙️</span>
            <span class="aria-mic-text">${hasSpeechRec ? 'Hablar' : 'Sin mic'}</span>
          </button>
          <label for="ariaTextInput" class="sr-only">Escribe tu pregunta para Aria</label>
          <input
            type="text"
            id="ariaTextInput"
            class="aria-text-input"
            placeholder="Pregunta con tus palabras (ej. ¿cómo funciona Actinver solo?)"
          />
          <button type="submit" id="ariaSendBtn" class="aria-send-btn" aria-label="Enviar pregunta">
            Enviar
          </button>
        </form>
        <div class="aria-footer-note">
          ♿ Accesible con teclado (<kbd>Alt+A</kbd> abrir · <kbd>Alt+M</kbd> voz · <kbd>Alt+S</kbd> callar) · Contenido educativo (cero asesoría regulada)
        </div>
      </section>
    `;

    document.body.appendChild(root);

    const fab = document.getElementById('ariaFab');
    const panel = document.getElementById('ariaPanel');
    const closeBtn = document.getElementById('ariaCloseBtn');
    const stopVoiceBtn = document.getElementById('ariaStopVoiceBtn');
    const modeVoiceBtn = document.getElementById('ariaModeVoice');
    const modeTextBtn = document.getElementById('ariaModeText');
    const messagesEl = document.getElementById('ariaMessages');
    const statusEl = document.getElementById('ariaStatus');
    const form = document.getElementById('ariaForm');
    const inputEl = document.getElementById('ariaTextInput');
    const micBtn = document.getElementById('ariaMicBtn');

    function setStatus(msg) {
      statusEl.textContent = msg || '';
    }

    function addMessage(sender, htmlContent, spokenText) {
      const bubble = document.createElement('article');
      bubble.className = sender === 'user' ? 'aria-msg aria-msg-user' : 'aria-msg aria-msg-bot';
      bubble.setAttribute('aria-label', sender === 'user' ? 'Tu pregunta' : 'Respuesta de Aria');

      const body = document.createElement('div');
      body.className = 'aria-msg-body';
      if (sender === 'user') {
        body.textContent = htmlContent;
      } else {
        body.innerHTML = htmlContent;
      }
      bubble.appendChild(body);

      if (sender === 'bot' && spokenText && hasSpeechOut) {
        const replayBtn = document.createElement('button');
        replayBtn.type = 'button';
        replayBtn.className = 'aria-replay-btn';
        replayBtn.textContent = '🔊 Escuchar respuesta';
        replayBtn.setAttribute('aria-label', 'Escuchar esta respuesta en voz alta');
        replayBtn.addEventListener('click', () => speakNatural(spokenText));
        bubble.appendChild(replayBtn);
      }

      messagesEl.appendChild(bubble);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function setMode(mode, announce) {
      interactionMode = mode;
      const isVoice = mode === 'voice';
      modeVoiceBtn.classList.toggle('is-active', isVoice);
      modeVoiceBtn.setAttribute('aria-checked', String(isVoice));
      modeTextBtn.classList.toggle('is-active', !isVoice);
      modeTextBtn.setAttribute('aria-checked', String(!isVoice));
      micBtn.hidden = !isVoice;
      micBtn.classList.toggle('is-highlighted', isVoice && hasSpeechRec);

      if (!isVoice) {
        stopSpeaking();
        stopListening();
        setStatus('✍️ Modo Texto activo (silencioso). Escribe tu pregunta abajo.');
      } else {
        const msg = hasSpeechRec
          ? '🎙️ Modo Voz activo. Pulsa "Hablar" (o Alt+M) para preguntarme con tu voz, o escribe abajo y te responderé hablando.'
          : '🔊 Lectura en voz alta activa. Tu navegador no soporta micrófono aquí, pero puedes escribir y te responderé hablando.';
        setStatus(msg);
        if (announce && hasSpeechOut) {
          speakNatural('Modo voz activado. Puedes hablarme presionando el botón de micrófono o escribirme y te responderé en voz alta.');
        }
      }
    }

    function handleQuestion(rawText) {
      const clean = (rawText || '').trim();
      if (!clean) return;
      addMessage('user', clean);
      const ans = findBestAnswer(clean);
      setTimeout(() => {
        addMessage('bot', ans.display, ans.spoken);
        if (interactionMode === 'voice' && hasSpeechOut) {
          speakNatural(ans.spoken);
        }
      }, 180);
    }

    function stopListening() {
      isListening = false;
      if (recognition) {
        try { recognition.stop(); } catch (_) {}
      }
      micBtn.classList.remove('is-listening');
      micBtn.setAttribute('aria-pressed', 'false');
      document.querySelectorAll('.aria-orb-core, .aria-orb-mini').forEach(el => el.classList.remove('is-listening'));
      const lbl = micBtn.querySelector('.aria-mic-text');
      if (lbl && hasSpeechRec) lbl.textContent = 'Hablar';
    }

    function startListening() {
      if (!hasSpeechRec) {
        setStatus('Tu navegador no admite micrófono; puedes escribir tu pregunta abajo.');
        return;
      }
      stopSpeaking();
      if (!recognition) {
        recognition = new SpeechRecognition();
        recognition.lang = 'es-MX';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
          isListening = true;
          micBtn.classList.add('is-listening');
          micBtn.setAttribute('aria-pressed', 'true');
          document.querySelectorAll('.aria-orb-core, .aria-orb-mini').forEach(el => el.classList.add('is-listening'));
          const lbl = micBtn.querySelector('.aria-mic-text');
          if (lbl) lbl.textContent = 'Escuchando…';
          setStatus('🎙️ Te escucho… habla con naturalidad.');
        };

        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setStatus('');
          inputEl.value = '';
          handleQuestion(transcript);
        };

        recognition.onerror = (ev) => {
          const errMsg = ev.error === 'not-allowed'
            ? 'Permiso de micrófono denegado. Puedes escribir tu pregunta o habilitar el micrófono en tu navegador.'
            : 'No alcancé a escucharte bien. Intenta hablar de nuevo o escribe tu pregunta.';
          setStatus(errMsg);
          stopListening();
        };

        recognition.onend = () => {
          stopListening();
        };
      }
      try {
        recognition.start();
      } catch (_) {
        stopListening();
      }
    }

    function openPanel() {
      panel.hidden = false;
      fab.setAttribute('aria-expanded', 'true');
      if (messagesEl.children.length === 0) {
        const welcome = KNOWLEDGE_BASE[0];
        addMessage('bot', welcome.display, welcome.spoken);
        setMode(interactionMode, false);
      }
      setTimeout(() => {
        if (interactionMode === 'voice' && hasSpeechRec) micBtn.focus();
        else inputEl.focus();
      }, 40);
    }

    function closePanel() {
      stopSpeaking();
      stopListening();
      panel.hidden = true;
      fab.setAttribute('aria-expanded', 'false');
      fab.focus();
    }

    fab.addEventListener('click', () => {
      if (panel.hidden) openPanel();
      else closePanel();
    });
    closeBtn.addEventListener('click', closePanel);
    stopVoiceBtn.addEventListener('click', () => {
      stopSpeaking();
      setStatus('🔇 Voz detenida.');
    });
    modeVoiceBtn.addEventListener('click', () => setMode('voice', true));
    modeTextBtn.addEventListener('click', () => setMode('text', false));

    micBtn.addEventListener('click', () => {
      if (interactionMode !== 'voice') setMode('voice', false);
      if (isListening) stopListening();
      else startListening();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = inputEl.value;
      inputEl.value = '';
      handleQuestion(val);
    });

    root.querySelectorAll('.aria-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        handleQuestion(btn.getAttribute('data-q'));
      });
    });

    // Global accessible keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) {
        closePanel();
      } else if (e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        if (panel.hidden) openPanel();
        else inputEl.focus();
      } else if (e.altKey && (e.key === 'm' || e.key === 'M')) {
        e.preventDefault();
        if (panel.hidden) openPanel();
        if (interactionMode !== 'voice') setMode('voice', false);
        if (isListening) stopListening();
        else startListening();
      } else if (e.altKey && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        stopSpeaking();
        setStatus('🔇 Voz detenida.');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAriaWidget);
  } else {
    initAriaWidget();
  }
})();
