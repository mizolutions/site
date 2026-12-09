# 📋 RAID Log — mizolutions.com

> **R**isks · **A**ssumptions · **I**ssues · **D**ecisions
> Tabla viva. Actualizar en cada cierre de sesión si hubo cambios.
> Si un ítem lleva > 30 días sin movimiento, re-evaluar o cerrar.
> **Última actualización:** 2026-12-09 (D-14: la página de CV `/misael` recibe accesos visibles en el menú, el footer y la home; S-24 ampliado con lo que falta corregir en el PDF del CV. El 2026-12-08: D-11, el newsletter arranca desde el primer post, con A0 y E1 corregidos; D-12, historial de `main` reescrito; D-13, recuperado el trabajo sin publicar del 2026-11-24; S-03 y S-25 actualizados. El 2026-12-07: D-09, caso de estudio corregido, y D-10, cola del blog reanudada y cron movido a lunes 00:09 UTC). El resto de la tabla no se revisó en esta actualización.
> **Actualización previa:** 2026-06-16 (identidades: footer honesto S-02 ✅ + tareas S-20..S-23 para email/LinkedIn/X/GitHub-profile; backlog S-01..S-23)

---

## R — Risks (cosas que PODRÍAN pasar)

| ID | Riesgo | Dominio | Prob | Impacto | Mitigación actual | Estado |
|---|---|---|---|---|---|---|
| R-01 | El sitio menciona Trinitrade y alguien lo lee como oferta de inversión / claim de retorno | Marca/Legal | Baja | Alto | Posicionamiento de consultoría, Trinitrade = **caso de estudio** sin P&L (ADR-002); copy auditado | activo |
| R-02 | Vercel plan Hobby es no-comercial; un sitio de consultoría es uso comercial → posible aviso/bloqueo por ToS | Infra/Legal | Media | Bajo | Pasar a **Vercel Pro** ($20/mo) cuando convenga; alternativa Cloudflare Pages (gratis, permite comercial) | aceptado |
| R-03 | Capturas reales de Grafana/CloudWatch filtran datos sensibles (equity, ARNs, hostnames, PII) | Seguridad/Marca | Media | Alto | Hoy se usan **mocks SVG/CSS** redactados; checklist de sanitización en README antes de subir capturas reales | mitigado |
| R-04 | La zona Route53 de `mizolutions.com` vive en la cuenta PROD del trading → un error de DNS podría tocar registros vecinos | Infra | Baja | Medio | Zona **separada** (`Z062327723TCUEVA9TY8M`) de `miz0.com`; cambios manuales y revisados; NO en el CDK del trading (ADR-004) | mitigado |
| R-05 | `npm audit` reporta CVEs (incl. high) en astro/esbuild/vite | Seguridad/Deps | Cierta | Bajo | No aplican al build estático (sin SSR/server-islands/dev-server expuesto); documentado en README §audit; revisitar al subir a un Astro estable que los marque fixed | aceptado |
| R-06 | Operador único = SPOF; el sitio puede quedar desactualizado entre rachas de trabajo | Producto | Media | Bajo | Esta torre de control + NEXT_SESSION_PROMPT bajan el costo de retomar | aceptado |
| R-07 | **Repo público** → los docs de control exponen el account-id AWS `520999258244`, la zona `Z062327723TCUEVA9TY8M` y change-ids. También la saga de decisiones internas (estrategias NO-GO, etc.) | Seguridad/Marca | Cierta | Bajo | Account-ids y zone-ids **no son secretos** (aparecen en ARNs); ya están en el historial git (redactar no los borra del pasado). Decisión consciente en **S-11** (aceptar vs redactar a futuro). NUNCA subir secretos reales (`.env` gitignored) | activo (decisión S-11) |

---

## A — Assumptions (cosas que ASUMIMOS verdaderas)

| ID | Supuesto | Validación | Estado |
|---|---|---|---|
| A-01 | El ICP (CTOs/Tech-Leads/Founders) es bilingüe; EN como default + ES cubre LATAM | Revisar analytics por locale tras 30 días | pendiente |
| A-02 | El blog técnico ("build in public") genera más confianza/leads que un sitio estático puro | Medir suscripciones + tráfico a `/blog` | pendiente |
| A-03 | Vercel estático en edge es suficiente; no hace falta SSR ni backend para la landing | Vigente mientras no haya app/auth (eso iría en `app.mizolutions.com`, proyecto aparte) | vigente |
| A-04 | Mantener la zona DNS en Route53 (sin delegar a Vercel) es la opción correcta de aislamiento | Funciona hoy (dominio Valid + SSL); revisar si Vercel pide nameservers para alguna feature | validado a 06/2026 |

---

## I — Issues (cosas abiertas ahora)

