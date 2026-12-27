import {
  CLUSTERS,
  FILTERS,
  FRAMEWORK_CATS,
  CAT_LABEL,
  MAP_LABELS,
  ERAS,
  ARCHITECTURES as RAW_ARCHITECTURES,
  ARCH_MAP as RAW_ARCH_MAP,
  GOALS,
  STYLES,
} from './core.js';
import { LANGUAGES_EARLY } from './languages-early.js';
import { LANGUAGES_MODERN } from './languages-modern.js';
import {
  VERIFIED_AT,
  LANGUAGE_REFS,
  ARCH_REFS,
  EDGE_REFS,
} from './references.js';
import { FRAMEWORK_REFS } from './framework-refs.js';
import { PACKAGE_REFS } from './package-refs.js';

export { VERIFIED_AT, LANGUAGE_REFS, FRAMEWORK_REFS, PACKAGE_REFS, ARCH_REFS, EDGE_REFS };

export const EDGE_KINDS = {
  lineage: '语言谱系 / 设计借鉴',
  platform: '运行时 / 平台生态',
  tooling: '工具链 / 开发者体验',
};

/* ---------- Languages（附带核验引用；框架也合并现状与链接） ---------- */

function enrichFramework(fw) {
  const ref = FRAMEWORK_REFS[fw.name] || {};
  return {
    ...fw,
    status: ref.status || 'active',
    statusNote: ref.statusNote || '',
    links: ref.links || [],
  };
}

export const LANGUAGES = [...LANGUAGES_EARLY, ...LANGUAGES_MODERN]
  .map((lang) => ({
    ...lang,
    frameworks: lang.frameworks.map(enrichFramework),
    refs: LANGUAGE_REFS[lang.id] || null,
    pkg: PACKAGE_REFS[lang.id] || null,
  }))
  .sort((a, b) => a.year - b.year || a.name.localeCompare(b.name));

export const LANG_MAP = Object.fromEntries(LANGUAGES.map((lang) => [lang.id, lang]));

export const ERA_MAP = Object.fromEntries(ERAS.map((era) => [era.id, era]));

export const LANGUAGES_BY_ERA = Object.fromEntries(
  ERAS.map((era) => [era.id, LANGUAGES.filter((lang) => lang.era === era.id)]),
);

export const LANGUAGE_COUNT = LANGUAGES.length;

/* ---------- Frameworks（附带现状 + 官方链接） ---------- */

export const FRAMEWORKS = LANGUAGES.flatMap((lang) =>
  lang.frameworks.map((fw) => ({
    ...fw,
    langId: lang.id,
    langName: lang.name,
    langYear: lang.year,
    cluster: lang.cluster,
    color: CLUSTERS[lang.cluster].color,
    key: `${lang.id}:${fw.name}`,
  })),
);

export const FRAMEWORK_COUNT = FRAMEWORKS.length;

export const FRAMEWORK_STATUS = {
  active: { label: '现行', tone: 'active' },
  quiet: { label: '低活跃', tone: 'quiet' },
  legacy: { label: '已停止', tone: 'legacy' },
};

export const FRAMEWORK_LANGS = LANGUAGES.filter((lang) => lang.frameworks.length > 0).map(
  (lang) => ({ id: lang.id, name: lang.name }),
);

/* ---------- Architectures（附带参考来源） ---------- */

export const ARCHITECTURES = RAW_ARCHITECTURES.map((arch) => ({
  ...arch,
  sources: ARCH_REFS[arch.id] || [],
}));

export const ARCH_MAP = Object.fromEntries(ARCHITECTURES.map((arch) => [arch.id, arch]));

/* ---------- Influence edges（逐条带依据与引用） ---------- */

const edgeEntries = Object.entries(EDGE_REFS).map(([key, value]) => {
  const [from, to] = key.split('>');
  return { key, from, to, ...value };
});

export const INFLUENCES = edgeEntries.map(({ from, to }) => [from, to]);

export const EDGES = edgeEntries
  .filter(({ from, to }) => LANG_MAP[from] && LANG_MAP[to])
  .map((edge, index) => ({
    id: `edge-${index}`,
    from: edge.from,
    to: edge.to,
    kind: edge.kind,
    kindLabel: EDGE_KINDS[edge.kind] || '启发 / 影响',
    note: edge.note,
    sources: edge.sources || [],
    reason: '启发 / 影响',
  }));

export const NEIGHBORS = (() => {
  const map = Object.fromEntries(LANGUAGES.map((lang) => [lang.id, new Set()]));
  EDGES.forEach(({ from, to }) => {
    map[from].add(to);
    map[to].add(from);
  });
  return Object.fromEntries(Object.entries(map).map(([id, set]) => [id, [...set]]));
})();

export function getInfluenceStats(id) {
  const inspiredBy = EDGES.filter((e) => e.to === id).map((e) => e.from);
  const inspired = EDGES.filter((e) => e.from === id).map((e) => e.to);
  return { inspiredBy, inspired };
}

export function getInfluenceEdges(id) {
  return {
    inspiredBy: EDGES.filter((e) => e.to === id),
    inspired: EDGES.filter((e) => e.from === id),
  };
}

export function getArchName(id) {
  return ARCH_MAP[id]?.name ?? id;
}

/* ---------- Source catalogue ---------- */

export const SOURCE_COUNT = (() => {
  const urls = new Set();
  Object.values(LANGUAGE_REFS).forEach((ref) => {
    Object.values(ref.sources || []).forEach((src) => urls.add(src.url));
    if (ref.latest?.source) urls.add(ref.latest.source);
  });
  Object.values(FRAMEWORK_REFS).forEach((ref) => {
    (ref.links || []).forEach((link) => urls.add(link.url));
  });
  Object.values(PACKAGE_REFS).forEach((pkg) => {
    (pkg.links || []).forEach((src) => urls.add(src.url));
    if (pkg.registryUrl) urls.add(pkg.registryUrl);
  });
  Object.values(ARCH_REFS).forEach((sources) => {
    (sources || []).forEach((src) => urls.add(src.url));
  });
  Object.values(EDGE_REFS).forEach((edge) => {
    (edge.sources || []).forEach((src) => urls.add(src.url));
  });
  return urls.size;
})();

export {
  CLUSTERS,
  FILTERS,
  FRAMEWORK_CATS,
  CAT_LABEL,
  MAP_LABELS,
  ERAS,
  GOALS,
  STYLES,
};
