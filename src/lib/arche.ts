/*
 * Reads one public lab from Arche (archescience.ai) the way a logged-out visitor's
 * browser does, and renders it as a short list. Used twice: at build time for a
 * snapshot in the HTML, and in the browser for a live refresh.
 *
 * Only rows marked `public` are kept; any other value, or none, is dropped.
 * No people: nothing about members is read.
 */

export const ARCHE = 'https://www.archescience.ai';
const SCHEMA = 'arche';

export interface Endpoint { url: string; key: string }

export interface LabView {
  slug: string;
  url: string;
  readAt: string;
  experiments: { title: string; status?: string; startedAt?: string; summary?: string }[];
  notebook: { at: string; kind: string; title: string; body?: string; experiment?: string }[];
}

type Row = Record<string, unknown>;
const s = (v: unknown) => (v === null || v === undefined || v === '' ? undefined : String(v));
const isPublic = (r: Row) => r.visibility === 'public';

async function select(ep: Endpoint, table: string, query: Record<string, string>): Promise<Row[]> {
  const q = new URLSearchParams(query);
  const r = await fetch(`${ep.url}/rest/v1/${table}?${q}`, {
    headers: { apikey: ep.key, Authorization: `Bearer ${ep.key}`, 'Accept-Profile': SCHEMA },
  });
  if (!r.ok) throw new Error(`Arche ${table}: ${r.status}`);
  return ((await r.json()) as Row[]).filter(isPublic);
}

/** One lab: its experiments, and its newest log entries and posts merged into a notebook. */
export async function readLab(ep: Endpoint, slug: string, limit = 8): Promise<LabView | null> {
  const [lab] = await select(ep, 'labs', { select: 'id,slug,visibility', slug: `eq.${slug}`, limit: '1' });
  if (!lab) return null;
  const id = String(lab.id);
  const [experiments, posts] = await Promise.all([
    select(ep, 'experiments', { select: 'id,title,status,summary,started_at,visibility', lab_id: `eq.${id}`, order: 'started_at.desc.nullslast' }),
    select(ep, 'lab_posts', { select: 'title,body,at,visibility', lab_id: `eq.${id}`, order: 'at.desc', limit: String(limit) }),
  ]);
  const names = new Map(experiments.map((e) => [String(e.id), String(e.title)]));
  const entries = names.size
    ? await select(ep, 'experiment_entries', {
        select: 'experiment_id,kind,title,body,at,visibility',
        experiment_id: `in.(${[...names.keys()].join(',')})`,
        order: 'at.desc',
        limit: String(limit),
      })
    : [];

  const notebook = [
    ...entries.map((e) => ({ at: s(e.at), kind: s(e.kind) ?? 'entry', title: s(e.title) ?? 'Entry', body: s(e.body), experiment: names.get(String(e.experiment_id)) })),
    ...posts.map((p) => ({ at: s(p.at), kind: 'post', title: s(p.title) ?? 'Post', body: s(p.body), experiment: undefined })),
  ]
    .filter((n): n is LabView['notebook'][number] => Boolean(n.at))
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, limit);

  return {
    slug,
    url: `${ARCHE}/labs/${encodeURIComponent(slug)}`,
    readAt: new Date().toISOString(),
    // Experiments in progress first, then the newest.
    experiments: experiments
      .map((e) => ({ title: String(e.title), status: s(e.status), startedAt: s(e.started_at), summary: s(e.summary) }))
      .sort((a, b) => Number(b.status === 'live') - Number(a.status === 'live')),
    notebook,
  };
}

/**
 * Where Arche's public database is, and its public site key: the two values Arche's own
 * page ships to every visitor. Set ARCHE_API_URL and ARCHE_SITE_KEY to skip reading the page.
 * Build time only.
 */
let found: Promise<Endpoint> | undefined;
export function findEndpoint(): Promise<Endpoint> {
  found ??= lookUp();
  found.catch(() => (found = undefined));
  return found;
}

async function lookUp(): Promise<Endpoint> {
  const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};
  if (env.ARCHE_API_URL && env.ARCHE_SITE_KEY) return { url: env.ARCHE_API_URL, key: env.ARCHE_SITE_KEY };
  const html = await (await fetch(ARCHE)).text();
  const chunks = [...new Set([...html.matchAll(/\/_next\/static\/[\w/.-]*chunks\/[\w.-]+\.js/g)].map((m) => m[0]))];
  for (const c of chunks) {
    const js = await (await fetch(ARCHE + c)).text();
    const url = js.match(/https:\/\/[a-z0-9]+\.supabase\.co/)?.[0];
    const key = js.match(/eyJ[\w-]+\.[\w-]+\.[\w-]+/)?.[0];
    if (url && key) return { url, key };
  }
  throw new Error('Arche: public endpoint not found in the site');
}

// ---- Rendering, shared by the build and the browser ----

const esc = (t: string) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const day = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' }) : '';
const KIND: Record<string, string> = { setup: 'Setup', observation: 'Observation', note: 'Note', deviation: 'Deviation', result: 'Result', post: 'Lab post' };
const kindLabel = (k: string) => KIND[k] ?? k.charAt(0).toUpperCase() + k.slice(1);

export function renderLab(v: LabView): string {
  const exps = v.experiments.length
    ? `<h3 class="al-h bl">Experiments</h3><ul class="al-list">${v.experiments
        .map(
          (e) => `<li><span class="al-when">${esc(day(e.startedAt))}</span><span><span><span class="al-title">${esc(e.title)}</span>${
            e.status ? ` <span class="al-status al-${esc(e.status)}">${esc(e.status === 'live' ? 'In progress' : e.status.charAt(0).toUpperCase() + e.status.slice(1))}</span>` : ''
          }</span>${e.summary ? `<span class="al-body">${esc(e.summary)}</span>` : ''}</span></li>`,
        )
        .join('')}</ul>`
    : '';
  const notes = v.notebook.length
    ? `<h3 class="al-h bl">Latest from the notebook</h3><ul class="al-list">${v.notebook
        .map(
          (n) => `<li><span class="al-when">${esc(day(n.at))}</span><span><span class="al-kind">${esc(kindLabel(n.kind))}${
            n.experiment ? ` · ${esc(n.experiment)}` : ''
          }</span><span class="al-title">${esc(n.title)}</span>${n.body ? `<span class="al-body">${esc(n.body)}</span>` : ''}</span></li>`,
        )
        .join('')}</ul>`
    : '';
  const empty = !exps && !notes ? `<p class="al-empty">Nothing has been logged in this lab yet.</p>` : '';
  return `${exps}${notes}${empty}`;
}
