// Lucid JP — 検索ページ（search-core.js が先に読み込まれている前提）
(() => {
  const S = window.LucidSearch;
  const form = document.querySelector("[data-search-form]");
  const input = document.getElementById("search-input");
  const status = document.querySelector("[data-search-status]");
  const list = document.querySelector("[data-search-results]");
  if (!S || !form || !input || !status || !list) return;
  const msg = status.dataset;

  const snippet = (page, ts) => {
    const text = page.content || page.summary || "";
    const pos = Math.max(0, S.normalize(text).indexOf(ts[0]));
    const start = Math.max(0, pos - 40);
    return (start > 0 ? "…" : "") + text.slice(start, start + 120) + (start + 120 < text.length ? "…" : "");
  };

  const render = (results, ts) => {
    list.replaceChildren();
    for (const page of results.slice(0, 50)) {
      const li = document.createElement("li");
      const title = document.createElement("a");
      title.className = "search-results__title";
      title.href = page.url;
      S.highlight(title, page.title, ts);
      const meta = document.createElement("p");
      meta.className = "search-results__meta";
      meta.textContent = [page.section, page.date].filter(Boolean).join(" ・ ");
      const body = document.createElement("p");
      body.className = "search-results__snippet";
      S.highlight(body, snippet(page, ts), ts);
      li.append(title, meta, body);
      list.append(li);
    }
  };

  const run = async (query) => {
    const ts = S.terms(query);
    if (!ts.length) { status.textContent = ""; list.replaceChildren(); return; }
    try {
      const results = S.search(await S.load(msg.index), ts);
      status.textContent = results.length ? msg.msgCount.replace("%d", results.length) : msg.msgNone;
      render(results, ts);
    } catch {
      status.textContent = msg.msgError;
    }
  };

  const initial = new URLSearchParams(location.search).get("q");
  if (initial) { input.value = initial; run(initial); }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    const url = new URL(location.href);
    if (q) url.searchParams.set("q", q); else url.searchParams.delete("q");
    history.replaceState(null, "", url);
    run(q);
  });
})();