> Hoy el tracking es markdown-only (no hay GitHub Project para el sitio todavía;
> ver D-03). Cuando crezca, sincronizar con `gh issue list` del repo `site`.

> **Backlog del sitio (S-NN).** Estado: ⬜ no empezada · 🔄 en curso · ✅ hecha.
> Prioridad: P2 (pronto) · P3 (cuando toque) · P4 (nice-to-have) · L (later/estratégico).

| ID | Título corto | Dominio | Prio | Estado | Notas |
|---|---|---|---|---|---|
| S-01 | Publicar 1er post del blog (flip `draft:false`) | Content | P2 | ✅ | **Hecho 2026-06-16:** _logs→observabilidad_ publicado EN (`/blog/logs-to-observability`) + ES (`/es/blog/de-logs-a-observabilidad`); build 7 páginas, check 0/0/0 |
| S-02 | Footer honesto: solo enlaces reales (sin links muertos) | Content | P2 | ✅ | **Hecho 2026-06-16:** verificado que `github.com/mizolutions` **sí existe** (org del repo) → footer = GitHub + email; X/LinkedIn comentados en `consts.ts` hasta crearse (S-21/S-22) |
| S-03 | Conectar newsletter Buttondown + probar form | Growth | P3 | 🔄 | Form conectado (usuario `mizolutions`, newsletter «The Reliability Log»). RSS-to-email sobre `/newsletter.xml`: el operador lo dio por configurado el 2026-12-07; desde el repo no se puede comprobar. **Primera prueba de extremo a extremo: lunes 2026-12-14 con A0** (D-11). Falta: dominio de envío propio (SPF/DKIM) y DMARC |
| S-04 | OG image 1200×630 + `twitter:card=summary_large_image` | SEO | P3 | ⬜ | Hoy sin `og:image`/`twitter:image`; añadir asset en `public/` + meta en `BaseHead.astro` |
| S-05 | Vercel Web Analytics (sin cookies) | Analytics | P3 | ⬜ | No cableado; sin cookies → sin banner. Mide tráfico por locale (valida A-01) |
| S-06 | Página 404 en ES | Content/i18n | P3 | ⬜ | Solo existe `/404` (EN); un visitante ES ve el 404 en inglés |
| S-07 | Higiene del repo público: description + topics + homepage + README | Gov | P3 | ✅ | **Hecho 2026-06-16:** description + 13 topics + homepage→`mizolutions.com` (era el preview de Vercel); README license corregido |
| S-08 | Decidir Vercel Hobby → **Pro** (uso comercial, ToS) | Infra | P2 | ⬜ | Hobby es no-comercial (R-02). Alternativa: Cloudflare Pages (gratis, comercial OK) |
| S-09 | `www.mizolutions.com` → redirect al apex | Infra/DNS | P3 | ⬜ | Hoy solo el apex está configurado; añadir dominio en Vercel + `CNAME www` en Route53 |
| S-10 | Decidir `blog.mizolutions.com` (redirect vs proyecto propio) | Infra/Content | P3 | ⬜ | Hoy el blog vive en `/blog`; subdominio opcional (ADR futuro) |
| S-11 | **Decisión:** aceptar vs redactar account-id/zone-id en docs públicos | Seguridad/Gov | P2 | ⬜ | Ver R-07. Account-ids no son secretos; decidir conscientemente. Redactar-a-futuro no borra el historial git |
| S-12 | CTA "Book a reliability review" → Cal.com (o mantener `mailto:`) | Growth | P3 | ⬜ | Hoy el CTA primario abre `mailto:`; un enlace de agenda reduce fricción |
| S-13 | Decidir LICENSE del repo público (all-rights-reserved vs explícito) | Gov | P3 | ⬜ | Sin LICENSE = "todos los derechos reservados" (válido para un sitio de marca). Decidir y documentar |
| S-14 | `apple-touch-icon` / PNG favicon fallback | SEO | P4 | ⬜ | Hoy solo `favicon.svg`; iOS/legacy no lo usan |
| S-15 | Cadencia de blog (2º/3er post) | Content | L | ⬜ | Motor del build-in-public; ideas: post-mortems, arquitectura, observabilidad |
| S-16 | CI mínimo (astro check + build en PR) | Gov/Infra | P4 | ⬜ | Vercel ya hace preview builds; un workflow GH da gate explícito en PRs |
| S-17 | `app.mizolutions.com` (SaaS de señales) = proyecto **separado** | Producto | L | ⬜ | Si nace el SaaS, va aparte (Next.js); NO acoplar a la landing (ADR-001) |
| S-18 | Página de servicios / contacto (form o Cal.com) | Growth | L | ⬜ | Hoy la conversión es solo el CTA `mailto:`; una página de servicios ayudaría al SEO/venta |
| S-19 | Montar GitHub Project si el backlog supera ~10 vivos | Gov | L | ⬜ | Hoy markdown basta (D-03); revisitar al crecer |
| S-20 | **Email `ping@mizolutions.com` funcional** (Zoho Mail Free vía Route53) | Infra/Growth | **P2** | 🔄 | **Bloquea el CTA primario** (`mailto:` rebota hoy: 0 MX). ✅ Sitio ya apunta a `ping@`. **Falta:** operador hace signup Zoho + me pasa la TXT de verificación + DKIM → aplico MX/SPF/DKIM en Route53. Ver D-08 |
| S-21 | Crear LinkedIn company page `mizolutions` (humano) | Growth | P3 | ⬜ | Signup humano en LinkedIn; reservar handle `mizolutions`. Al existir, descomentar en `consts.ts` |
| S-22 | Crear X `@mizolutions` (humano) | Growth | P3 | ⬜ | Signup humano en X (teléfono/captcha); reservar `@mizolutions`. Al existir, descomentar en `consts.ts` |
| S-23 | Pulir perfil del GitHub org `mizolutions` | Gov | P4 | ⬜ | El org existe (1 repo) pero sin nombre/avatar/descripción/URL. Añadir nombre "Mizolutions", desc, link a `mizolutions.com`, avatar |
| S-24 | Pendientes derivados de la corrección del caso de estudio (D-09) | Content | P2 | ⬜ | **(1)** Borrador del post `timescaledb-hypertables-market-data` (EN) y `timescaledb-hypertables-datos-mercado` (ES), `draft: true`, fecha 2026-12-08: presenta TimescaleDB como la arquitectura real de Trinitrade; corregir antes de publicarlo. **(2)** CV en PDF (`public/MisaelTenorio_DevOps_SRE.pdf`): la línea de Trinitrade dice `RDS/TimescaleDB`; hay que regenerarlo. Revisado el 2026-12-09 contra `/misael`; al regenerarlo hay tres cosas más que corregir: la misma viñeta de Trinitrade aún dice «correct», que el caso de estudio ya no dice (punto 3); el puesto de Globant aparece como viñetas del puesto de Clip y no como un puesto propio; y las competencias no incluyen CDK ni Grafana, que la página sí lista. El PDF se generó desde Google Docs y el original lo tiene el operador. **(3)** ✅ Resuelto 2026-12-07 con el OK del operador: el chip del hero dice «PostgreSQL», el lead del caso de estudio ya no dice «correct» / «correcta», y la home ya no llama «live» / «en vivo» a la plataforma (meta descripción, hero y teaser) |
| S-25 | Revisión previa a publicación de la cola del blog | Content | P2 | 🔄 | Lista y hallazgos en [BLOG_PLAN §9](BLOG_PLAN.md). A0, E1 y C1 hechos. Siguientes: A1 (2027-01-04; enlaza a A2, sin publicar) y B1 (2027-01-11; no menciona el defecto del apagado nocturno y enlaza a C2). También: el pie «a real, live system» en 30 borradores y D1, que presenta TimescaleDB como el almacén de producción. Los enlaces a posts aún sin publicar los cubre el guard (D-13) |

