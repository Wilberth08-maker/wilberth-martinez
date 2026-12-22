# CLAUDE.md — Portafolio de Wilberth Adair Martínez Puc

Portafolio web profesional e interactivo: **Ingeniería Civil · Geotecnia · Desarrollo de Software e IA**.
Estética "Geohidrología & CAD oscuro": retícula milimétrica, cotas CAD, HUD con coordenadas, curvas de nivel animadas.

---

## 0. Reglas innegociables

1. **NUNCA ejecutar `git commit`, `git push`, `git rebase`, `git reset` ni nada que reescriba historial.** `git init` ya existe. El autor hace todos los commits manualmente desde **Git Bash**.
2. Al terminar cada sub-fase: detenerse, explicar qué se hizo y entregar un bloque listo para copiar:
   ```bash
   git status
   git add .
   git commit -m "<gitmoji> tipo(alcance): descripción en español"
   ```
   | Gitmoji | Tipo | Uso |
   |---|---|---|
   | `:sparkles:` | `feat` | Funcionalidades, rutas, componentes, widgets interactivos |
   | `:lipstick:` | `ui` / `style` | Estilos, Tailwind, paleta, retícula CAD, animaciones visuales |
   | `:bug:` | `fix` | Errores, responsive, bugs lógicos |
   | `:rocket:` | `chore` / `perf` / `deploy` | Setup, Vercel, rendimiento, despliegue |
   | `:memo:` | `docs` | `CLAUDE.md`, `README.md` |
   | `:recycle:` | `refactor` | Reorganización sin cambio funcional |
3. **No inventar ni exagerar datos.** Solo la información verificada de la sección 4. Si falta un enlace (PermeaLab, redes de IngeTerra, Steam), dejar `null` en `src/data/` y ocultar el botón; preguntar al autor.
4. Antes de programar cada fase: hacer preguntas puntuales y sugerir 2–3 mejoras de UX para que el autor elija.

---

## 1. Stack

| Capa | Tecnología |
|---|---|
| Core | React 19 + Vite (JavaScript / JSX), raíz `.` |
| Estilos | Tailwind CSS v4 (`@tailwindcss/vite`), tokens en `@theme` dentro de `src/index.css` |
| Rutas | `react-router-dom` (`BrowserRouter`) → `/` y `/asesorias` |
| Iconos | `lucide-react` (v1 no trae logos de marcas: GitHub en `components/home/BrandIcons.jsx`; redes con íconos genéricos) |
| Fuentes | **Space Grotesk** (UI) + **JetBrains Mono** (coordenadas, fórmulas, métricas), alojadas en `public/fonts/` y declaradas en `src/fonts.css` (sin pedir nada a Google Fonts) |
| Gráficos | Canvas 2D nativo, `requestAnimationFrame`, HiDPI (`devicePixelRatio`), pausa con `visibilitychange` y `prefers-reduced-motion` |
| i18n | `LanguageContext` + diccionario `src/data/content.js` (ES/EN) **solo para `/`**. `/asesorias` es exclusivamente en español |
| Deploy | Vercel (`vercel.json` con rewrite SPA `/(.*) → /index.html`) · cuenta GitHub `Wilberth08-maker` |

Scripts: `npm run dev` · `npm run build` · `npm run preview` · `npm run lint`.

---

## 2. Tokens de diseño (paleta definitiva)

Definidos en `src/index.css` → `@theme`. Usar como `bg-basalt`, `text-cyan-geo`, `border-slate-elev`, etc.

| Token Tailwind | Hex | Nombre | Uso |
|---|---|---|---|
| `basalt` | `#080B10` | Basalto Profundo | Fondo base + retícula CAD |
| `slate-cad` | `#131A24` | Pizarra CAD | Tarjetas, paneles |
| `slate-elev` | `#1C2636` | Pizarra Elevada | Hover, modales, bordes activos |
| `cyan-geo` | `#38BDF8` | Cian Geohidrológico | Acento principal, flujo, enlaces activos |
| `steel` | `#0284C7` | Azul Acero Hidráulico | Botones primarios, líneas guía, fases |
| `sensor` | `#14B8A6` | Turquesa Sensor | Métricas, lecturas IoT, verificado |
| `limestone` | `#E2B96F` | Caliza / Arena Fina | **Solo** etiquetas de suelos / SUCS |
| `ink` | `#E2E8F0` | Blanco Técnico | Texto principal |
| `ink-muted` | `#94A3B8` | Gris CAD | Texto secundario |

