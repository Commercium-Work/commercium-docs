/**
 * Validates User Docs frontmatter and generates idempotent Cloudflare D1 SQL
 * for BOTH `sales_kb` (website/Messenger AI chat) and `support_kb` (portal AI chat).
 *
 * Usage:
 *   node scripts/sync-kb.mjs --check
 *   node scripts/sync-kb.mjs --dry-run [--playlists /path/to/youtube-playlists.json]
 *   node scripts/sync-kb.mjs --out dist/kb-sync.sql [--playlists /path/to/youtube-playlists.json]
 */
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const DOCS_ROOT = path.resolve('src/content/docs');
const SITE_ORIGIN = 'https://docs.commercium.work';

const FORBIDDEN_PATTERNS = [
  { label: 'price in baht', re: /฿\s?\d|\d[\d,]*\s?บาท/ },
  { label: 'secret token prefix', re: /\b(ghp_|gho_|sk_live_|sk_test_|AIzaSy)/ },
  { label: 'CCNS mention', re: /\bccns\b/i },
  { label: 'internal stack name', re: /\b(bagisto|laravel|themekit)\b/i },
];

function walkDocs(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkDocs(full));
    else if (/\.(md|mdx)$/.test(entry.name)) out.push(full);
  }
  return out.sort();
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) return { data: null, body: raw };
  return { data: parse(m[1]) ?? {}, body: m[2] };
}

function routeForFile(filePath) {
  const rel = path.relative(DOCS_ROOT, filePath).replace(/\\/g, '/').replace(/\.(md|mdx)$/, '');
  if (rel === 'index') return '/';
  return `/${rel.replace(/\/index$/, '')}/`;
}

function sqlStr(value) {
  return `'${String(value ?? '').replace(/'/g, "''")}'`;
}

function loadVideoMap(playlistsPath) {
  const map = new Map();
  if (!playlistsPath || !fs.existsSync(playlistsPath)) return map;
  const data = JSON.parse(fs.readFileSync(playlistsPath, 'utf8'));
  for (const pl of data.playlists ?? []) {
    for (const v of pl.videos ?? []) {
      const m = String(v.title ?? '').match(/\b(EP\d{2})\b/);
      if (m && v.id) map.set(`yt:${m[1]}`, `https://www.youtube.com/watch?v=${v.id}`);
    }
  }
  return map;
}

