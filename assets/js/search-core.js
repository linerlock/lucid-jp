// Lucid JP — 検索の共通処理（検索ページと検索候補で共有）
window.LucidSearch = (() => {
  // 全角・半角、大文字・小文字、カタカナ・ひらがなの違いを吸収する。
  // ハイライト位置がずれないよう、文字数が変わる正規化（「…」→「...」など）は行わない。
  const normChar = (c) => {
    let n = c.normalize("NFKC").toLowerCase();
    if (n.length !== c.length) n = c.toLowerCase().length === c.length ? c.toLowerCase() : c;
    const code = n.charCodeAt(0);
    return code >= 0x30a1 && code <= 0x30f6 ? String.fromCharCode(code - 0x60) : n;
  };
  const normalize = (s) => Array.from(s || "", normChar).join("");

  const cache = new Map();
  const load = (url) => {
    if (!cache.has(url)) {
      cache.set(url, fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error(res.statusText);
          return res.json();
        })
        .then((pages) => pages.map((p) => ({
          ...p,
          _title: normalize(p.title),
          _body: normalize([(p.tags || []).join(" "), p.summary, p.content].join(" ")),
        })))
        .catch((e) => { cache.delete(url); throw e; }));
    }
    return cache.get(url);
  };

  const terms = (q) => normalize(q).split(/[\s\u3000]+/).filter(Boolean);

  // すべての語を含むページを、タイトル一致を優先して返す（AND 検索）
  const search = (pages, ts) => pages
    .map((p) => {
      let score = 0;
      for (const t of ts) {
        const inTitle = p._title.includes(t);
        if (!inTitle && !p._body.includes(t)) return null;
        score += inTitle ? 10 : 1;
      }
      return { p, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.p);

  // XSS を避けるため textContent と要素で組み立てる
  const highlight = (el, text, ts, tag = "mark") => {
    const norm = normalize(text);
    let i = 0;
    while (i < text.length) {
      let next = -1, len = 0;
      for (const t of ts) {
        const p = norm.indexOf(t, i);
        if (p !== -1 && (next === -1 || p < next)) { next = p; len = t.length; }
      }
      if (next === -1) { el.append(text.slice(i)); break; }
      el.append(text.slice(i, next));
      const m = document.createElement(tag);
      m.textContent = text.slice(next, next + len);
      el.append(m);
      i = next + len;
    }
  };

  return { normalize, load, terms, search, highlight };
})();