Fuentes: `font-sans` = Space Grotesk · `font-mono` = JetBrains Mono.

---

## 3. Arquitectura de carpetas

```
src/
  main.jsx              # Hidrata el HTML prerenderizado (o dibuja desde cero)
  Root.jsx              # Router + LanguageProvider + App (común a navegador y prerenderizado)
  entry-server.jsx      # Solo al compilar: HTML de cada ruta
  App.jsx               # <Routes>
  index.css             # Tailwind + @theme + utilidades CAD
  pages/
    Home.jsx            # Ruta "/"  (bilingüe)
    Asesorias.jsx       # Ruta "/asesorias" (solo español)
  components/
    layout/             # HUD, Layout, Footer, CadCorners
    canvas/             # TopoCanvas (curvas de nivel + flujo)
    home/               # Contact, StratigraphicProfile, Hero, TechSheet, Projects, ProjectFilters, ProjectCard, ProjectPlate, ProjectSheet, PhotoCarousel, linkIcons, DarcyLab, PermeameterSchematic, KScale, ProjectVideo, SkillsMatrix, Timeline
    asesorias/          # AsesoriasHeader, Hero, Temario, Modalidades, Diagnostico (5A) · Faq, CtaFinal, AsesoriasFooter, WhatsAppFab (5B)
  context/
    LanguageContext.jsx
  hooks/                # useCursor, useReducedMotion, etc.
  data/
    content.js          # Diccionario ES/EN de "/"
    profile.js          # Contacto y enlaces (fuente única de verdad)
  utils/
    topoEngine.js       # Motor del fondo (sin window/document; corre en workers/topo.worker.js)
    topoHost.js         # Conecta el motor con la página (worker u hilo principal si no hay soporte)
    darcy.js            # k = QL/(AΔH·t), K20 = kT·(ηT/η20)
    whatsapp.js         # whatsappLink(texto) + mensaje del mini-diagnóstico
```

---

## 4. Datos verificados (fuente de verdad)

