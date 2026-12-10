/* 整篇精讲 · 76 套 Passage One / Passage Two 渲染 */
(function () {
  "use strict";
  var DATA = window.JJ_PAPERS || [];
  var STATS = window.JJ_STATS || { total: 0, done: 0 };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  function enOnly(s) { var t = String(s || ""); var i = t.search(/[\u4e00-\u9fff]/); return (i >= 0 ? t.slice(0, i) : t).trim(); }

  var state = { year: null, id: null, sec: "p1" };
  var main = document.getElementById("jjMain");

  function byYear(y) { return DATA.filter(function (p) { return p.y === y; }); }
  function renderYears() {
    var years = [];
    DATA.forEach(function (p) { if (years.indexOf(p.y) < 0) years.push(p.y); });
    years.sort(function (a, b) { return b - a; });
    document.getElementById("jjYears").innerHTML = years.map(function (y) {
      return '<button type="button" class="jq-year-chip' + (y === state.year ? " on" : "") + '" data-y="' + y + '">' + y + "</button>";
    }).join("");
  }
  function renderSets() {
    var list = byYear(state.year), groups = {};
    list.forEach(function (p) { (groups[p.m] = groups[p.m] || []).push(p); });
    var months = Object.keys(groups).sort().reverse();
    document.getElementById("jjSets").innerHTML = months.map(function (m) {
      return '<div class="jq-sess"><div class="jq-sess-t">' + state.year + " 年 " + m + " 月</div><div class=\"jq-set-row\">" +
        groups[m].sort(function (a, b) { return a.s - b.s; }).map(function (p) {
          return '<button type="button" class="jq-set' + (p.id === state.id ? " on" : "") + '" data-id="' + p.id + '">第' + p.s + "套</button>";
        }).join("") + "</div></div>";
    }).join("");
  }

  function overviewHTML(o) {
    if (!o) return '<div class="jj-pending">总览待生成。</div>';
    return '<table class="pp-table jj-overview"><tbody>' +
      '<tr><td class="w">文章题材</td><td>' + esc(o.topic) + "</td></tr>" +
      '<tr><td class="w">文章主旨</td><td>' + esc(o.gist) + "</td></tr>" +
      '<tr><td class="w">段落结构</td><td>' + esc(o.structure) + "</td></tr>" +
      '<tr><td class="w">主要考点</td><td>' + esc(o.points) + "</td></tr>" +
      '<tr><td class="w">高频同义替换</td><td>' + esc(o.syn) + "</td></tr>" +
      "</tbody></table>";
  }

  function sentenceHTML(i, s) {
    if (s.pending) {
      return '<div class="jj-sent"><h4>第 ' + (i + 1) + " 句</h4>" +
        '<table class="pp-table"><tbody><tr><td class="w">原句</td><td>' + esc(s.en) + "</td></tr></tbody></table>" +
        '<div class="jj-pending">逐句精讲待生成。</div></div>';
    }
    var rows = [
      ["原句", s.en], ["单词层", s.words], ["谓语动词", s.pred], ["句子主干", s.main],
      ["修饰/从句/非谓语", s.mods], ["句型转换", s.conv], ["主干翻译", s.trans],
      ["同义替换", s.syn], ["生活类比", s.analogy], ["阅读情境", s.scene]
    ];
    var no = (window.RHYME ? RHYME.classify([s.pred, s.main, s.mods, s.conv].join(" ")) : 0);
    return '<div class="jj-sent">' + (no ? RHYME.chip(no) : "") + "<h4>第 " + (i + 1) + " 句</h4><table class=\"pp-table\"><tbody>" +
      rows.map(function (r) { return '<tr><td class="w">' + r[0] + "</td><td>" + esc(r[1]) + "</td></tr>"; }).join("") +
      "</tbody></table></div>";
  }

  function questionHTML(q) {
    var a = q.a;
    if (!a) {
      return '<tr><td class="w">' + q.n + "</td><td>" + esc(q.type) + "</td><td colspan=\"4\">逐题解析待生成（题干/选项/答案已收录）。</td></tr>";
    }
    var wrong = "ABCD".split("").filter(function (L) { return a.wrong && a.wrong[L]; })
      .map(function (L) { return L + " " + a.wrong[L]; }).join("；");
    return '<tr><td class="w">' + q.n + "</td><td>" + esc(q.type) + "</td><td>" + esc(enOnly(a.loc || "")) +
      "</td><td>" + esc(a.why || "") + "</td><td>" + esc(wrong) + "</td><td>" + esc((a.steps || []).join(" / ")) + "</td></tr>";
  }

  function secSwitch(p) {
    return '<div class="jq-sec-switch">' +
      '<button type="button" class="jq-sec-btn' + (state.sec === "p1" ? " on" : "") + '" data-sec="p1">Passage One</button>' +
      '<button type="button" class="jq-sec-btn' + (state.sec === "p2" ? " on" : "") + '" data-sec="p2">Passage Two</button>' +
      "</div>";
  }

  function renderPaper(id) {
    var p = DATA.filter(function (x) { return x.id === id; })[0];
    if (!p) { main.innerHTML = '<div class="jj-pending">没找到这套。</div>'; return; }
    state.id = p.id; state.year = p.y;
    renderYears(); renderSets();
    var sec = state.sec === "p2" ? p.p2 : null;
    var data = sec || p;
    var label = state.sec === "p2" ? "Passage Two" : "Passage One";
    var head = '<div class="jq-head"><p class="kicker">整篇精讲 · ' + p.y + "." + p.m + " · 第 " + p.s + " 套</p>" +
      "<h2>" + p.y + " 年 " + p.m + " 月 · 第 " + p.s + " 套</h2>" +
      secSwitch(p);
    if (!data || data.missing) {
      main.innerHTML = head + '<p class="jq-sub">' + label + "</p></div>" +
        '<div class="jj-pending">这套原站没有 ' + label + " 页面，暂缺原文与精讲。</div>";
      return;
    }
    var total = 0, done = 0;
    data.paras.forEach(function (par) { par.sentences.forEach(function (s) { total++; if (!s.pending) done++; }); });
    var qs = (state.sec === "p1" && p.questions) ? p.questions : [];
    main.innerHTML = head +
      '<p class="jq-sub">' + label + " · " + total + " 句</p>" +
      '<div class="jq-progress"><span class="jq-pill">已精讲 <b>' + done + "</b> 句</span>" +
      (data.sharedWith ? '<span class="jq-pill">与 ' + esc(data.sharedWith) + " 共用同一篇</span>" : "") + "</div></div>" +
      '<section class="jj-part"><h3>总览</h3>' + overviewHTML(data.overview) + "</section>" +
      data.paras.map(function (par) {
        return '<section class="jj-part"><h3>P' + par.n + "</h3>" + par.sentences.map(function (s, i) { return sentenceHTML(i, s); }).join("") + "</section>";
      }).join("") +
      (qs.length ? '<section class="jj-part"><h3>题目解析（46–50）</h3><table class="pp-table"><thead><tr><th>题号</th><th>题型</th><th>答案依据句</th><th>正确项为什么对</th><th>干扰项</th><th>三步</th></tr></thead><tbody>' +
        qs.map(questionHTML).join("") + "</tbody></table></section>" : "");
  }

  function init() {
    if (!DATA.length) { main.innerHTML = '<div class="jj-pending">数据还没生成。</div>'; return; }
    var t = document.getElementById("jjTotal"); if (t) t.textContent = String(STATS.total);
    var d = document.getElementById("jjDone"); if (d) d.textContent = String(STATS.done);
    var n = document.getElementById("jjPapers"); if (n) n.textContent = String(DATA.length);
    var hashRaw = (location.hash || "").replace(/^#/, "");
    var hparts = hashRaw.split("!");
    if (hparts[1] === "p2") state.sec = "p2";
    var hash = hparts[0];
    var start = DATA.filter(function (p) { return p.id === hash; })[0] || DATA[0];
    state.year = start.y; state.id = start.id;
    renderPaper(start.id);
    document.getElementById("jjYears").addEventListener("click", function (e) {
      var b = e.target.closest("[data-y]"); if (!b) return;
      state.year = Number(b.getAttribute("data-y"));
      var first = byYear(state.year)[0];
      if (first) { renderPaper(first.id); location.hash = first.id; }
    });
    document.getElementById("jjSets").addEventListener("click", function (e) {
      var b = e.target.closest("[data-id]"); if (!b) return;
      renderPaper(b.getAttribute("data-id"));
      location.hash = b.getAttribute("data-id");
    });
    main.addEventListener("click", function (e) {
      var b = e.target.closest("[data-sec]"); if (!b) return;
      state.sec = b.getAttribute("data-sec");
      renderPaper(state.id);
    });
    window.addEventListener("hashchange", function () {
      var id = (location.hash || "").replace(/^#/, "");
      if (id && DATA.some(function (p) { return p.id === id; })) renderPaper(id);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
