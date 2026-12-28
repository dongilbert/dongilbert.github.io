#!/usr/bin/env node
/**
 * Build script for dongilbert.net
 * Reads posts/*.md and about.md, renders markdown to static HTML
 * in _site/ using templates/*.html. No framework, no server — just files.
 *
 * Usage: node build.js
 */
const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

const ROOT = __dirname;
const POSTS_DIR = path.join(ROOT, 'posts');
const TEMPLATES_DIR = path.join(ROOT, 'templates');
const OUT_DIR = path.join(ROOT, '_site');

const SITE_NAME = 'dongilbert.net';

marked.setOptions({ gfm: true });

function readTemplate(name) {
  return fs.readFileSync(path.join(TEMPLATES_DIR, name), 'utf8');
}

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Parse simple `---` delimited front matter. Returns { attrs, body }. */
function parseFrontMatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { attrs: {}, body: text };
  const attrs = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) attrs[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { attrs, body: text.slice(m[0].length) };
}

function formatDate(iso) {
  const [y, mo, d] = iso.split('-').map(Number);
  const months = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];
  if (!y || !months[mo - 1]) return iso;
  return `${months[mo - 1]} ${d}, ${y}`;
}

/** Derive slug from a filename like 2026-12-27_on-the-shoulders-of-giants.md */
function slugFromFilename(filename) {
  const base = filename.replace(/\.md$/, '');
  const m = base.match(/^\d{4}-\d{2}-\d{2}_(.+)$/);
  return m ? m[1] : base;
}

function layout(page) {
  const tpl = readTemplate('layout.html');
  return tpl
    .replace(/\{\{SITE_NAME\}\}/g, SITE_NAME)
    .replace(/\{\{TITLE\}\}/g, escapeHtml(page.title))
    .replace(/\{\{CONTENT\}\}/g, page.content);
}

function writeOut(relPath, html) {
  const dest = path.join(OUT_DIR, relPath);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  console.log('wrote', path.relative(ROOT, dest));
}

// ---- Static assets -------------------------------------------------------

for (const asset of ['css/style.css', 'CNAME']) {
  const dest = path.join(OUT_DIR, asset);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(ROOT, asset), dest);
  console.log('wrote', path.relative(ROOT, path.join(OUT_DIR, asset)));
}

fs.mkdirSync(path.join(OUT_DIR, 'img'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'img'))) {
  fs.copyFileSync(path.join(ROOT, 'img', f), path.join(OUT_DIR, 'img', f));
  console.log('wrote', path.relative(ROOT, path.join(OUT_DIR, 'img', f)));
}

// ---- Posts --------------------------------------------------------------

const posts = fs.readdirSync(POSTS_DIR)
  .filter(f => f.endsWith('.md'))
  .map(f => {
    const { attrs, body } = parseFrontMatter(fs.readFileSync(path.join(POSTS_DIR, f), 'utf8'));
    const slug = slugFromFilename(f);
    const date = attrs.date || (f.match(/^(\d{4}-\d{2}-\d{2})_/) || [])[1] || '';
    return {
      slug,
      title: attrs.title || slug.replace(/-/g, ' '),
      date,
      dateFormatted: formatDate(date),
      html: marked.parse(body),
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

for (const post of posts) {
  const page = readTemplate('post.html')
    .replace(/\{\{POST_TITLE\}\}/g, escapeHtml(post.title))
    .replace(/\{\{POST_DATE\}\}/g, escapeHtml(post.dateFormatted))
    .replace(/\{\{POST_BODY\}\}/g, post.html);
  writeOut(`posts/${post.slug}/index.html`, layout({ title: post.title, content: page }));
}

// ---- Index (feed) --------------------------------------------------------

const postLinks = posts
  .map(p => `      <li>
        <a class="post-title" href="/posts/${p.slug}/">${escapeHtml(p.title)}</a>
        <time datetime="${p.date}">${p.dateFormatted}</time>
      </li>`)
  .join('\n');

const indexPage = readTemplate('index.html')
  .replace(/\{\{POST_LINKS\}\}/g, postLinks);
writeOut('index.html', layout({ title: SITE_NAME, content: indexPage }));

// ---- About --------------------------------------------------------------

const about = parseFrontMatter(fs.readFileSync(path.join(ROOT, 'about.md'), 'utf8'));
const aboutPage = readTemplate('about.html').replace(/\{\{ABOUT_BODY\}\}/g, marked.parse(about.body));
writeOut('about/index.html', layout({ title: 'About', content: aboutPage }));

console.log(`\nBuilt ${posts.length} post(s) into _site/`);