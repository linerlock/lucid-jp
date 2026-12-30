// Lucid JP — ヘッダー検索窓の候補表示（WAI-ARIA APG「リストボックス付きコンボボックス」）
// - 入力しただけではページ移動しない（WCAG 3.2.2）。候補を選んで Enter / クリックしたときだけ移動
// - フォーカスは入力欄に置いたまま、aria-activedescendant で選択中の候補を伝える
// - 候補数をライブリージョンで通知（WCAG 4.1.3）。Esc で閉じられる（WCAG 1.4.13）
// - 候補を選ばずに Enter で通常の検索結果ページへ（候補にない語もそのまま検索できる）
(() => {
  const S = window.LucidSearch;
  const form = document.querySelector("[data-autocomplete]");
  if (!S || !form) return;
  const input = form.querySelector("input[type=search]");
  const listbox = form.querySelector("[data-autocomplete-list]");
  const status = form.querySelector("[data-autocomplete-status]");
  if (!input || !listbox || !status) return;

  const d = form.dataset;
  const MAX = 5;
  const MIN_CHARS = 2;
  let options = [];   // { el, url }
  let active = -1;
  let timer = 0;
  let seq = 0;

  // JS が有効なときだけコンボボックスとして振る舞う
  input.setAttribute("role", "combobox");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-expanded", "false");
  input.setAttribute("aria-controls", listbox.id);
  input.setAttribute("autocomplete", "off");

  const setActive = (i) => {
    if (options[active]) options[active].el.setAttribute("aria-selected", "false");
    active = i;
    if (options[active]) {
      const el = options[active].el;
      el.setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", el.id);
      el.scrollIntoView({ block: "nearest" });
    } else {
      input.removeAttribute("aria-activedescendant");
    }
  };

  const close = () => {
    setActive(-1);
    listbox.hidden = true;
    input.setAttribute("aria-expanded", "false");
  };

  const open = () => {
    if (!options.length) return;
    listbox.hidden = false;
    input.setAttribute("aria-expanded", "true");
  };

  const go = (i) => {
    const opt = options[i];
    if (!opt) return;
    close();
    location.href = opt.url;
  };

  const addOption = (url, build) => {
    const li = document.createElement("li");
    li.id = `${listbox.id}-${options.length}`;
    li.className = "autocomplete__option";
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", "false");
    build(li);
    const i = options.length;
    // mousedown の既定動作を止めて入力欄のフォーカスを保つ
    li.addEventListener("mousedown", (e) => e.preventDefault());
    li.addEventListener("click", () => go(i));
    li.addEventListener("mousemove", () => { if (active !== i) setActive(i); });
    options.push({ el: li, url });
    listbox.append(li);
  };

  const update = async () => {
    const q = input.value.trim();
    const ts = S.terms(q);
    const my = ++seq;
    if (Array.from(q).length < MIN_CHARS || !ts.length) {
      listbox.replaceChildren(); options = []; close(); status.textContent = "";
      return;
    }
    let results;
    try {
      results = S.search(await S.load(d.index), ts).slice(0, MAX);
    } catch {
      return; // インデックスを読めないときは候補なしで通常の検索として動く
    }
    if (my !== seq) return; // 古い応答は捨てる

    listbox.replaceChildren(); options = []; active = -1;
    input.removeAttribute("aria-activedescendant");
    for (const page of results) {
      addOption(page.url, (li) => {
        const title = document.createElement("span");
        title.className = "autocomplete__title";
        S.highlight(title, page.title, ts, "strong");
        li.append(title);
        if (page.section) {
          const meta = document.createElement("span");
          meta.className = "autocomplete__meta";
          meta.textContent = page.section;
          li.append(meta);
        }
      });
    }
    const all = new URL(form.action, location.href);
    all.searchParams.set("q", q);
    addOption(all.href, (li) => {
      li.classList.add("autocomplete__option--all");
      li.textContent = d.msgAll.replace("%s", q);
    });

    status.textContent = results.length ? d.msgCount.replace("%d", results.length) : d.msgNone;
    open();
  };

  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(update, 150);
  });
  input.addEventListener("focus", () => { S.load(d.index).catch(() => {}); });

  input.addEventListener("keydown", (e) => {
    const expanded = !listbox.hidden;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!expanded) { open(); if (!options.length) update(); }
        setActive(active + 1 >= options.length ? 0 : active + 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!expanded) open();
        setActive(active - 1 < 0 ? options.length - 1 : active - 1);
        break;
      case "Enter":
        if (expanded && active >= 0) { e.preventDefault(); go(active); }
        break; // 未選択なら通常どおりフォームを送信
      case "Escape":
        if (expanded) { e.preventDefault(); e.stopPropagation(); close(); }
        else if (input.value) { e.preventDefault(); input.value = ""; status.textContent = ""; listbox.replaceChildren(); options = []; }
        break;
      case "Tab":
        close();
        break;
    }
  });

  input.addEventListener("blur", () => setTimeout(close, 100));
  document.addEventListener("click", (e) => { if (!form.contains(e.target)) close(); });
})();