---

## D — Decisions (decisiones tomadas, con fecha)

| ID | Fecha | Decisión | ADR |
|---|---|---|---|
| D-01 | 2026-06-15 | Posicionamiento = **consultoría SRE/Cloud**; Trinitrade = caso de estudio sin P&L | [ADR-002](../adr/002-consultancy-positioning-trinitrade-case-study.md) |
| D-02 | 2026-06-15 | Stack = **Astro estático** (no Next.js) en Vercel; bilingüe EN/ES | [ADR-001](../adr/001-static-astro-over-nextjs.md) · [ADR-005](../adr/005-bilingual-i18n-en-es.md) |
| D-03 | 2026-06-15 | Tracking = **markdown control-tower** (sin GitHub Project por ahora; revisitar si el backlog crece) | — |
| D-04 | 2026-06-16 | Branding **cloud-general** (no AWS-específico) en todo el copy | [ADR-003](../adr/003-cloud-general-branding.md) |
| D-05 | 2026-06-16 | DNS: mantener la zona en **Route53** (cuenta PROD trading) y apuntar a Vercel con un `A`; **no** delegar NS ni meterlo en el CDK del trading | [ADR-004](../adr/004-dns-route53-zone-vercel-a-record.md) |
| D-08 | 2026-06-16 | Realidad de identidades: **GitHub org existe** (link real); **email/LinkedIn/X NO** → footer muestra solo lo real; email se cablea por DNS (agente) + signup (operador); LinkedIn/X son signup humano. Handle consistente: `mizolutions` | — |
| D-06 | 2026-06-16 | Repo `mizolutions/site` **público** (build-in-public), separado del trading-system. *(Creado privado; flipeado a público a petición del operador el 2026-06-16.)* | — |
| D-07 | 2026-06-16 | Tracking del backlog completo (S-01..S-19) en RAID + ROADMAP; pendiente la decisión consciente de redacción de account-ids (S-11) | — |
| D-09 | 2026-12-03 | Caso de estudio de Trinitrade **corregido tras una auditoría post-cierre** del repo de trading: producción corrió sobre PostgreSQL plano en RDS (no TimescaleDB), ninguna orden llegó a ejecutarse en vivo, y un §7 nuevo lista los 8 defectos latentes encontrados, sin corregir. Misma corrección de base de datos en el diagrama de topología, el teaser de la home, el chip del hero y `/misael`. El lead ya no dice «correct» y la home ya no describe la plataforma como «live» (ajustes del 2026-12-07). Sigue el marco honesto y sin P&L | [ADR-002](../adr/002-consultancy-positioning-trinitrade-case-study.md) |
| D-10 | 2026-12-07 | **Cola del blog reanudada** tras cinco meses: C1 encolado para el lunes 2026-12-14 como primera prueba de extremo a extremo del newsletter. Cada borrador pasa una **revisión previa a publicación** ([BLOG_PLAN §9](BLOG_PLAN.md)) antes de tomar su turno, porque se escribieron cuando el sistema seguía desplegado. Rebuild semanal reactivado y movido a **lunes 00:09 UTC**: con 05:09 UTC llegó a correr a las 11:31 UTC, a hora y media del envío de las 13:00 | — |
| D-11 | 2026-12-08 | **El newsletter arranca desde el primer post.** Ningún post se había enviado por correo, así que salen en orden, uno por lunes: A0 el 2026-12-14 y E1 el 2026-12-21 (los dos siguen publicados con su fecha de junio), y C1 pasa del 2026-12-14 al **2026-12-28** (sustituye esa fecha de D-10). Antes se corrigieron A0 y E1 contra el código y los ADR del proyecto ([#4](https://github.com/mizolutions/site/pull/4)). Buttondown ignora los ítems con fecha anterior a la conexión del feed y distingue los ítems por su `guid`; por eso `/newsletter.xml` fecha cada ítem el día de su envío (campo `newsletterDate` para los posts que ya estaban publicados) y da a esos un `guid` propio ([#5](https://github.com/mizolutions/site/pull/5)) | — |
| D-12 | 2026-12-08 | **Historial de `main` reescrito** con un push forzado, con el OK del operador, para retirar archivos y texto que no pertenecían al repositorio. Consecuencias: los hashes de los commits del 2026-06-23 en adelante cambiaron (los que citan estos documentos ya están actualizados), y **cualquier clon anterior al 2026-12-08 está desfasado: hay que volver a clonarlo**. Un `pull`, `merge` o `push` desde un clon viejo reintroduciría lo retirado. La copia local del operador se reemplazó por un clon limpio el mismo día | — |
| D-13 | 2026-12-08 | **Recuperado el trabajo preparado el 2026-11-24**, que nunca se publicó y solo existía como cambios sin confirmar en una copia local ([#6](https://github.com/mizolutions/site/pull/6)): un guard que muestra como texto los enlaces a posts aún no publicados, un paso keepalive para que GitHub no desactive el rebuild semanal, y el calendario de la cola en lunes consecutivos según [BLOG_PLAN §5](BLOG_PLAN.md). El calendario se desplazó cuatro semanas para seguir a D-11: 2027-01-04 → 2027-08-02, con solo C1 armado. Fusionado el mismo día. El keepalive se comprobó en una corrida manual: el hook respondió HTTP 201 y el paso terminó en `success` | — |
| D-14 | 2026-12-09 | **La página de CV `/misael` recibe accesos visibles** ([#7](https://github.com/mizolutions/site/pull/7)). Estaba publicada desde el 2026-06-23 en los dos idiomas, con su botón para descargar el PDF, pero ninguna parte visible del sitio enlazaba hacia ella: solo el JSON-LD y el bloque de referencias de uno de los dos posts publicados. El operador eligió tres accesos: un elemento «About» / «Sobre mí» en el menú del header; el mismo enlace en el footer, porque el menú se oculta a 820 px o menos y no hay menú móvil; y un bloque `#about` en la home, entre el método y el newsletter, con un botón a la página y otro al PDF. Entre 821 y 880 px el header compacta su espaciado para que los cinco elementos del menú en español quepan en una línea. El PDF no cambia; su corrección sigue en S-24 | — |
