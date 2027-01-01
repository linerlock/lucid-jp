// Mermaid の図を描画する（テーマの色と書体に合わせ、図の内容をテキストでも読めるようにする）
(() => {
  const blocks = [...document.querySelectorAll("pre.mermaid")];
  if (!blocks.length || !window.mermaid) return;

  // テーマの CSS 変数から色と書体を読み取る（custom.css での上書きも反映される）
  const style = getComputedStyle(document.documentElement);
  const v = (name) => style.getPropertyValue(name).trim();

  const text = v("--lj-color-text");
  const muted = v("--lj-color-text-muted");
  const bg = v("--lj-color-bg");
  const subtle = v("--lj-color-bg-subtle");
  const bgMuted = v("--lj-color-bg-muted");
  const border = v("--lj-color-border-strong"); // 3:1 以上（WCAG 1.4.11）
  const primary = v("--lj-color-primary");
  const primarySubtle = v("--lj-color-primary-subtle");

  // 円グラフなどの系列色（--lj-chart-1〜12。白い文字 4.5:1 以上・白地 3:1 以上）
  const series = {};
  for (let i = 1; i <= 12; i++) series[`pie${i}`] = v(`--lj-chart-${i}`);

  // 日本語のラベルが 7〜8 字で折り返されないよう、既定（120px）より広げる
  const wrap = { wrappingWidth: 200 };

  window.mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    theme: "base",
    fontFamily: v("--lj-font-sans"),
    flowchart: wrap,
    state: wrap,
    class: wrap,
    // ガントチャート: 既定の 11px では小さすぎるため本文と同じ 16px にし、バーも高くする。
    // 目盛りの文字は CSS で 14px に広げるので、重ならないよう日付を短くする（図の axisFormat が優先）
    gantt: { fontSize: 16, sectionFontSize: 16, barHeight: 32, barGap: 8, leftPadding: 120, axisFormat: "%m/%d" },
    themeVariables: {
      fontFamily: v("--lj-font-sans"),
      fontSize: "16px",
      background: bg,
      textColor: text,
      titleColor: text,
      // 図形: 淡いアクセントの塗り + 濃いアクセントの枠線
      primaryColor: primarySubtle,
      primaryTextColor: text,
      primaryBorderColor: primary,
      secondaryColor: bgMuted,
      secondaryTextColor: text,
      secondaryBorderColor: border,
      tertiaryColor: subtle,
      tertiaryTextColor: text,
      tertiaryBorderColor: border,
      // 線と矢印は本文の補足色（白地 5.9:1）
      lineColor: muted,
      // グループ・ラベル・注記
      clusterBkg: subtle,
      clusterBorder: border,
      edgeLabelBackground: bg,
      noteBkgColor: subtle,
      noteTextColor: text,
      noteBorderColor: border,
      // シーケンス図
      actorBkg: primarySubtle,
      actorBorder: primary,
      actorTextColor: text,
      signalColor: text,
      signalTextColor: text,
      labelBoxBkgColor: subtle,
      labelBoxBorderColor: border,
      labelTextColor: text,
      loopTextColor: text,
      activationBkgColor: bgMuted,
      activationBorderColor: border,
      // 円グラフ: 濃い系列色に白い文字。扇形の境目は背景色の線で分ける
      ...series,
      pieOpacity: 1,
      pieStrokeColor: bg,
      pieOuterStrokeColor: bg,
      pieSectionTextColor: bg,
      pieTitleTextColor: text,
      pieLegendTextColor: text,
      // ガントチャート: 状態は色に加えて枠線の形でも区別する（main.css: 完了は破線、重要は太線）
      taskBkgColor: primarySubtle,
      taskBorderColor: primary,
      taskTextColor: text,
      taskTextOutsideColor: text,
      taskTextDarkColor: text,
      activeTaskBkgColor: v("--indigo-5"),
      activeTaskBorderColor: primary,
      doneTaskBkgColor: bgMuted,
      doneTaskBorderColor: border,
      critBkgColor: v("--red-3"),
      critBorderColor: v("--lj-color-error"),
      critTextColor: text,
      todayLineColor: v("--lj-color-error"),
      vertLineColor: primary,
      gridColor: v("--lj-color-border"),
      sectionBkgColor: subtle,
      altSectionBkgColor: bg,
      sectionBkgColor2: subtle,
      excludeBkgColor: bgMuted,
    },
  });

  // 描画すると中身が SVG に置き換わるので、先にソースを控えておく
  const sources = new Map(blocks.map((pre) => [pre, pre.textContent]));

  // 図のアクセシブルな名前と、テキストで読める代わりの内容を用意する
  const describe = (pre, svg) => {
    const figure = pre.closest("figure");
    const label = figure?.dataset.label || "";
    if (svg.classList.contains("mermaid-error")) {
      // 構文エラーの図は画像として扱われ、エラーの内容が読み上げられないため、文字列を名前にする
      svg.setAttribute("aria-label", [label, svg.textContent.trim()].filter(Boolean).join(": "));
    } else if (!svg.hasAttribute("aria-labelledby") && !svg.hasAttribute("aria-label")) {
      // accTitle がなければ、キャプションを名前にする（なければ「図」）
      const caption = figure?.querySelector("figcaption");
      if (caption) {
        caption.id ||= `${svg.id}-caption`;
        svg.setAttribute("aria-labelledby", caption.id);
      } else if (label) {
        svg.setAttribute("aria-label", label);
      }
    }
    // 図の下に、ソースを読める折りたたみを置く（スクリーンリーダーの利用者や、図を読み取りにくい人向け）
    if (!figure?.dataset.sourceLabel) return;
    const details = document.createElement("details");
    details.className = "accordion diagram-source";
    const summary = document.createElement("summary");
    summary.className = "accordion__summary";
    summary.textContent = figure.dataset.sourceLabel;
    const body = document.createElement("div");
    body.className = "accordion__body";
    const code = document.createElement("pre");
    code.textContent = sources.get(pre);
    body.append(code);
    details.append(summary, body);
    figure.after(details);
  };

  // 日本語の Web フォントを読み込んでから描画する（先に描くと文字の幅を測り違え、ラベルが切れる）
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  fontsReady
    .then(() => window.mermaid.run({ nodes: blocks, suppressErrors: true }))
    .then(() => {
      for (const pre of blocks) {
        const svg = pre.querySelector("svg");
        if (!svg) continue;
        describe(pre, svg);
        // 縮小しない（文字を 16px のまま保つ）。幅に収まらない図は横にスクロールさせる
        if (svg.viewBox.baseVal) svg.style.minWidth = `${svg.viewBox.baseVal.width}px`;
        // はみ出すときだけキーボードでもスクロールできるようにする（表と同じ扱い）
        if (pre.scrollWidth > pre.clientWidth) pre.tabIndex = 0;
      }
    });
})();