- **Nombre:** Wilberth Adair Martínez Puc — Chetumal, Quintana Roo, México.
- **Contacto:** WhatsApp `+52 983 190 28 58` (`https://wa.me/529831902858`) · `wilberthmtzpuc@gmail.com` · correo académico `L24390081@chetumal.tecnm.mx` · `https://github.com/Wilberth08-maker` · LinkedIn `https://www.linkedin.com/in/wilberth-martinez-puc` · CV (por ahora solo de desarrollo de software) en `public/cv/wilberth-martinez-puc-cv-desarrollo.pdf`.
- **Fechas (del CV y del autor):** ingreso a Ing. Civil ITCH agosto 2024 · DEV.F curso Frontend asistido con IA nov–dic 2024 · Master DEV.F desde febrero 2025 · Santander Fundamentos de ChatGPT jun–jul 2025 · OMM 2021–2022 · ENECB noviembre 2025.
- **Formación:** Ing. Civil, Instituto Tecnológico de Chetumal (TecNM), 5.º semestre concluido, promedio 9.8/10, 1.er lugar de generación. Técnico en Construcción Titulado (marzo 2026). Master DEV.F (beca completa por rendimiento, 2025). Santander Open Academy – Fundamentos de ChatGPT.
- **Herramientas CAD:** AutoCAD (uso frecuente en la escuela) y CivilCAD.
- **Enfoque:** geotecnia, mecánica de suelos y geohidrología (en formación continua) + Frontend/Fullstack asistido con IA.
- **Proyectos:** PermeaLab (Arduino Uno, 4 relevadores, sensor de flujo, LCD I2C; app JS en Vercel: Darcy, K20, granulometría, SUCS) · **Albañil Simulator** (nombre oficial del juego; id interno `simulador`; portada del autor `public/img/proyectos/albanil-simulator.webp`, original en `_originales/proyectos/`; primera persona, estética PS1 low-poly, juego para navegador con motor propio en JS sobre Three.js r187 + React 19 + Zustand 5 + Tailwind 4 + Vite 8 + Web Audio API + Canvas; texturas, sonidos y música 100 % generados por código; ~37,700 líneas en 100+ archivos; de ayudante a Maestro Albañil en una colonia mexicana; pulido para beta cerrada y Steam, Context Engineering; video promocional pendiente → `links.simuladorVideo: null`) · **Programa Delfín 2026** (estancia UMSNH con Dr. José Alberto Guzmán Torres, app en Tianguis de la Ciencia; ensayos: triaxial, test Carazas, extracción de núcleos asfálticos, permeabilidad del asfalto, compresión; 13 fotos en `public/img/delfin/`) · **INTBAU Grassroots** (talleres de construcción tradicional con tierra, cal, piedra y madera + intervención periurbana en Jardines de la Mintsïta; constancia de participación; video oficial `https://www.youtube.com/watch?v=nTsUx2Z7N6Q`, no es del autor; en las fotos el autor es quien lleva **gorra rosa y playera negra** (no mencionarlo en los pies de foto: se escriben en primera persona implícita, p. ej. "Con la Arq. Lorena Preciado…"); aparecen también la Arq. Lorena Preciado, la Dra. Ingrid y la Arq. Marta) — **van como proyectos separados** · Bajareque tecnificado vs. block (cartel 60×90 cm, Taller de Investigación I ITCH 2026, coautores Jhemner Jesús Guerrero Bazán y Héctor Enrique Yah Gómez, asesor Dr. Ricardo E. Vega Azamar; cartel completo en PDF `public/docs/bajareque-cartel.pdf` (enlace "Ver cartel (PDF)", metadatos limpios) y miniatura como portada atenuada en `public/img/bioconstruccion/`; **no mostrar la calificación**) · IngeTerra (YouTube/TikTok/Instagram, Canvas 2D, Python XTTS, personaje MUSGo) · Clon ChatGPT (`cloneChatGPT`, `backend-clone-chagGPT`; app en Vercel `https://clone-chat-gpt-beta.vercel.app/`; galería de 6 elementos con pies del autor (`chatgptGallery`, `galleryKind: 'shots'` → textos "capturas"): fórmulas KaTeX, **video del autor** del streaming de Gemini con Server-Sent Events (`public/video/chatgpt-streaming.mp4`, comprimido con ffmpeg-static desde el scratchpad: H.264 CRF 24, sin audio, recortada la barra del navegador, `faststart`, 1376×646, ~1 MB; póster `chatgpt-02-streaming-poster.webp`; original en `_originales/proyectos/chatgpt/streaming-original.mp4`; reproducción automática en bucle sin sonido salvo con reduced-motion), vista móvil, código con resaltado y modo oscuro, historial en PostgreSQL + autenticación JWT con notificación (una sola captura); portada = captura de código con historial (`chatgpt.webp`). Tipo "Fullstack + API de Gemini", stack React · Express · PostgreSQL · Gemini API (ya no OpenAI); capturas sin la barra del navegador en `public/img/proyectos/chatgpt-0n-*.webp`, originales en `_originales/proyectos/chatgpt/`) · Clon Airbnb (`Modulo-4.-Introduccion-a-React`, carpeta `clon-airbnb`; app en Vercel `https://clon-airbnb-tau.vercel.app/`; registro e inicio de sesión **simulados** en `localStorage`, sin servidor: no llamarlo "autenticación"; galería de 4 capturas `airbnbGallery`, originales en `_originales/proyectos/airbnb/`; el autor no tiene el repo en su laptop y no quiere modificarlo: las rutas directas dan 404 —enlazar solo a la raíz— y varias fotos externas del catálogo ya no cargan, por eso no se usan las capturas de Experiencias y Servicios) · API de gestor de tareas tipo Trello (**el proyecto es solo la API**, repo `API`: Node.js + Express, CRUD de tareas sobre un archivo JSON, desplegada en Render; sin capturas ni demo, portada = dibujo CAD con sus endpoints reales → Express → db.json; id interno `trello`).
- **Enlaces confirmados:** PermeaLab app `https://permealab.vercel.app/` · repo `Wilberth08-maker/PermeaLab` (público, en refactorización). Albañil Simulator: sin enlace (lanzamiento próximo en Steam). IngeTerra: Instagram `ing_terra` · TikTok `@ingeterra` · YouTube `@IngeTerra`.
- **Reconocimientos:** Finalista estatal OMI (C++, 2023) · Mención Honorífica estatal OMF (2023) · Participación OMM · Representante de Q. Roo en Festival Académico Nacional DGETI Matemáticas (Querétaro, 2024) · Representante ITCH en ENECB TecNM (noviembre 2025) · Programa Delfín (UMSNH, 2026) · Beca DEV.F (2025).
- **Asesorías (confirmado por el autor, dic 2026; contenido en `src/data/asesorias.js`):** Matemáticas y Física para primaria, secundaria, preparatoria y primeros semestres de universidad (incluye Estática). **No** Química ni Programación por ahora; **no** preparación para exámenes de admisión (solo exámenes escolares). Experiencia: desde 2024 asesora a compañeros de Ing. Civil; aún no ha dado clases a nivel prepa (no afirmar experiencia con ese nivel). Modalidades: **a domicilio** (recomendada, Chetumal) y **en línea** (Google Meet); individual; sesiones de 1 h; ejercicios personalizados y guías. **1.ª clase de diagnóstico gratis.** Horario: L–V 15:00–22:00 · sábado 8:00–15:00 · vacaciones escolares lunes a sábado 8:00–18:00 (vacaciones actuales hasta el 28 de enero de 2027; regresa a clases el 29: `vacation.until` en `asesorias.js`, actualizar cada periodo). Precio: se publica "desde $150 MXN la hora"; el precio exacto por nivel se acuerda por WhatsApp (referencia interna: primaria $150–180, secundaria $180–220, prepa $200–250, universidad $250–300). **FAQ (dic 2026):** a domicilio sin costo extra en colonias cercanas (no publicar el nombre de su fraccionamiento); si queda lejos, el traslado se acuerda por WhatsApp (no publicar cifra). Pago en efectivo o transferencia. Los padres pueden estar presentes; reciben reportes de avance. En línea no se necesita cámara, solo dispositivo e internet. En el diagnóstico el alumno presta su libreta para ver cómo enseña su maestro y adaptarse. 10 % de descuento al pagar 4 sesiones o más por adelantado. Cancelar o reagendar con al menos un día de anticipación. Asesoría grupal posible si los alumnos se organizan, con precio por alumno algo más económico (se acuerda por WhatsApp; las sesiones siguen siendo individuales por defecto).

