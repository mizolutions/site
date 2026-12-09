# 🎛️ Control Tower — mizolutions.com

> **Propósito:** página única que responde en 30 segundos *"¿cómo está el sitio
> hoy y qué exige mi atención?"*
> **Owner:** tú (single operator). **Cadencia:** actualizar al inicio Y al cierre
> de cada sesión que toque el sitio.
>
> **Última actualización:** 2026-12-09 (**la página de CV `/misael` recibe accesos visibles: menú, footer y bloque en la home**). El sitio
> sigue **LIVE en `https://mizolutions.com`** (Astro 5 estático en Vercel, bilingüe EN/ES). Repo
> `mizolutions/site` (**público**), build verde (13 páginas + 3 feeds RSS), `astro check` 0/0/0.
>
> **🟢 Sesión 2026-12-09 — la página de CV deja de estar sin enlazar.**
> El operador no encontraba en el sitio el apartado donde se presenta y ofrece su CV. La página existe desde el
> 2026-06-23 (`/misael` y `/es/misael`, con su botón para descargar el PDF), pero ninguna parte visible del sitio
> enlazaba hacia ella: solo el JSON-LD y el bloque de referencias de uno de los dos posts publicados. Con el OK del
> operador ([#7](https://github.com/mizolutions/site/pull/7), RAID D-14) recibe tres accesos: un elemento «About» /
> «Sobre mí» en el menú del header; el mismo enlace en el footer, porque el menú se oculta a 820 px o menos y no hay
> menú móvil; y un bloque `#about` en la home, entre el método y el newsletter, con un botón a la página y otro al
> PDF. Validado antes de fusionar sobre el build local: `astro check` 0/0/0; feeds, sitemap y PDF idénticos byte a
> byte; header medido en 13 anchos. En esa medición el menú en español se partía en dos líneas entre 821 y unos
> 850 px, y por eso el header compacta su espaciado hasta 880 px. **Queda del lado del operador:** regenerar el PDF
> del CV, que sigue desactualizado (RAID S-24).
>
> **🟢 Sesión 2026-12-08 — los dos posts publicados, corregidos; el newsletter empieza por el primero.**
> (1) **A0 y E1 corregidos** ([#4](https://github.com/mizolutions/site/pull/4)) tras contrastarlos línea por línea
> con el código y los ADR del proyecto. A0 citaba métricas y SLOs que no eran los reales y una alerta de slippage
> que nunca existió, y daba a entender que había tracing distribuido. E1 tenía cuatro detalles mal (ver
> [BLOG_PLAN §9](BLOG_PLAN.md)). (2) **El newsletter arranca desde el primer post**
> ([#5](https://github.com/mizolutions/site/pull/5), RAID D-11): ningún post se había enviado por correo, así que
> **A0 sale el lunes 2026-12-14, E1 el 2026-12-21 y C1 pasa al 2026-12-28**. Buttondown ignora los ítems con fecha
> anterior a la conexión del feed, por lo que `/newsletter.xml` fecha ahora cada ítem el día de su envío
> (`newsletterDate`) y queda vacío hasta ese lunes. (3) **Historial de `main` reescrito** con un push forzado
> (RAID D-12): los clones anteriores quedan desfasados y hay que volver a clonar. (4) **Recuperado el trabajo del
> 2026-11-24** ([#6](https://github.com/mizolutions/site/pull/6), RAID D-13), que solo existía sin confirmar en una copia local: guard de enlaces a posts
> aún no publicados, keepalive del cron y calendario de la cola en lunes consecutivos (2027-01-04 → 2027-08-02,
> solo C1 armado). El keepalive se comprobó en una corrida manual (hook HTTP 201, paso en `success`) y la copia
> local del operador se reemplazó por un clon limpio.
>
> **🟢 Sesión 2026-12-07 — sitio corregido tras el cierre de Trinitrade + newsletter listo para su primera prueba.**
> Primera sesión desde julio. (1) **Caso de estudio corregido** ([#1](https://github.com/mizolutions/site/pull/1), RAID D-09):
> producción corrió sobre PostgreSQL plano, ninguna orden se ejecutó en vivo, y un §7 nuevo lista los 8 defectos
> latentes de la auditoría post-cierre. Con el OK del operador, el lead ya no dice «correct», el chip del hero dice
> «PostgreSQL» y la home ya no llama «live» a la plataforma. (2) **Cambio de idioma y `hreflang` de los posts
> arreglados** ([#3](https://github.com/mizolutions/site/pull/3)): apuntaban a un 404 porque el slug cambia entre
> idiomas. (3) **C1 encolado para el lunes 2026-12-14** ([#2](https://github.com/mizolutions/site/pull/2)) tras
> contrastarlo con la bitácora del proyecto: cuatro afirmaciones corregidas (ver [BLOG_PLAN §9](BLOG_PLAN.md)).
> (4) **Cron**: GitHub lo había desactivado el 2026-09-07 por 60 días sin actividad en el repo. Reactivado, movido a
> **lunes 00:09 UTC** y hook probado a mano (**HTTP 201**, build de Vercel completado). (5) **Buttondown**: el
> operador dio por configurado RSS-to-email; desde el repo no se puede comprobar. **La prueba real es el lunes
> 2026-12-14** (ver Top-3 #1). Los tres PR se integraron por avance rápido, para conservar la identidad
> `Mizolutions` en los commits.
>
> **🟢 Sesión 2026-07-02 — cron validado en la vida real + preparación Fase 1 newsletter.**
> (1) **El cron corrió SOLO el lunes 2026-06-29** (evento `schedule`) → **success**: Fase 0 probada de forma
> autónoma, no solo con disparo manual. (2) **⚠️ Hallazgo:** GitHub programó el job a las 13:00 UTC pero lo ejecutó
> a las **16:38 UTC (~3.6h de drift)** — típico de los cron de GHA. **Fix:** moví el rebuild a **lunes 05:09 UTC**
> (`9 5 * * 1`, off-peak, ~8h de colchón) para que termine mucho antes del envío del newsletter (13:00 UTC), robusto
> al drift. (3) **Decisiones Fase 1 FIJADAS** (con el operador): newsletter **lunes 13:00 UTC** (8am ET), **custom
> domain SÍ** (yo cableo DNS con valores de Buttondown), **borrador primero** → luego auto-send, Buttondown se
> configura **desde cero**. **PENDIENTE (arranca próxima sesión):** el operador configura RSS-to-email en Buttondown
> + inicia custom domain y me pasa los DNS → yo los aplico en Route53. Ver Top-3 #1. 1 commit (`5eaad0e`).
>
> **🟢 Sesión 2026-06-25 — Fase 0 ACTIVADA + email entrante (S-20) + OG image (S-04); Buttondown aprobado al cierre.**
> (A) El operador creó el Deploy Hook en Vercel + cargó el secret `VERCEL_DEPLOY_HOOK`; disparé `weekly-publish.yml`
> vía `workflow_dispatch` → **success**, hook **HTTP 201** (rebuild disparado). Rebuild semanal de los lunes
> (13:00 UTC) **operativo**. (B) **S-20 email — recepción FUNCIONAL ✅**: tras descartar Zoho (sin free), ruta
> **ImprovMX forwarding (gratis)**; cableé **MX + SPF** en Route53 (`Z0623…`, INSYNC, TXT de Google preservado);
> el operador añadió el alias `ping@`→Gmail y **validó la recepción**. **El CTA primario ya funciona.** (C) **OG
> image (S-04)**: tarjeta de marca 1200×630 (`sharp` desde SVG, `scripts/build-og.mjs`) cableada site-wide. (D) Al
> **cierre: Buttondown APROBADO** → **Fase 1 newsletter desbloqueada**; verifiqué que `/newsletter.xml` está
> live+válido (HTTP 200) y el form apunta bien. **Pendiente:** operador configura RSS-to-email (ver Top-3 #1) — el
> operador canceló las 2 preguntas (custom-domain / draft-vs-autosend), se deciden la próxima sesión. Pendiente
> OPCIONAL: "responder como ping@". Refrescados prompt + Control Tower.
>
> **🟢 Sesión 2026-06-24 (tarde) — 1er post publicado + automatización de publicación (Fase 0).**
>
> **🟢 Sesión 2026-06-24 (tarde) — 1er post publicado + automatización de publicación (Fase 0).**
> (1) **Publicado E1** *"I tried to find a trading edge and failed 7 times"* (EN+ES, `draft:false`) — primer post
> de la cola de [BLOG_PLAN §5](BLOG_PLAN.md) tras A0. Build pasó de 11→13 páginas; Vercel `success`.
> (2) **Diseñada y arrancada la automatización semanal** (modelo POSSE "RSS como espina dorsal"): un evento —
> "el post sale vivo" — dispara sitio + email + social vía RSS. **Fase 0 (fundación) SHIPPED:**
> **(a)** gate de publicación centralizado en `src/utils/posts.ts` (en prod un post vive solo si `draft:false`
> **y** `pubDate <= build`; dev muestra todo para preview) aplicado en índice + slug EN/ES;
> **(b)** **3 feeds RSS** — `/rss.xml` (EN), `/es/rss.xml` (ES) + `/newsletter.xml` **bilingüe** (empareja EN+ES
> por `pubDate` → 1 email semanal con teaser EN arriba/ES abajo, para Buttondown RSS-to-email);
> **(c)** **GitHub Action `weekly-publish.yml`** — cron lunes 13:00 UTC → Vercel Deploy Hook (+ `workflow_dispatch`),
> **no-opea** hasta que exista el secret `VERCEL_DEPLOY_HOOK`;
> **(d)** campo frontmatter `socialEN` (hook para la Fase 2 social) + RSS discovery links en `<head>`.
> E1 re-fechado a 2026-06-23 para seguir vivo bajo el gate. `astro check` 0/0/0, 2 commits (`06b6e2b`, `5eb4b24`),
> Vercel `success`. **Decisiones de scope** (presupuesto ~$15-30/mo, email biling\u00fce en uno, social EN-only con
> aprobación, copy pre-escrito) en [BLOG_PLAN §8](BLOG_PLAN.md). **⚙️ PENDIENTE OPERADOR (activa el cron):** crear
> Deploy Hook en Vercel → cargar URL como secret `VERCEL_DEPLOY_HOOK` en GitHub. **Fase 1 (email)** bloqueada por
> aprobación de Buttondown; **Fase 2 (social)** bloqueada por crear LinkedIn Page + X.
>
> **🟢 Sesión 2026-06-24 — programa de blog completado (33/33 candidatos drafteados, EN+ES).**
> Sesión 100% producción de contenido. Se completaron los **6 clusters** de [BLOG_PLAN.md](BLOG_PLAN.md):
> **A** SRE/Obs (6) · **B** FinOps (4) · **C** IaC war-stories (6) · **D** Data (6) · **E** Research (7) ·
> **F** Lead-discipline (4) = **33 posts**, cada uno **EN+ES** (66 `.md`) con **4–5 diagramas** Mermaid→SVG
> (Kroki, `theme=dark`, commiteados en `public/blog/<en-slug>/` → **33 carpetas de assets**), 1 callout
> "Key insight", sección **References** (externos rigurosos + internos mizolutions/Trinitrade + interlinks
> entre hermanos), `astro check` 0/0/0 y `npm run build` limpio en cada uno. **TODOS `draft:true`** (invisibles
> en prod, visibles en `npm run dev`). `docs/control/BLOG_PLAN.md`: las 33 filas marcadas "draft+visuals ✅ …
> en review" (**0 filas en estado `idea`**). Framing honesto en todos (sin claims P&L/retorno, sin secretos,
> candor sobre fallos; F4 = capstone "build & conclude honestly"). ~16 commits esta sesión
> (`bb44399`…→`a18e590`), todos pusheados a `main`, Vercel `success` (drafts excluidos → cero cambio en la web
> pública). **Pendiente:** review del operador de los 33 drafts + empezar a **publicar 1/semana** (flip
> `draft:false` según orden de [BLOG_PLAN §5](BLOG_PLAN.md)).
> Hitos de hoy: **(1)** caso de estudio **`/trinitrade` (EN+ES)** enriquecido — TOC, **8 diagramas de
> arquitectura** (SVG dark vía Kroki), links al repo público por sección, home alineada al marco honesto;
> **(2)** nueva **página de CV `/misael` (EN+ES)** con Trinitrade como proyecto destacado, sección
> **Speaking** (3 conferencias 2024) y **botón Download PDF**; **(3)** **SEO**: JSON-LD
> (Person/Organization/WebSite/TechArticle) + **Google Search Console verificado** (registro TXT en
> Route53) + sitemap enviado (GSC procesando); **(4)** **newsletter (S-03)**: form arreglado
> (endpoint `buttondown.email`→`.com` + CSP), cuenta Buttondown creada pero **en revisión** por Buttondown.
> **0 incidencias bloqueantes.** Pendientes activos: S-20 email, S-04 OG image, S-05 analytics,
> S-03 (espera aprobación Buttondown), GSC (procesando, retomar mañana).
>
> **🟢 Sesión 2026-06-23 — Trinitrade portfolio + CV `/misael` + SEO/JSON-LD + Search Console.**
> Sesión 100% sitio (el proyecto trading-system quedó concluido y publicado como portfolio). **(1) `/trinitrade`
> enriquecido:** índice navegable, 8 diagramas Mermaid renderizados a **SVG estáticos** (Kroki, JSON API
> `theme=dark`, commiteados en `public/trinitrade/diagrams/` → el sitio no depende de nada externo en runtime),
> "On GitHub" deep-links por sección al repo público `mizolutions/trinitrade`, y la home alineada al marco
> honesto (fuera `< 30 bps`/`institutional-grade`, dentro `7/7 NO-GO`). **(2) Página de CV `/misael` + `/es/misael`:**
> diseño a juego (dark/esmeralda), header con contacto (email + LinkedIn + sitio; **teléfono omitido por
> privacidad**), **proyecto destacado Trinitrade**, summary, competencias, timeline de 6 roles, **Speaking**
> (EXPROY 2024, EXPOTEL 2024, UPTEX 2024), educación, idiomas, **botón Download PDF** (`public/MisaelTenorio_DevOps_SRE.pdf`).
> Arreglado el 404 de `/es/misael` (faltaba la página ES). **(3) SEO:** soporte `jsonLd` en `Base`/`BaseHead`;
> `Person` en /misael, `ProfessionalService`+`WebSite` en la home, `TechArticle` en /trinitrade. **(4) Google
> Search Console:** dominio **verificado** vía TXT `google-site-verification=...` añadido a la zona Route53
> `Z062327723TCUEVA9TY8M` (cuenta PROD, vía `dc-aws` change-batch base64); sitemap `sitemap-index.xml` enviado
> (GSC procesando — el 503 al hacer fetch era un bloqueo de la red local, no del sitio; deploy
> Vercel `f48a7c4` = success). **(5) Newsletter S-03:** endpoint Buttondown legacy `.email` (302-redirect que
> tira el POST) → `.com` + CSP `form-action` actualizada; cuenta `mizolutions` creada pero **en revisión** por
> Buttondown (el form devuelve su página de error de cuenta-no-aprobada, no un fallo del sitio). Expectativa SEO
> honesta fijada: rankeable marca/long-tail (misael tenorio, mizolutions, trinitrade), NO términos head genéricos.
> ~13 commits (`255eac5`→`bddfd46`). **(6) Blog:** arrancado el programa de contenido — [BLOG_PLAN.md](BLOG_PLAN.md)
> con **33 candidatos** deep-dive bilingües minados de Trinitrade (6 clusters, cadencia semanal, mecánica
> `draft:true`) + **E1 drafteado** ("no trading edge in 7 strategies", EN+ES, pendiente review del operador).
>
> **🟢 Sesión 2026-06-16 (cierre) — repo público + 1er post + identidades.** Tras
> el bootstrap (abajo): (1) repo flipeado a **público** (build-in-public) +
> backlog completo poblado (S-01..S-23) en RAID + ROADMAP. (2) **S-07** higiene del
> repo: description + 13 topics + homepage→`mizolutions.com` (era el preview de
> Vercel). (3) **S-01** publicado el 1er post del blog _logs→observabilidad_ (EN+ES,
> 7 páginas). (4) **S-02** footer honesto: verificado que `github.com/mizolutions`
> **sí existe** (org del repo) → footer = GitHub+email; X/LinkedIn **no existen aún**,
> comentados en `consts.ts` (cero links muertos). (5) Email: dirección elegida
> **`ping@mizolutions.com`** (sitio ya apunta ahí, EN/ES); proveedor = **Zoho Mail
> Free** (S-20 en curso, **bloquea el CTA primario** — falta signup del operador +
> cablear MX/SPF/DKIM en Route53). Tareas de identidad creadas: S-20 email, S-21
> LinkedIn, S-22 X, S-23 perfil del GitHub org. 5 commits: `4ab1a30`→`f1cec08`.
>
> **🟢 Sesión 2026-06-16 (bootstrap) — landing live + torre de control.** (1)
> Scaffolding Astro 5 estático (dark, bilingüe, tokens CSS a mano, cero JS),
> secciones Hero/Servicios/Caso-Trinitrade/Método/Newsletter, blog con 1 post en
> borrador, headers de seguridad + sitemap. (2) Copy reposicionado de "AWS" a
> "Cloud" (branding cloud-general). (3) Repo `mizolutions/site` creado (privado)
> + push con el PAT existente. (4) Deploy en Vercel OK (Ready). (5) DNS: `A
> mizolutions.com → 216.198.79.1` aplicado en la zona Route53 `Z062327723TCUEVA9TY8M`
> (cuenta PROD trading, zona separada de `miz0.com`, sin delegar NS a Vercel) →
> dominio Valid + SSL auto. (6) Esta torre de control.

---

## 1. Semáforo por dominio

Estado: 🟢 OK · 🟡 atención · 🔴 acción inmediata · ⚪ sin datos

| # | Dominio | Estado | KPI primario | Valor actual | Owner |
|---|---|---|---|---|---|
| 1 | **Site / Deploy** | 🟢 | build verde · deploy Ready | Vercel **Ready** (último deploy 2026-12-07, tras #1, #2 y #3), Astro 5 estático, `npm run build` verde (13 páginas + 3 feeds RSS + sitemap), `astro check` 0/0/0 | tú |
| 2 | **Content / Blog** | 🟡 | posts live · cola · automatización | **2 posts LIVE** (A0 + E1, **corregidos el 2026-12-08**) + **C1 encolado para 2026-12-28** + 31 drafts. **Newsletter: A0 el 2026-12-14, E1 el 2026-12-21, C1 el 2026-12-28** (D-11). 🟡 porque el resto de la cola necesita una **revisión previa a publicación**, empezando por A1 y B1: ver [BLOG_PLAN §9](BLOG_PLAN.md) y S-25. Automatización Fase 0: gate por fecha+draft, **3 feeds RSS** (`/rss.xml`, `/es/rss.xml`, `/newsletter.xml` bilingüe), cron **lunes 00:09 UTC** → Vercel Deploy Hook (**reactivado 2026-12-07**, hook probado HTTP 201; GitHub lo desactiva tras 60 días sin actividad en el repo, y desde el 2026-12-08 un paso keepalive lo re-habilita en cada corrida). Los enlaces a posts aún no publicados se muestran como texto hasta que el destino sale. Mecánica de publicar: `draft:false` + `pubDate` de lunes futuro. Ver [BLOG_PLAN §8](BLOG_PLAN.md). **email recibe ✅** (S-20, ImprovMX → Gmail). 404 solo EN (S-06) | tú |
| 3 | **Infra / DNS / SSL** | 🟢 | dominio Valid · SSL · email · zona aislada | `mizolutions.com` **Valid**, `A→216.198.79.1` (Route53 `Z062327723TCUEVA9TY8M`), SSL auto. TXT `google-site-verification` (Search Console). **NUEVO 2026-06-25:** **email entrante ✅** — MX ImprovMX (`mx1`/`mx2`) + SPF, `ping@`→Gmail (S-20). `www` pendiente (S-09); Hobby→Pro a decidir (S-08) | tú |
| 4 | **SEO / Analytics / Growth** | 🟡 | sitemap · meta · structured data · analytics | SEO base OK (canonical+hreflang+OG+sitemap+robots). **NUEVO 2026-06-23:** **JSON-LD** (Person/Organization/WebSite/TechArticle) + **Google Search Console verificado** + sitemap enviado (**procesando**, retomar mañana). **Pendiente:** **OG image ✅** (S-04, tarjeta de marca 1200×630), Analytics OFF (S-05), **newsletter (S-03): RSS-to-email configurado por el operador (2026-12-07); primera prueba el lunes 2026-12-14 (ver Top-3 #1)**. `hreflang` de los posts corregido 2026-12-07 (#3) | tú |
| 5 | **Security / Deps** | 🟢 | headers · npm audit | CSP+HSTS+headers vía `vercel.json`. `npm audit`: 3 highs **aceptados** (no aplican a build estático). **Repo público** → account-id/zone-id en docs (R-07, decisión S-11) | tú |
| 6 | **Governance / Repo** | 🟢 | description · topics · backlog | ✅ description + 13 topics + homepage→`mizolutions.com` (S-07 hecho). LICENSE a decidir (S-13). Backlog 23 tareas trackeadas (3 hechas) | tú |

> **Regla del semáforo:** 🔴 = el sitio está caído o roto para visitantes; 🟡 =
> deuda conocida con plan; 🟢 = ningún pendiente bloqueante; ⚪ = sin medir.

---

## 2. Top-3 que exige tu atención

> Ordenado por impacto × oportunidad. Backlog completo (S-01..S-23) en
> [RAID §I](RAID.md) + [ROADMAP](ROADMAP.md).

1. **▶️ Lunes 2026-12-14 — primera prueba de extremo a extremo del newsletter (A0).** Qué debe pasar: **(a)** el cron
   (00:09 UTC, con el retraso habitual de horas) reconstruye el sitio y A0 aparece como único ítem de
   `/newsletter.xml` (el blog no cambia: A0 está publicado desde junio); **(b)** a las **13:00 UTC** Buttondown lee
   el feed y crea un **borrador** bilingüe (EN arriba, ES abajo); **(c)** el operador lo revisa y lo envía. **Si a
   las 12:00 UTC el feed sigue vacío:** Actions → *Weekly publish (rebuild site)* → *Run workflow*. **Si Buttondown
   no crea el borrador:** revisar en su panel que el feed (`https://mizolutions.com/newsletter.xml`) esté activo, la
   cadencia (Weekly · Monday 13:00 UTC), el modo «Create a draft» y que la plantilla use `item.content`.
   **Después:** E1 sale solo el 2026-12-21 y C1 el 2026-12-28; pasar a auto-send cuando el primer envío salga bien.
   El siguiente de la cola (A1, 2027-01-04) necesita antes su revisión ([BLOG_PLAN §9](BLOG_PLAN.md)). **Sigue
   pendiente:** dominio de envío propio (se da de alta en Buttondown → Settings → Sending domain; con un subdominio
   bastan dos registros `NS` en Route53) y DMARC. Dominio: Growth.
2. **Fase 2 social (LinkedIn Page + X) + Search Console** — social bloqueada: **crear las cuentas** `@mizolutions`
   + elegir scheduler (Publer/Buffer); GSC: solicitar indexación de `/`, `/misael`, `/trinitrade`. Dominio: Growth/SEO.
3. **Deuda menor:** Analytics OFF (S-05), 404 solo EN (S-06), `www`→apex (S-09), Vercel Hobby→Pro a decidir (S-08).
   Dominio: Infra/SEO.

> ✅ **Hecho 2026-06-25:** **(1)** **cron de publicación ACTIVO y probado** — Deploy Hook + secret
> `VERCEL_DEPLOY_HOOK`, `workflow_dispatch` **success**, hook **HTTP 201**; rebuild semanal (lunes 13:00 UTC)
> operativo, Fase 0 100%. **(2)** **S-20 email — recepción FUNCIONAL ✅**: `ping@mizolutions.com` recibe vía
> **ImprovMX** (MX+SPF en Route53, INSYNC, TXT de Google preservado) → reenvía a Gmail, **validado por el operador**.
> **El CTA primario ya funciona.** **(3)** **OG image (S-04)** — tarjeta de marca 1200×630 branded (dark + esmeralda,
> "DevOps & SRE") generada con `sharp` desde SVG (`scripts/build-og.mjs`), cableada **site-wide** (`og:image` +
> `twitter:image` + `summary_large_image`) → todos los links compartidos ya muestran tarjeta.
>
> ⏳ **Pendiente OPCIONAL (sin prisa) — "responder como ping@":** ImprovMX gratis es **solo recibir**. Para
> **responder mostrando** `ping@mizolutions.com` se configura aparte (SMTP de ImprovMX de pago, o "Send mail as"
> en Gmail). **No es necesario para el CTA**; se hace cuando el operador quiera.

---

## 3. Estado técnico de referencia

| Hecho | Valor |
|---|---|
| Repo | `mizolutions/site` (**público**, build-in-public), `main` al día con #1–#7 (2026-12-09) |
| Local | `/home/dc-user/workspace/mizolutions-site` (sibling del trading-system, **fuera** del workspace VS Code) — clon limpio del 2026-12-08; cualquier otro clon anterior a esa fecha está desfasado: volver a clonar (D-12) |
| Stack | Astro 5 estático, TypeScript, CSS tokens a mano, i18n EN/ES |
| Hosting | Vercel (plan **Hobby** — ⚠️ uso comercial pide **Pro** por ToS) |
| Dominio | `mizolutions.com` → `A 216.198.79.1` (Vercel), zona Route53 `Z062327723TCUEVA9TY8M` en cuenta PROD trading `520999258244` |
| Dominio técnico | `miz0.com` = backend/dashboards (Route53/CDK del trading-system) — **NO se toca desde aquí** |
| Páginas | home, blog (**2 posts live: A0 + E1**, **C1 encolado para 2026-12-28**, 31 drafts EN+ES), **`/misael` (CV, enlazada desde el menú, el footer y la home)**, **`/trinitrade` (caso de estudio)** — todas EN+ES (13 páginas en build prod, 15 cuando salga C1; los drafts/futuros NO entran) |
| Feeds / automatización | `/rss.xml` (EN), `/es/rss.xml` (ES), `/newsletter.xml` (bilingüe, para Buttondown). Gate por `draft`+`pubDate` en `src/utils/posts.ts`. `/newsletter.xml` fecha cada ítem el día de su envío (`newsletterDate` para posts que ya estaban publicados). Cron **lunes 00:09 UTC** en `.github/workflows/weekly-publish.yml` (**ACTIVO** ✅ — reactivado 2026-12-07, secret `VERCEL_DEPLOY_HOOK` probado HTTP 201; GitHub lo desactiva tras 60 días sin actividad; un paso keepalive lo re-habilita en cada corrida, y a mano es `gh workflow enable weekly-publish.yml`). Guard de enlaces a posts no publicados en `src/utils/rehype-unpublished-links.mjs`. Diseño en [BLOG_PLAN §8](BLOG_PLAN.md) |
| SEO | robots + sitemap + canonical + hreflang + OG + **JSON-LD** (Person/Org/WebSite/TechArticle); Google Search Console verificado (TXT) |
| Build | `npm run build` (+ sitemap), `npm run dev` (preview), `npx astro check` (tipos) |
| Deploy | push a `main` → deploy de producción automático en Vercel |

---

## 4. Bitácora de sesiones (resumen)

| Fecha | Resumen | `main` |
|---|---|---|
| 2026-12-09 | **La página de CV `/misael` recibe accesos visibles** (#7, D-14): elemento en el menú, enlace en el footer y bloque `#about` en la home. Estaba publicada desde junio sin ningún enlace visible. Pendiente del operador: regenerar el PDF del CV (S-24) | #7 |
| 2026-12-08 | **A0 y E1 corregidos** contra el código y los ADR del proyecto (#4) + **newsletter desde el primer post**: A0 el 12-14, E1 el 12-21, C1 el 12-28 (#5, D-11) + historial reescrito (D-12) + guard de enlaces, keepalive y calendario de la cola recuperados (#6, D-13) | #4–#6 |
| 2026-12-07 | **Caso de estudio corregido** tras la auditoría post-cierre (#1) + **cambio de idioma y `hreflang` de los posts** (#3) + **C1 encolado para 2026-12-14** con revisión previa (#2, [BLOG_PLAN §9](BLOG_PLAN.md)) + **cron reactivado y movido a lunes 00:09 UTC** | #1–#3 |
| 2026-06-23 | **Portfolio Trinitrade** (`/trinitrade` TOC + 8 diagramas SVG + repo links) + **CV `/misael` EN+ES** (Speaking + Download PDF) + **SEO JSON-LD** + **Search Console verificado** + newsletter endpoint fix (S-03 en revisión) + **plan de blog (BLOG_PLAN, 33 candidatos)** + **draft E1** | `bddfd46` |
| 2026-06-16 | Bootstrap: landing Astro 5 live + DNS Route53→Vercel + torre de control | `931bd55` |
| 2026-06-16 | Repo → público; backlog completo (S-01..S-19) poblado en RAID + ROADMAP | `fe6925e` |
| 2026-06-16 | S-07 higiene repo (description/topics/homepage) + S-01 1er post publicado (EN+ES) | `c8e28c6`+ |
| 2026-06-16 | S-02 footer honesto (GitHub+email; X/LinkedIn no existen aún) + tareas de identidad S-20..S-23 | `b7c9986`+ |
| 2026-06-16 | Email del sitio → `ping@mizolutions.com` (Zoho Free planeado, S-20 en curso) · **cierre de sesión** | `f1cec08` |

> Detalle por sesión en [../worklog/](../worklog/). Decisiones en [../adr/index.md](../adr/index.md).