function parseArgs(argv) {
  const args = { check: false, dryRun: false, out: null, playlists: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--check') args.check = true;
    else if (a === '--dry-run') args.dryRun = true;
    else if (a === '--out') args.out = argv[++i];
    else if (a === '--playlists') args.playlists = argv[++i];
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const videoMap = loadVideoMap(args.playlists);
  const files = walkDocs(DOCS_ROOT);
  const errors = [];
  const entries = [];
  const seenIds = new Set();

  for (const file of files) {
    const rel = path.relative(process.cwd(), file);
    const raw = fs.readFileSync(file, 'utf8');
    const { data, body } = parseFrontmatter(raw);
    if (!data) continue;

    // Content safety check applies to ALL public pages
    const publicText = `${data.title ?? ''}\n${data.description ?? ''}\n${data.short_answer ?? ''}\n${body}`;
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.re.test(publicText)) {
        errors.push(`${rel}: forbidden content (${rule.label})`);
      }
    }

    const kb = Array.isArray(data.kb) ? data.kb : [];
    if (kb.length === 0) continue;

    if (!data.kb_id || !/^doc:[a-z0-9-]+$/.test(data.kb_id)) {
      errors.push(`${rel}: kb_id is required and must match /^doc:[a-z0-9-]+$/`);
      continue;
    }
    if (seenIds.has(data.kb_id)) {
      errors.push(`${rel}: duplicate kb_id "${data.kb_id}"`);
      continue;
    }
    seenIds.add(data.kb_id);

    for (const t of kb) {
      if (t !== 'support' && t !== 'sales') {
        errors.push(`${rel}: invalid kb target "${t}" (expected support or sales)`);
      }
    }

    const questions = Array.isArray(data.questions) ? data.questions.map((q) => String(q).trim()).filter(Boolean) : [];
    if (questions.length === 0) errors.push(`${rel}: questions must contain at least 1 sample question`);
    if (!data.short_answer || String(data.short_answer).trim().length < 10) {
      errors.push(`${rel}: short_answer is required (concise Thai answer)`);
    }
    if (data.video && !/^yt:EP\d{2}$/.test(String(data.video))) {
      errors.push(`${rel}: video must match /^yt:EP\\d{2}$/`);
    }

    if (args.playlists && data.video && !videoMap.has(String(data.video))) {
      errors.push(`${rel}: video "${data.video}" not found in ${args.playlists}`);
    }

    const route = routeForFile(file);
    entries.push({
      id: data.kb_id,
      category: String(data.kb_category ?? data.section ?? ''),
      title: String(data.title ?? ''),
      questions: questions.join('\n'),
      keywords: String(data.keywords ?? ''),
      answer: String(data.short_answer ?? '').trim(),
      addon: String(data.addon ?? ''),
      video: data.video ? String(data.video) : '',
      docUrl: `${SITE_ORIGIN}${route}`,
      kb,
    });
  }

  if (errors.length > 0) {
    console.error(`KB validation failed (${errors.length} error(s)):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  const supportEntries = entries.filter((e) => e.kb.includes('support'));
  const salesEntries = entries.filter((e) => e.kb.includes('sales'));

  const sql = [
    '-- Auto-generated by Commercium-Work/commercium-docs/scripts/sync-kb.mjs',
    '-- Syncs doc:* rows only. Never modifies D1-only rows (pricing, renewal, receipts, tickets).',
    '',
  ];

  // support_kb
  for (const e of supportEntries) {
    const buttons = [`อ่านคู่มือ|${e.docUrl}`];
    if (e.video) buttons.push(`ดูวิดีโอ|${e.video}`);
    sql.push(
      `INSERT INTO support_kb (id, category, title, questions, keywords, answer, buttons, addon, status, source, channel, reviewed_at, updated_at) VALUES (${sqlStr(e.id)}, ${sqlStr(e.category)}, ${sqlStr(e.title)}, ${sqlStr(e.questions)}, ${sqlStr(e.keywords)}, ${sqlStr(e.answer)}, ${sqlStr(buttons.join(','))}, ${sqlStr(e.addon)}, 'approved', 'owner', 'docs', strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) ON CONFLICT(id) DO UPDATE SET category = excluded.category, title = excluded.title, questions = excluded.questions, keywords = excluded.keywords, answer = excluded.answer, buttons = excluded.buttons, addon = excluded.addon, status = 'approved', source = 'owner', channel = 'docs', reviewed_at = excluded.reviewed_at, updated_at = excluded.updated_at;`,
    );
    sql.push(`DELETE FROM support_kb_fts WHERE kb_id = ${sqlStr(e.id)};`);
    sql.push(
      `INSERT INTO support_kb_fts (kb_id, questions, keywords) VALUES (${sqlStr(e.id)}, ${sqlStr(e.questions)}, ${sqlStr(e.keywords)});`,
    );
  }
  const supportKeep = supportEntries.map((e) => sqlStr(e.id)).join(', ');
  sql.push(
    supportKeep
      ? `DELETE FROM support_kb_fts WHERE substr(kb_id, 1, 4) = 'doc:' AND kb_id NOT IN (${supportKeep});\nDELETE FROM support_kb WHERE id LIKE 'doc:%' AND id NOT IN (${supportKeep});`
      : `DELETE FROM support_kb_fts WHERE substr(kb_id, 1, 4) = 'doc:';\nDELETE FROM support_kb WHERE id LIKE 'doc:%';`,
  );
  sql.push('');

  // sales_kb
  for (const e of salesEntries) {
    const buttons = [`อ่านคู่มือ|${e.docUrl}`];
    if (e.video) {
      const resolved = videoMap.get(e.video) ?? '';
      if (resolved) buttons.push(`ดูวิดีโอ|${resolved}`);
    }
    sql.push(
      `INSERT INTO sales_kb (id, category, title, questions, keywords, answer, buttons, status, source, channel, reviewed_at, updated_at) VALUES (${sqlStr(e.id)}, ${sqlStr(e.category)}, ${sqlStr(e.title)}, ${sqlStr(e.questions)}, ${sqlStr(e.keywords)}, ${sqlStr(e.answer)}, ${sqlStr(buttons.join(','))}, 'approved', 'owner', 'docs', strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) ON CONFLICT(id) DO UPDATE SET category = excluded.category, title = excluded.title, questions = excluded.questions, keywords = excluded.keywords, answer = excluded.answer, buttons = excluded.buttons, status = 'approved', source = 'owner', channel = 'docs', reviewed_at = excluded.reviewed_at, updated_at = excluded.updated_at;`,
    );
    sql.push(`DELETE FROM sales_kb_fts WHERE kb_id = ${sqlStr(e.id)};`);
    sql.push(
      `INSERT INTO sales_kb_fts (kb_id, questions, keywords) VALUES (${sqlStr(e.id)}, ${sqlStr(e.questions)}, ${sqlStr(e.keywords)});`,
    );
  }
  const salesKeep = salesEntries.map((e) => sqlStr(e.id)).join(', ');
  sql.push(
    salesKeep
      ? `DELETE FROM sales_kb_fts WHERE substr(kb_id, 1, 4) = 'doc:' AND kb_id NOT IN (${salesKeep});\nDELETE FROM sales_kb WHERE id LIKE 'doc:%' AND id NOT IN (${salesKeep});`
      : `DELETE FROM sales_kb_fts WHERE substr(kb_id, 1, 4) = 'doc:';\nDELETE FROM sales_kb WHERE id LIKE 'doc:%';`,
  );

  const output = `${sql.join('\n')}\n`;

  console.log(`KB validation passed: ${entries.length} doc entries (${supportEntries.length} support_kb, ${salesEntries.length} sales_kb).`);
  if (args.out) {
    fs.mkdirSync(path.dirname(args.out), { recursive: true });
    fs.writeFileSync(args.out, output, 'utf8');
    console.log(`Wrote SQL to ${args.out}`);
  } else if (args.dryRun) {
    console.log('\n--- DRY RUN SQL ---');
    console.log(output);
  }
}

main();