---

## 5. Plan por fases

| Fase | Sub-fase | Contenido | Estado |
|---|---|---|---|
| 1 Setup | 1A | Vite + Tailwind + dependencias + fuentes + estructura base | ✅ |
| | 1B | React Router (`/`, `/asesorias`, `/flyer`→`/asesorias`, 404 CAD) + `ScrollToTop` + `vercel.json` | ✅ |
| 2 Sistema visual CAD | 2A | Layout base, HUD con X/Y en tiempo real, retícula, selector ES/EN (persistido en `localStorage`, detección inicial con `navigator.language`). Mejoras aprobadas: **A** HUD que se compacta al hacer scroll + barra de progreso en la regla; **B** cursor-retícula CAD (solo puntero fino) con coordenadas en px; **C** indicador de sección `SEC 0n / NOMBRE` con segmentos clicables. Coordenadas del HUD en estilo **UTM 16Q referencial** con origen aproximado en Chetumal (decorativo, rotulado "ref.") | ✅ |
| | 2B | **Canvas 2D** (`src/utils/topoEngine.js` + `components/canvas/TopoCanvas.jsx`): curvas de nivel por *marching squares* (equipotenciales, Δ = 0.5 m, maestras cada 2 m) + partículas de flujo con Ley de Darcy `v = −K·∇h`. Mejoras aprobadas: **A** cursor = pozo de bombeo (cono de abatimiento + radio de influencia); **B** profundidad con scroll (curvas se atenúan, flujo gana presencia, parallax 0.35); **C** cotas rotuladas en curvas maestras. Intensidad "equilibrio": protagónico en el hero, se atenúa ~35 % al bajar; halo radial detrás del texto del hero. 60 FPS, HiDPI (dpr ≤ 2), pausa en pestaña oculta, calidad adaptativa, plano estático con `prefers-reduced-motion` | ✅ |
| 3 Hero y proyectos | 3A | `Hero` + `TechSheet` (**A** ficha técnica tipo cuadro de datos CAD, datos verificados) + `Projects`/`ProjectFilters`/`ProjectCard`: filtros Todos / Geotecnia & Lab / Simulación 3D & Divulgación / Desarrollo Web & APIs con **B** contador y entrada escalonada, **C** filtro en la URL (`?filtro=geotecnia\|simulacion\|web`) + botón para copiar el enlace (`…#proyectos`). Datos en `src/data/projects.js` (un proyecto puede tener varias categorías: PermeaLab = geotecnia + web) | ✅ |
| | 3B | Tarjetas + calculadora Darcy/K20 (PermeaLab) + galería/video. Idea aprobada: esquema SVG/Canvas animado del permeámetro (gabinete, 2 recipientes, mangueras con flujo cian, reglas graduadas, LEDs) inspirado en el prototipo real, sin foto. Hecho: **A** `DarcyLab` + `PermeameterSchematic` (SVG animado, flujo ascendente, sifonamiento si i ≥ ic) con las fórmulas exactas de PermeaLab en `utils/darcy.js`; **B** tarjetas con `interactive` que se expanden a todo el ancho; **C** `KScale` regla log de K con rangos KREF y aptitud ASTM D2434; **Ajustes 3B:** se eliminó `StageInspector`; la tarjeta se expande si tiene `interactive`, `video` o `gallery`. `ProjectVideo` (YouTube con fachada → iframe `youtube-nocookie` solo al hacer clic, o `<video preload="none">` para archivos en `public/`); el simulador usa `video: links.simuladorVideo` (null = no se muestra). `ProjectGallery`: miniatura de portada en la tarjeta + mosaico en columnas (sin recortar) + visor `<dialog>` con flechas/Esc. Fotos INTBAU en `public/img/intbau/intbau-0n.webp` (1400 px) y `-sm.webp` (640 px), sin EXIF; originales en `_originales/` (ignorado por git). Pendiente: fotos de Delfín (`gallery: null` → `public/img/delfin/`). **Rediseño B (dic 2026):** ya no hay tarjetas que se expanden. `ProjectCard` = portada arriba 16:10 (foto real nítida, o `ProjectPlate`: dibujo CAD en SVG por proyecto para los que no tienen foto), resumen a 3 líneas, stack máx. 4 (+n), enlaces como íconos; toda la tarjeta (botón estirado) abre `ProjectSheet`: **visor de lámina** en `<dialog>` (contenido principal a la izquierda: interactivo, `PhotoCarousel` o video, o la portada grande; ficha a la derecha; rótulo CAD con HOJA n/9; Esc/X/clic fuera; el foco vuelve a la tarjeta). La portada se transforma en la lámina con **View Transitions API** (`view-transition-name: prj-sheet`; sin soporte o con reduced-motion, entrada CSS simple). `PhotoCarousel` reemplaza al mosaico: foto grande sin recortar + contador + pie + tira de miniaturas, flechas de teclado y deslizamiento táctil. Con un diálogo abierto la página no se desplaza (`html:has(dialog[open])`). Portadas de captura en `public/img/proyectos/` (PermeaLab app, banner de IngeTerra, clon de ChatGPT; WebP sin metadatos, originales en `_originales/proyectos/`; la miniatura de IngeTerra es un recorte 16:10 del banner), helper `shot()` en `projects.js` con `pos` = encuadre en la tarjeta; las portadas se atenúan a 85 % de brillo y se aclaran al pasar el cursor | ✅ |
| 4 Trayectoria | 4A | `SkillsMatrix` (sección `#trayectoria`, SEC 03) con datos en `src/data/skills.js`. Mejoras aprobadas: **B** niveles sin porcentajes: *Formal* (título, certificado o constancia), *En uso* (aplicada en proyecto propio), *En formación*; **A** al pasar el cursor o enfocar una competencia se resaltan los proyectos que la respaldan (y al pasar por una columna, las competencias de ese proyecto); **cuadro de cruce** CAD (competencias × proyectos, nodos tipo malla FEM, líneas guía); **fila puente** Ingeniería × Software calculada automáticamente (`BRIDGE_PROJECTS`); **trazabilidad de evidencia** (panel fijo con proyectos enlazados a `#prj-<id>` y títulos/constancias de `CREDENTIALS`). En móvil se muestra como lista por eje. AutoCAD y CivilCAD: *En uso*, evidencia = uso frecuente en materias de Ing. Civil (ITCH). La cuadrícula de proyectos usa `grid-flow-row-dense` para que una tarjeta expandida no deje huecos. Portada INTBAU = foto grupal (`cover`), mostrada como fondo atenuado con degradado (no añade altura a la tarjeta, la fila queda pareja) | ✅ |
| | 4B | `StratigraphicProfile` (datos en `src/data/timeline.js`): línea de tiempo como **perfil estratigráfico** (cada año = estrato con achurado SUCS decorativo, cotas, muestras M-0n), **filtros por tipo** (Olimpiadas y concursos / Investigación / Formación, con contador) y **animaciones**: barrena con broca helicoidal que baja con el scroll (vía `usePointer`, escritura por ref), estratos que se descubren al atravesarlos, muestras que entran escalonadas, nivel freático ▽ ondulante; todo estático con `prefers-reduced-motion`. `Contact` (SEC 04): **cuadro de rótulo CAD** con correo y correo académico (botón copiar con aviso), WhatsApp, GitHub, LinkedIn, CV y hoja 04/04 | ✅ |
| 5 Asesorías | 5A | Página ligera (sin cursor CAD ni Canvas, cursor nativo, solo retícula) con `AsesoriasHeader` + `Hero` de confianza (ficha del asesor con datos verificados) + `Modalidades` (tarjetas, barras de horario sobre regla de horas, costo). Mejoras aprobadas: **A** `Temario` como **ruta de aprendizaje** (niveles N1–N4 como nodos con tablist accesible y flechas de teclado; panel con temas por materia; botón "Pedir diagnóstico de X" que preselecciona el nivel); **C** `Diagnostico` (nivel, una o dos materias y una o varias necesidades + modalidad y tema opcionales → mensaje de WhatsApp prellenado con vista previa; dice "vi tu flyer" si llega con `utm_source=flyer`; nada se guarda). **Horario (rediseño, dic 2026):** `Horario.jsx` con datos por día en `schedules` (`vacaciones` / `clases`, índice 0 = lunes, `null` = no disponible) y lógica en `utils/horario.js` (hora de Chetumal fija UTC−5). **A** el horario actual va primero y grande (vacaciones mientras la fecha de Chetumal sea ≤ `vacation.until`), con el otro periodo resumido debajo ("A partir del 29 de enero…"); **B** semana tipo agenda L–D con regla de horas, HOY resaltado, domingo "No disponible" y botones para ver el otro periodo; **C** indicador "Ahora (lunes 16:40): disponible hasta las 18:00" o "fuera de horario · Próximo horario: mañana a las 8:00", con marca de la hora actual en la fila de hoy; se actualiza cada minuto | ✅ |
| | 5B | Mensaje de WhatsApp según origen (`leadSource`/`asesoriasLink` en `utils/whatsapp.js`: "vi tu flyer" solo con `?utm_source=flyer`, si no "vi tu página"). Mejoras aprobadas: **A** `WhatsAppFab` que aparece al pasar el hero y se oculta donde ya hay CTA (hero, diagnóstico, banda de cierre, pie) con IntersectionObserver, respeta `safe-area-inset-bottom`; **B** `Faq` (SEC 04) con `<details>`/`<summary>` nativos, numeración P-0n, "Tengo otra duda" por WhatsApp y JSON-LD `FAQPage` generado de `faq` en `asesorias.js`; **C** `CtaFinal` (SEC 05, CTA principal) + `AsesoriasFooter` como cuadro de rótulo CAD (contacto, secciones, enlaces al portafolio `/`, `/#proyectos`, `/#trayectoria`, GitHub, LinkedIn). En `/`, el rótulo de Contacto tiene una fila ASESORÍAS con enlace a `/asesorias` | ✅ |
| 6 QA | 6 | Mejoras aprobadas: **A** metadatos y vista previa al compartir por página: `seo.config.js` (plugin `seoPages` en `vite.config.js`) llena el bloque `<!-- seo:start/end -->` de `index.html` y al compilar escribe `dist/asesorias.html` con título, descripción, canonical, Open Graph y Twitter propios; `vercel.json` reescribe `/asesorias` → `/asesorias.html`. URL pública: `SITE_URL` o, en Vercel, `VERCEL_PROJECT_PRODUCTION_URL` (automática). Imágenes 1200×630 en `public/og/` (JPEG ~80 KB, generadas con sharp desde SVG: lámina CAD sin foto); **B** carga dividida: rutas con `lazy()` + `Suspense` (`/asesorias` ≈ 11 KB gz además del núcleo de React), `ProjectSheet` en su propio fragmento precargado en `requestIdleCallback` o al acercarse a la cuadrícula (se espera antes de la View Transition), `ScrollToTop` espera a que aparezca la sección del ancla, y `vite:preloadError` recarga la página una vez si un fragmento ya no existe tras un nuevo despliegue; **C** Canvas ahorrador: plano estático con ahorro de datos, ≤ 2 GB de memoria o ≤ 2 núcleos, y pausa con un `<dialog>` abierto. **Auditoría:** axe-core (WCAG 2 A/AA + buenas prácticas) sin violaciones en `/`, `/asesorias` y las láminas; contraste AA (texto sobre `steel` ahora `text-basalt` semibold, sin `ink-muted/70` ni opacidad sobre texto); `SkipLink` "Saltar al contenido" en ambas páginas (`main#contenido`); orden de encabezados en `DarcyLab`; sin desbordes en 320/375/768/1280 px. `.claude/launch.json` tiene `vite-preview` (puerto 4173) para probar la compilación | ✅ |

