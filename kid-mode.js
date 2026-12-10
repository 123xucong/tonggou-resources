/* 全站「小朋友模式」入口：任何页面右下角都能打开拆句/拆词/题型地图 */
(function () {
  "use strict";
  if (window.__KIDMODE__) return;
  window.__KIDMODE__ = 1;
  var links = [
    ["grammar-first.html", "语法 · 第一性原理（三块积木）"],
    ["grammar-rhyme.html", "语法 · 12 句口诀看试卷"],
    ["grammar-papers.html", "语法 · 全题型逐套分析"],
    ["components.html", "语法 · 逐句成分总表"],
    ["fruit.html", "语法 · 水果版成分（为什么）"],
    ["sentence.html", "方法 · 九个成分 + 五种句型"],
    ["ci-kids.html", "词汇 · 拆词 + 拆句"],
    ["cook.html", "词汇 · 煮菜版（词根食材）"],
    ["coach-vocab.html", "词汇 · 类比记忆教练"],
    ["quiz-cook.html", "刷题 · 煮菜版词汇答题"],
    ["quiz-juzi.html", "刷题 · 主干四选一"],
    ["quiz-struct.html", "刷题 · 结构类型四选一"],
    ["quiz-papers.html", "刷题 · 试卷题型答题"],
    ["method-3lens.html", "方法 · 三看解题（词性/搭配/上下文）"],
    ["butcher.html", "方法 · 庖丁解牛（水果刀法）"],
    ["causal.html", "语法 · 因果逻辑（谁导致谁）"],
    ["story-campus.html", "词汇 · 故事（答辩前的那一周）"],
    ["quiz-affix.html", "刷题 · 构词拆解答题"],
    ["scene.html", "刷题 · 情景词汇答题"],
    ["engine.html", "拆解 · 三明治引擎（自动选题）"],
    ["apply.html", "应用 · 词汇落进作文与各题型"],
    ["essence.html", "方法 · 最本质结构（小朋友版）"],
    ["svo.html", "方法 · 只用主谓宾"],
    ["svo-types.html", "方法 · 全题型主谓宾"],
    ["essence-types.html", "方法 · 全题型本质结构"],
    ["papers-essence.html", "试卷 · 76 套每题型一句"],
    ["words-essence.html", "词汇 · 试卷里的所有词"],
    ["wordnet.html", "词网 · 中心词 use（自主生成）"],
    ["wordnet-full.html", "词网 · 4549 全量索引"],
    ["topics.html", "作文 · 主题 + 万能框架"],
    ["template.html", "作文 · 万能模板（三段）"]
    ["juzi-kids.html", "阅读 · P1/P2 逐句"],
    ["juzi-types.html", "翻译/写作 · 逐句"],
    ["types.html", "六种题型地图"],
    ["cloze.html", "选词填空 · 成分 + 类比"],
    ["cloze-all.html", "选词填空 · 76 套逐空"],
    ["cloze-full.html", "选词填空 · 全文逐句"],
    ["kids.html", "76 套 · 一套一句"],
    ["plan.html", "整卷 · 125 分钟方案"]
  ];
  var css = document.createElement("style");
  css.textContent =
    "#kidFab{position:fixed;right:18px;bottom:18px;z-index:9998;border:1px solid #a8291d;background:#161310;color:#f4f0e7;padding:10px 14px;border-radius:999px;font:12px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;cursor:pointer;box-shadow:0 6px 20px rgba(22,19,16,.28)}" +
    "#kidFab:hover{background:#a8291d}" +
    "#kidPanel{position:fixed;right:18px;bottom:66px;z-index:9999;width:min(320px,calc(100vw - 36px));background:#faf7f0;border:1px solid #ddd4c3;border-radius:4px;box-shadow:0 10px 30px rgba(22,19,16,.22);padding:12px;display:none}" +
    "#kidPanel.on{display:block}" +
    "#kidPanel h4{margin:0 0 8px;font:600 13px/1.4 Georgia,serif;color:#161310}" +
    "#kidPanel a{display:block;padding:8px 10px;border-radius:3px;color:#161310;text-decoration:none;font:13px/1.5 system-ui,sans-serif}" +
    "#kidPanel a:hover{background:#efe9dc;color:#a8291d}" +
    "#kidPanel .hint{font:11px/1.6 ui-monospace,monospace;color:#8a8172;margin-top:6px}";
  document.head.appendChild(css);
  var fab = document.createElement("button");
  fab.id = "kidFab";
  fab.type = "button";
  fab.textContent = "小朋友模式";
  var panel = document.createElement("div");
  panel.id = "kidPanel";
  panel.innerHTML = "<h4>用小朋友视角学</h4>" + links.map(function (l) {
    return '<a href="' + l[0] + '">' + l[1] + "</a>";
  }).join("") + '<div class="hint">主干 + 贴纸 + 生活类比</div>';
  document.body.appendChild(panel);
  document.body.appendChild(fab);
  fab.addEventListener("click", function (e) {
    e.stopPropagation();
    panel.classList.toggle("on");
  });
  document.addEventListener("click", function (e) {
    if (!panel.contains(e.target) && e.target !== fab) panel.classList.remove("on");
  });
})();
