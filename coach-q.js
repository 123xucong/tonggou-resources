/* 教练题库 · 阅读逐题分析 渲染 */
(function () {
  "use strict";
  var DATA = window.COACHQ || [];
  var STATS = window.COACHQ_STATS || { total: 0, done: 0 };

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  function enOnly(s) { var t = String(s || ""); var i = t.search(/[\u4e00-\u9fff]/); return (i >= 0 ? t.slice(0, i) : t).trim(); }
  function idxOf(letter) { return "ABCD".indexOf(letter); }

  var state = { year: null, id: null };
  var main = document.getElementById("jqMain");

  function byYear(y) { return DATA.filter(function (p) { return p.y === y; }); }

  function renderYears() {
    var years = [];
    DATA.forEach(function (p) { if (years.indexOf(p.y) < 0) years.push(p.y); });
    years.sort(function (a, b) { return b - a; });
    document.getElementById("jqYears").innerHTML = years.map(function (y) {
      return '<button type="button" class="jq-year-chip' + (y === state.year ? " on" : "") + '" data-y="' + y + '">' + y + "</button>";
    }).join("");
  }
  function renderSets() {
    var list = byYear(state.year);
    var groups = {};
    list.forEach(function (p) { (groups[p.m] = groups[p.m] || []).push(p); });
    var months = Object.keys(groups).sort().reverse();
    document.getElementById("jqSets").innerHTML = months.map(function (m) {
      return '<div class="jq-sess"><div class="jq-sess-t">' + state.year + " 年 " + m + " 月</div><div class=\"jq-set-row\">" +
        groups[m].sort(function (a, b) { return a.s - b.s; }).map(function (p) {
          return '<button type="button" class="jq-set' + (p.id === state.id ? " on" : "") + '" data-id="' + p.id + '">第' + p.s + "套</button>";
        }).join("") + "</div></div>";
    }).join("");
  }

  function qHTML(q) {
    var ansIdx = idxOf(q.ans);
    var opts = q.opts.map(function (o, i) {
      var ok = i === ansIdx;
      return '<li class="' + (ok ? "ok" : "") + '"><b>' + "ABCD"[i] + "</b>" + esc(o) + "</li>";
    }).join("");
    var a = q.a || null;
    var an = "";
    if (a) {
      an = '<div class="jq-an">' +
        '<div class="jq-row"><span class="jq-k">定位句</span><p class="jq-loc">' + esc(enOnly(a.loc || q.loc)) + "</p></div>" +
        '<div class="jq-row"><span class="jq-k">正确答案为什么对</span><p>' + esc(a.why || "") + "</p></div>" +
        '<div class="jq-row"><span class="jq-k">错项速判</span><div class="jq-wrong">' +
          "ABCD".split("").filter(function (L) { return a.wrong && a.wrong[L]; }).map(function (L) {
            return '<div><b>' + L + "</b>" + esc(a.wrong[L]) + "</div>";
          }).join("") + "</div></div>" +
        '<div class="jq-row"><span class="jq-k">三步套路</span><div class="jq-steps">' +
          (a.steps || []).map(function (s) { return '<span class="jq-step">' + esc(s) + "</span>"; }).join("") + "</div></div>" +
        "</div>";
    } else {
      an = '<div class="jq-an"><div class="jq-row"><span class="jq-k">定位句</span><p class="jq-loc">' + esc(enOnly(q.loc)) + "</p></div>" +
        '<div class="jq-empty">逐题分析待生成（题干 / 选项 / 答案已收录）。</div></div>';
    }
    return '<div class="jq-q">' +
      '<div class="jq-qh"><span class="jq-n">' + q.n + '</span><span class="jq-type">' + esc(q.type || "阅读题") + "</span></div>" +
      '<p class="jq-stem">' + esc(q.stem) + "</p>" +
      '<ul class="jq-opts">' + opts + "</ul>" + an + "</div>";
  }

  function renderPaper(id) {
    var p = DATA.filter(function (x) { return x.id === id; })[0];
    if (!p) { main.innerHTML = '<div class="jq-empty">没找到这套。</div>'; return; }
    state.id = p.id; state.year = p.y;
    renderYears(); renderSets();
    var n = 0, a = 0;
    p.parts.forEach(function (part) { part.qs.forEach(function (q) { n++; if (q.a) a++; }); });
    main.innerHTML =
      '<div class="jq-head">' +
        '<p class="kicker">CET-4 · ' + p.y + "." + p.m + " · 第 " + p.s + " 套</p>" +
        "<h2>" + p.y + " 年 " + p.m + " 月 · 第 " + p.s + " 套</h2>" +
        '<p class="jq-sub">仔细阅读 · ' + n + " 题</p>" +
        '<div class="jq-progress"><span class="jq-pill">已分析 <b>' + a + "</b> 题</span>" +
        '<span class="jq-pill">答案速查 <b>' + p.parts.map(function (part) { return part.qs.map(function (q) { return q.n + q.ans; }).join(" "); }).join(" / ") + "</b></span></div>" +
      "</div>" +
      p.parts.map(function (part) {
        var from = part.qs[0].n, to = part.qs[part.qs.length - 1].n;
        return '<section class="jq-part"><h3>' + esc(part.label) + " · " + from + "–" + to + " 题</h3>" +
          part.qs.map(qHTML).join("") + "</section>";
      }).join("");
  }

  function init() {
    if (!DATA.length) { main.innerHTML = '<div class="jq-empty">数据还没生成。</div>'; return; }
    var t = document.getElementById("jqTotal"); if (t) t.textContent = String(STATS.total);
    var d = document.getElementById("jqDone"); if (d) d.textContent = String(STATS.done);
    var hash = (location.hash || "").replace(/^#/, "");
    var start = DATA.filter(function (p) { return p.id === hash; })[0] || DATA[0];
    state.year = start.y; state.id = start.id;
    renderPaper(start.id);
    document.getElementById("jqYears").addEventListener("click", function (e) {
      var b = e.target.closest("[data-y]"); if (!b) return;
      state.year = Number(b.getAttribute("data-y"));
      var first = byYear(state.year)[0];
      if (first) { renderPaper(first.id); location.hash = first.id; }
    });
    document.getElementById("jqSets").addEventListener("click", function (e) {
      var b = e.target.closest("[data-id]"); if (!b) return;
      renderPaper(b.getAttribute("data-id"));
      location.hash = b.getAttribute("data-id");
    });
    window.addEventListener("hashchange", function () {
      var id = (location.hash || "").replace(/^#/, "");
      if (id && DATA.some(function (p) { return p.id === id; })) renderPaper(id);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