Actualizar la columna **Estado** al cerrar cada sub-fase.

---

## 6. Convenciones

- **Logo:** "W" como malla de elementos finitos (barras + nodos) → `components/layout/BrandMark.jsx` y `public/favicon.svg`.
- **Institución:** escribir "Instituto Tecnológico de Chetumal (TecNM)". "1.er lugar de generación" se muestra como dato en la ficha técnica, no como titular.

- **Contraste:** el blanco sobre `steel` da 4.1:1 (no pasa AA); en botones `bg-steel` usar `text-basalt` (4.8:1). No usar `text-ink-muted/<70-80>` ni `opacity` sobre texto.
- **Rendimiento:** no usar `backdrop-blur` en el fondo (`::backdrop`) de un `<dialog>` ni detrás de videos: con un video reproduciéndose, el desenfoque se recalcula en cada cuadro y traba equipos con gráficos integrados. La lámina usa `backdrop:bg-basalt/92` sin desenfoque.
- **Producción:** `https://wilberth-martinez.vercel.app/` (Vercel, despliegue automático con cada push a `main`). `vercel.json` da caché de un año a `/assets/` (nombres con hash) y `/fonts/` (si cambia una fuente, cambiarle el nombre) y excluye esa carpeta del rewrite SPA, para que un fragmento inexistente dé 404 y no HTML. `robots.txt` y `sitemap.xml` se generan al compilar (`seo.config.js`). El QR del flyer apunta a `https://wilberth-martinez.vercel.app/flyer`: si cambia el dominio, el QR impreso deja de servir.
- **Prerenderizado:** `npm run build` ejecuta `scripts/prerender.js`: compila y guarda dentro de `#root` el HTML ya dibujado de `/` (en español) y `/asesorias`; `main.jsx` lo hidrata. Por eso el primer render no debe depender del navegador (`window`, hora, `?query`, idioma): usar `useSyncExternalStore` con valor de servidor, como `useMinute` y `useLeadSource`. Inglés, `?filtro=` y 404 se dibujan desde cero (`html.csr`, lo decide el script en `<head>`). Una ruta nueva se agrega en `seo.config.js` y en `ENTRY`/`GUARD` de ese script.
- **Carga por partes (`/`):** los bloques `.cv-auto` no se acomodan durante la carga y `utils/settleBlocks.js` los prepara después, de uno en uno (`html.cv-ready`). El Canvas arranca cuando el navegador queda libre y dibuja en un Web Worker con `OffscreenCanvas` (`topoHost.js` le envía tamaño, puntero, scroll y pausas), para no ocupar el hilo de la página. Lighthouse móvil (dic 2026, medido desde la laptop del autor; mirar la mediana de 3 o más corridas, porque hay caídas aisladas cerca de 80): `/` mediana 95 en local con el worker, `/asesorias` mediana 98 en vivo, con 100 en accesibilidad, buenas prácticas y SEO.
- **Compartir:** el título y la descripción para buscadores y WhatsApp viven en `seo.config.js` (no en `index.html`). Una ruta nueva que deba verse bien al compartir se agrega ahí y en los rewrites de `vercel.json`.
- El cursor CAD oculta el nativo; dentro de un `<dialog>` abierto (visor de fotos) se restaura el cursor nativo, porque el diálogo queda encima del cursor CAD.
- Cada tarjeta de proyecto tiene ancla `#prj-<id>` (la usan la matriz de competencias y la estratigrafía). Si el filtro activo oculta la tarjeta, `Projects.jsx` vuelve a "Todos" antes de bajar a ella.
- Componentes en PascalCase, un componente por archivo, JSX funcional con hooks.
- Todo texto visible de `/` sale de `src/data/content.js` (nunca hardcodeado). Contacto y enlaces salen de `src/data/profile.js`.
- Mobile-first; accesibilidad: contraste AA, `aria-label` en iconos, foco visible, respetar `prefers-reduced-motion`.
- Posición del puntero y scroll: usar `subscribePointer` / `usePointer` (`src/utils/pointerStore.js`), un solo listener con `requestAnimationFrame`; los consumidores escriben al DOM por `ref` (sin `setState` por frame). El Canvas de 2B también se suscribe ahí.
- `document.documentElement.lang` lo fija cada página con `useDocumentMeta` (`src/hooks/useDocumentMeta.js`) (`/` según idioma, `/asesorias` siempre `es`).
- Canvas: un solo loop `requestAnimationFrame`, limpiar en `useEffect` cleanup, sin re-render de React por frame.
- WhatsApp de asesorías: `https://wa.me/529831902858?text=Hola%20Wilberth%2C%20vi%20tu%20flyer%20de%20asesor%C3%ADas%20de%20Matem%C3%A1ticas%20y%20F%C3%ADsica%20y%20me%20gustar%C3%ADa%20pedir%20informes.`
