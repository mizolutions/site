# 🚀 Prompt de arranque — próxima sesión (`mizolutions.com`)

> **Qué es esto.** Prompt autocontenido para iniciar la siguiente sesión sobre el
> **sitio landing** (NO el trading-system). Pega el bloque al abrir, o pide "lee
> `docs/control/NEXT_SESSION_PROMPT.md`". **Mantenimiento:** refrescar al cierre de
> cada sesión. Fuente de verdad: [CONTROL_TOWER.md](CONTROL_TOWER.md) +
> [RAID.md](RAID.md) + [ROADMAP.md](ROADMAP.md).
>
> **▶️ ESTADO (cierre 2026-12-07):** el sitio está **LIVE en `https://mizolutions.com`**
> (Astro 5 estático en Vercel, bilingüe EN/ES, DNS Route53→Vercel + SSL). Repo
> `mizolutions/site` **público**, árbol limpio, build verde (13 páginas + 3 feeds RSS), `astro check` 0/0/0.
> **Sesión 2026-12-07** (primera desde julio): (1) **caso de estudio de Trinitrade corregido** tras la auditoría
> post-cierre (#1: PostgreSQL plano, ninguna orden ejecutada en vivo, §7 con 8 defectos; la home ya no dice «live»).
> (2) **Cambio de idioma y `hreflang` de los posts arreglados** (#3). (3) **C1 encolado para el lunes 2026-12-14**
> (#2), contrastado con la bitácora del proyecto. (4) **Cron reactivado** (GitHub lo desactivó el 2026-09-07 por
> inactividad) y movido a **lunes 00:09 UTC**; hook probado, HTTP 201. (5) El operador dio por configurado
> **RSS-to-email en Buttondown**; desde el repo no se puede comprobar.
>
> **▶️ FOCO PRÓXIMA SESIÓN:** (a) **resultado de la prueba del lunes 2026-12-14** (§3): ¿salió C1?, ¿creó Buttondown
> el borrador?; (b) **siguiente de la cola** — A1 (2026-12-21) y B1 (2026-12-28) necesitan antes su revisión
> ([BLOG_PLAN §9](BLOG_PLAN.md)); (c) **textos ya publicados por corregir** (pie de E1, una frase de A0), con el OK
> del operador; (d) **dominio de envío propio** en Buttondown + DMARC; (e) Fase 2 social, Search Console y deuda
> menor (S-05 analytics, S-06 ES 404, S-09 www→apex, S-08 Hobby→Pro).

---

Actúa como mi ingeniero frontend + copywriter técnico B2B + SRE del sitio
`mizolutions.com` (landing de la consultoría **Mizolutions**). **IA propone,
humano dispone**: cambios de copy/diseño y cualquier cosa que toque DNS/dominio
los preparas y me pides OK antes de aplicar a producción.

## 0. Contexto del proyecto (NO confundir con el trading-system)
- **Este repo:** `mizolutions/site` (**público**, build-in-public). Local:
  `/home/dc-user/workspace/mizolutions-site` (**sibling** del trading-system,
  **fuera** del workspace VS Code → usa terminal + rutas absolutas; `grep_search`/
  `file_search` NO lo ven).
- **Stack:** Astro 5 estático, TypeScript, CSS tokens a mano, dark-mode, i18n
  EN(`/`)+ES(`/es`). Todo el copy en `src/i18n/ui.ts`. Cero JS por defecto.
- **Hosting:** Vercel (push a `main` → deploy de producción). Plan **Hobby**
  (ojo: uso comercial pide **Pro** — decisión S-08).
- **Dominio:** `https://mizolutions.com` LIVE. `A 216.198.79.1` en la zona
  Route53 `Z062327723TCUEVA9TY8M` (cuenta PROD trading `520999258244`, zona
  **separada** de `miz0.com`; NO delegar NS a Vercel, NO meter en el CDK del
  trading). `miz0.com` = dominio técnico del backend, **no se toca desde aquí**.
- **Auth git:** `gh auth setup-git` ya configurado (usuario `mizo-tenich`, el
  dueño). Un `git push` directo sin eso usa `misael-castro` → 403.

## 1. Posicionamiento (regla de marca, innegociable)
- El sitio vende **consultoría SRE/Cloud/IaC**. **Trinitrade = caso de estudio de
  confiabilidad, NUNCA producto financiero, sin claims de P&L/retorno** (ADR-002).
- Branding **cloud-general** (no AWS-específico; ADR-003). Tono directo, técnico,
  sin humo. Audiencia: CTOs, Tech Leads, Founders.

## 2. Estado al cerrar (verificar con `git status -sb`)
- `main` en sync, build verde (13 páginas + 3 feeds RSS; 15 cuando salga C1), `astro check` 0/0/0.
- **0 incidencias bloqueantes.** Páginas: home, blog, **`/misael` (CV)**, **`/trinitrade` (caso de estudio)**, todas EN+ES.
- **Caso de estudio**: corregido el 2026-12-07 tras la auditoría post-cierre del repo de trading (RAID D-09). Pendientes derivados en S-24 (CV en PDF, borrador D1).
- **SEO**: JSON-LD + Google Search Console verificado (TXT) + sitemap + 3 feeds RSS + OG image. `hreflang` de los posts corregido (#3).
- **Blog**: **2 posts LIVE** (A0 + E1) + **C1 encolado para 2026-12-14** + 31 drafts. Publicar el siguiente = revisión previa ([BLOG_PLAN §9](BLOG_PLAN.md)) + `draft:false` + `pubDate` de **lunes futuro** (lo revela el rebuild del lunes).
- **Automatización (Fase 0)**: gate `draft`+`pubDate` en `src/utils/posts.ts`; feeds `/rss.xml` `/es/rss.xml` `/newsletter.xml`; cron `weekly-publish.yml` **ACTIVO ✅**, **lunes 00:09 UTC** (`9 0 * * 1`). Con 05:09 UTC el retraso de GHA fue de 3.1 h de media y 6.4 h de máximo. ⚠️ GitHub lo desactiva tras 60 días sin actividad en el repo: `gh workflow enable weekly-publish.yml`. Diseño en [BLOG_PLAN §8](BLOG_PLAN.md).
- **Email (S-20)**: **recepción FUNCIONAL ✅** — `ping@mizolutions.com` recibe vía **ImprovMX** (MX+SPF en Route53) → Gmail. Pendiente OPCIONAL: "responder como ping@".
- **Newsletter (S-03 / Fase 1)**: form OK; feed `/newsletter.xml` live+válido; RSS-to-email configurado por el operador (2026-12-07, sin verificar desde el repo). **Primera prueba: lunes 2026-12-14** (§3). Sin dominio de envío propio ni DMARC todavía.


## 3. ▶️ PENDIENTE PRINCIPAL — prueba del newsletter (lunes 2026-12-14) y lo que sigue
1. **Comprobar el lunes** (desde una red que no bloquee el dominio, o con `curl`): `https://mizolutions.com/blog`
   lista C1 («Anything not in IaC will drift») y `https://mizolutions.com/newsletter.xml` tiene 3 ítems. El cron
   está en 00:09 UTC, pero GitHub suele retrasarlo horas.
2. **Si a las 12:00 UTC C1 no ha salido:** GitHub → Actions → *Weekly publish (rebuild site)* → *Run workflow*
   (o `gh workflow run weekly-publish.yml`). Publica al momento.
3. **13:00 UTC — Buttondown** crea el **borrador** bilingüe (EN arriba / ES abajo). El operador lo revisa y lo envía.
   Si no aparece: revisar en el panel el feed (`https://mizolutions.com/newsletter.xml`), la cadencia
   (Weekly · Monday · 13:00 UTC), «Skip old items» y el modo «Create a draft».
4. **Tras un primer envío correcto:** cambiar a **"Send automatically"**.
5. **Siguiente post:** A1 (2026-12-21) y B1 (2026-12-28) no están listos; cada uno pasa antes la revisión de
   [BLOG_PLAN §9](BLOG_PLAN.md). Si un post no está listo, su lunes queda vacío: el cron corre igual y no publica nada.
6. **Custom domain (envío desde `@mizolutions.com`):** el operador inicia "custom/sending domain" en Buttondown →
   **pasa los DNS al agente** → se aplican en Route53 (`Z062327723TCUEVA9TY8M`). ⚠️ Si Buttondown pide un **include
   SPF en el apex**, **fusionarlo** con el de ImprovMX en UN solo TXT
   (`v=spf1 include:spf.improvmx.com include:<buttondown> ~all`) — el dominio admite un solo SPF. Los DKIM suelen
   ser CNAMEs en subdominio (no chocan). Añadir DMARC `_dmarc` (`v=DMARC1; p=none; rua=mailto:ping@mizolutions.com`).

## 4. Otros pendientes (ver [ROADMAP](ROADMAP.md) → Now/Next)
- **S-21 / S-22 (humano):** crear LinkedIn page + X `@mizolutions`. Al existir,
  **descomentar las 2 líneas** ya listas en `src/consts.ts` (vuelven al footer).
- **S-11 (decisión):** account-id `520999258244` + zona `Z0623…` aparecen en docs
  públicos (R-07). Decidir: aceptar (normal en build-in-public) vs redactar a futuro.
- **S-08 (decisión):** Vercel Hobby→Pro (uso comercial) vs Cloudflare Pages.
- **S-04 (SEO):** OG image 1200×630 + `twitter:card=summary_large_image`.
- **S-05:** Vercel Web Analytics (sin cookies). **S-06:** página 404 en ES.
- **S-09:** `www` redirect al apex. **S-23:** pulir perfil del GitHub org.

## 5. Cómo trabajar el sitio
```bash
cd /home/dc-user/workspace/mizolutions-site
npm install            # primera vez
npm run dev            # http://localhost:4321
npm run build          # build de producción (7 páginas + sitemap)
npx astro check        # tipos/plantillas (debe dar 0/0/0)
```
- **Copy:** `src/i18n/ui.ts` (EN+ES, fuente única). **Marca/links:** `src/consts.ts`.
- **Acento/tipografía:** `src/styles/tokens.css`. **Blog:** `src/content/blog/*.md`
  (frontmatter `draft`/`lang`). Nuevo post = `.md` con `lang` correcto.

## 6. Disciplina de cierre (cada sesión)
- Anota el cambio en [../../CHANGELOG.md](../../CHANGELOG.md) (`[Unreleased]`).
- Decisión grande → ADR en [../adr/](../adr/) + fila en [RAID.md](RAID.md) §D.
- Worklog en [../worklog/](../worklog/). Refresca [CONTROL_TOWER.md](CONTROL_TOWER.md)
  (semáforo + Top-3 + bitácora) y este prompt.

## 7. Footguns
- ⛔ NO delegar los nameservers de `mizolutions.com` a Vercel (rompe el aislamiento;
  la zona se queda en Route53). Usar la pestaña **DNS Records** de Vercel, NO **Vercel DNS**.
- ⛔ NO meter el DNS del sitio en el CDK del trading-system ni en la zona `miz0.com`.
- ⛔ Antes de linkear una red social, **verificar que la cuenta existe** (X/LinkedIn
  NO existían al cierre; GitHub org SÍ). No publicar links muertos.
- ⛔ NO subir `.env` (gitignored). Las env vars de Vercel son opcionales.
- ⚠️ Vercel cambió la IP apex a `216.198.79.1` (la vieja `76.76.21.21` sigue pero
  deprecada) → usar lo que muestre la pestaña DNS Records.
- ⚠️ `npm audit` muestra highs en astro/esbuild/vite → **aceptados** (no aplican a
  build estático; README §audit). NO `audit fix --force` (trae Astro alpha).
  Dependabot está activo (repo público) y los flagea: esperado, no urgente.
- ⚠️ Repo público → `gh repo edit ... --visibility` requiere
  `--accept-visibility-change-consequences`.

**Primer paso al abrir:** `git status -sb`, lee [CONTROL_TOWER.md](CONTROL_TOWER.md) §1+§2,
[BLOG_PLAN §8 y §9](BLOG_PLAN.md) y el §3 de este prompt. Prioridad del día: **(a)** resultado de la prueba del
newsletter del 2026-12-14 y paso a auto-send; **(b)** revisión previa del siguiente post de la cola (A1, luego B1);
**(c)** correcciones pendientes en posts publicados (E1, A0), con el OK del operador; **(d)** dominio de envío +
DMARC; **(e)** Fase 2 social, Search Console y deuda menor (S-05 analytics, S-06 ES 404, S-09 www→apex).
El sitio ya está LIVE; el trabajo es contenido + crecimiento + automatización, sin romper el minimalismo ni la marca.

> ⚠️ **Footgun de entorno:** la red corporativa del operador (Palo Alto/Mastercard) **sinkholea `mizolutions.com`**
> → cualquier fetch/curl/navegador desde aquí da **503** (página de bloqueo, NO fallo del sitio). Para verificar
> el sitio en vivo usa `gh api repos/mizolutions/site/commits/<sha>/status` (Vercel=success) o pide al operador
> que lo abra desde su red personal. Push: commit como `Mizolutions`/`ping@mizolutions.com` (gh auth ya configurado).
> El 2026-12-07 `curl` desde la máquina de trabajo sí devolvió el sitio real: comprobar antes de darlo por bloqueado.
>
> ⚠️ **Fechas en builds locales:** Vercel construye en UTC. En una máquina con otra zona horaria las fechas de los
> posts salen un día antes; usar `TZ=UTC npm run build`.
>
> **Integración de PRs (2026-12-07):** se hizo por avance rápido (`git push origin <head-del-PR>:main` con el preview
> en verde), no con el squash de GitHub, para que autor y committer sigan siendo `Mizolutions <ping@mizolutions.com>`.
> GitHub marca el PR como fusionado igualmente.
