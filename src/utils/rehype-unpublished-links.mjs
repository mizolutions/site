import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const BLOG_DIR = fileURLToPath(new URL('../content/blog/', import.meta.url));
const BLOG_HREF = /^\/(?:es\/)?blog\/([a-z0-9-]+)\/?(?:#.*)?$/;

/**
 * Slugs of the posts that are live right now — the same gate as `isPublished()`
 * in ./posts.ts (`draft` is not true AND `pubDate` has arrived), read straight
 * from the frontmatter because this runs from astro.config.mjs, before the
 * content collection exists.
 */
export function publishedBlogSlugs(now = Date.now()) {
  const slugs = [];
  for (const file of readdirSync(BLOG_DIR).sort()) {
    if (!file.endsWith('.md')) continue;
    const frontmatter = readFileSync(BLOG_DIR + file, 'utf8').split('---')[1] ?? '';
    const draft = /^draft:\s*true\s*$/m.test(frontmatter);
    const pubDate = frontmatter.match(/^pubDate:\s*['"]?([^'"\s]+)/m)?.[1];
    if (!draft && pubDate && new Date(pubDate).valueOf() <= now) slugs.push(file.slice(0, -3));
  }
  return slugs;
}

/**
 * Posts cross-link to siblings that are still queued. In production those
 * targets 404 until their week arrives, so unwrap the link (keep its text)
 * while the target is unpublished. The weekly rebuild re-evaluates the list,
 * so the link comes back by itself once the sibling goes live.
 *
 * `live` must be passed from astro.config.mjs: being part of the config, a
 * change in the published set invalidates Astro's cached markdown renders.
 */
export function rehypeUnpublishedLinks({ live = [] } = {}) {
  const published = new Set(live);
  const unwrap = (node) => {
    if (!node.children) return;
    node.children = node.children.flatMap((child) => {
      unwrap(child);
      const slug =
        child.tagName === 'a' && String(child.properties?.href ?? '').match(BLOG_HREF)?.[1];
      return slug && !published.has(slug) ? child.children : [child];
    });
  };
  return (tree) => {
    // Dev shows every post (drafts included), so every link resolves there.
    if (process.env.NODE_ENV !== 'production') return;
    unwrap(tree);
  };
}
