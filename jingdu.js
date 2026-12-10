/* 同构四六级 · 全部 76 套「小朋友版精读」渲染
   数据：window.JD_PAPERS（由 build-jingdu.cjs 生成）
*/
(function () {
  "use strict";

  var DATA = window.JD_PAPERS || [];
  var TYPE = {
    A: { name: "选词填空", tip: "先看空格缺什么词性：冠词 / 形容词后是名词，情态动词后是动词原形。", kid: "这是拼图：先看空格缺什么形状（名字 / 动作 / 样子），再从 15 个词里挑。" },
    B: { name: "长篇匹配", tip: "圈住谁 / 哪里 / 数字，再去每段开头结尾找同一个人。", kid: "这是找朋友：先在题干里圈出「谁、哪里、数字」，再去每段开头结尾找同一个人。" },
    C: { name: "仔细阅读 1", tip: "用五槽位比对选项；答案常是原文的「换一种说法」。", kid: "这是找不同：正确答案常常换个说法，不是原话。" },
    D: { name: "仔细阅读 2", tip: "注意 Some / may / it seems 这类留余地的词，别选太绝对。", kid: "这是找不同：看到 all / never / must 这种太绝对的词，先打个问号。" }
  };

  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  function splitZh(s) { return String(s || "").replace(/\s+/g, "").split(/(?<=[。！？])/).filter(Boolean); }
  function splitEn(s) { return String(s || "").split(/(?<=[.!?])\s+/).map(function (x) { return x.trim(); }).filter(Boolean); }

  var state = { year: 2026, id: null };
  var main = document.getElementById("jdMain");

  function byYear(y) { return DATA.filter(function (p) { return p.y === y; }); }

  function renderYears() {
    var years = [];
    DATA.forEach(function (p) { if (years.indexOf(p.y) < 0) years.push(p.y); });
    years.sort(function (a, b) { return b - a; });
    document.getElementById("jdYears").innerHTML = years.map(function (y) {
      return '<button type="button" class="jd-year-chip' + (y === state.year ? " on" : "") + '" data-y="' + y + '">' + y + "</button>";
    }).join("");
  }

  function renderSets() {
    var list = byYear(state.year);
    var groups = {};
    list.forEach(function (p) { (groups[p.m] = groups[p.m] || []).push(p); });
    var months = Object.keys(groups).sort().reverse();
    document.getElementById("jdSets").innerHTML = months.map(function (m) {
      return '<div class="jd-sess"><div class="jd-sess-t">' + state.year + " 年 " + m + " 月</div><div class=\"jd-set-row\">" +
        groups[m].sort(function (a, b) { return a.s - b.s; }).map(function (p) {
          return '<button type="button" class="jd-set' + (p.id === state.id ? " on" : "") + '" data-id="' + p.id + '">第' + p.s + "套</button>";
        }).join("") + "</div></div>";
    }).join("");
  }

  function promptInfo(prompt) {
    var s = String(prompt || "").toLowerCase();
    if (/letter|e-mail|email|reply to|write to|write a letter/.test(s)) {
      return { t: "写一封信：说清一件事", k: "这题让你写一封信——先说目的，再讲两点，最后客气收尾。", f: ["称呼", "目的", "要点 1", "要点 2", "结尾"] };
    }
    if (/chart|graph|figure|diagram|table|pie/.test(s)) {
      return { t: "看图说话：先描述，再解释", k: "这题给你一张图——先描述变化，再找原因，最后下结论。", f: ["描述趋势", "找原因", "结论"] };
    }
    if (/recommend|recommending|book club|introduce a book/.test(s)) {
      return { t: "推荐一样东西，说清为什么", k: "这题让你推荐——它是什么、为什么好、推荐给谁。", f: ["是什么", "为什么好", "推荐给谁"] };
    }
    if (/notice|announcement/.test(s)) {
      return { t: "写一则通知：时间、地点、事情", k: "这题让你写通知——时间、地点、事情、要求，四样别漏。", f: ["标题", "时间地点", "内容", "要求"] };
    }
    if (/proposal|should|whether|opinion|think of|comment|agree|disagree/.test(s)) {
      return { t: "有人提议，让你说「好不好、做不做得到」", k: "这题在问你「这个提议好不好、做不做得到」——先站队，再给两个理由，最后让一步。", f: ["站队", "理由 1", "理由 2", "让一步", "结论"] };
    }
    return { t: "给你一个话题，说说你的看法", k: "这题让你谈看法——先亮观点，再给理由，最后收个尾。", f: ["观点", "理由 1", "理由 2", "结论"] };
  }

  function essayHTML(p) {
    if (!p.essay) return '<div class="jd-empty">这篇范文还没写，先照着下面的骨架自己试一遍。</div>';
    var words = p.essay.trim().split(/\s+/).length;
    return '<div class="essay"><span class="e-k">范文（原创，约 ' + words + ' 词）</span>' + esc(p.essay) + "</div>";
  }

  function articleHTML(a) {
    if (!a) return "";
    var t = TYPE[a.k] || { name: "阅读", tip: "", kid: "" };
    var labels = (a.labels || []).map(function (it) {
      return '<div class="pmap-item"><b>P' + it.n + "</b><span>" + esc(it.label) + "</span></div>";
    }).join("");
    return '<div class="room">' +
      '<span class="art-no">' + a.k + " · " + t.name + " · " + (a.words ? a.words + " 词 · " : "") + a.paras + " 段</span>" +
      '<h3 class="art-title">' + esc(a.title) + "</h3>" +
      (labels ? '<div class="pmap">' + labels + "</div>" : "") +
      (t.kid ? '<p class="mind kid-only"><b>小朋友说：</b>' + t.kid + "</p>" : "") +
      (t.tip ? '<div class="sample"><span class="s-k">读法</span><span class="s-zh">' + t.tip + "</span></div>" : "") +
      "</div>";
  }

  function transHTML(p) {
    var zh = splitZh(p.zh);
    var en = splitEn(p.en || "");
    if (!zh.length) return '<div class="jd-empty">这套的翻译原文没抓到。</div>';
    var rows = [];
    var n = Math.max(zh.length, en.length);
    for (var i = 0; i < n; i++) {
      rows.push('<div class="sent"><p class="s-zh">' + (i + 1) + ". " + esc(zh[i] || "") + "</p>" +
        (en[i] ? '<p class="s-en">' + esc(en[i]) + "</p>" : "") + "</div>");
    }
    return '<div class="zh-src"><span class="z-k">题目原文</span>' + esc(p.zh) + "</div>" +
      '<div class="sent-list">' + rows.join("") + "</div>" +
      '<p class="mind kid-only"><b>小朋友说：</b>一句一句来：先找「谁」，再找「做什么」，最后看「对谁 / 结果」。短一点、准一点，比长句更稳。</p>';
  }

  function genericReading() {
    var kinds = ["A", "B", "C", "D"];
    return '<div class="jd-empty">这套的段落地图未收录，下面先按题型读法走一遍。</div>' + kinds.map(function (k) {
      var t = TYPE[k];
      return '<div class="room"><span class="art-no">' + k + " · " + t.name + " · 结构通用</span>" +
        '<h3 class="art-title">' + t.name + "</h3>" +
        '<p class="mind kid-only"><b>小朋友说：</b>' + t.kid + "</p>" +
        '<div class="sample"><span class="s-k">读法</span><span class="s-zh">' + t.tip + "</span></div></div>";
    }).join("");
  }

  function renderPaper(id) {
    var p = DATA.filter(function (x) { return x.id === id; })[0];
    if (!p) { main.innerHTML = '<div class="jd-empty">没找到这套。</div>'; return; }
    state.id = p.id; state.year = p.y;
    renderYears(); renderSets();
    var info = promptInfo(p.prompt);
    main.innerHTML =
      '<div class="jd-paper-head">' +
        '<p class="kicker">CET-4 · ' + p.y + "." + p.m + " · 第 " + p.s + " 套</p>" +
        "<h2>" + p.y + " 年 " + p.m + " 月 · 第 " + p.s + " 套</h2>" +
        '<p class="jd-sub">写作 · 听力 · 阅读 · 翻译</p>' +
        '<div class="coach-actions"><button type="button" class="btn ghost" id="jdCoachBtn">用教练分析这一套 →</button></div>' +
      "</div>" +

      '<section class="jd-sec"><h3><span class="n">①</span> 写作：' + esc(info.t) + "</h3>" +
        '<div class="sample"><span class="s-k">题目（短引）</span><span class="s-en">' + esc(p.prompt) + "</span>" +
        '<span class="s-zh">小朋友版：' + esc(info.k) + "</span></div>" +
        essayHTML(p) +
        '<div class="formula">' + info.f.map(function (x, i) {
          return (i ? '<span class="plus">→</span>' : "") + '<span class="brick' + (i === 0 ? " hot" : "") + '">' + esc(x) + "</span>";
        }).join("") + "</div>" +
      "</section>" +

      '<section class="jd-sec"><h3><span class="n">②</span> 听力：躲在门后偷听大人说话</h3>' +
        '<div class="sample"><span class="s-k">结构</span><span class="s-zh">3 篇短篇新闻（7 题）+ 2 段长对话（8 题）+ 3 篇听力篇章（10 题）——像听 8 段大人说话，只说一遍。</span></div>' +
        '<p class="mind kid-only"><b>小朋友说：</b>听到「但是 / 其实 / 所以 / 你应该」就竖起耳朵；数字题要算，否定题反着听。</p>' +
      "</section>" +

      '<section class="jd-sec"><h3><span class="n">③</span> 阅读：四篇文章，四张地图</h3>' +
        (p.articles && p.articles.length
          ? (p.articles.length < 4 ? '<div class="jd-empty">这套只收录了 ' + p.articles.length + ' 篇的段落地图，其余按题型读法走。</div>' : "") + p.articles.map(articleHTML).join("")
          : genericReading()) +
      "</section>" +

      '<section class="jd-sec"><h3><span class="n">④</span> 翻译：先拆句，再摆积木</h3>' + transHTML(p) + "</section>" +

      '<section class="jd-sec"><h3><span class="n">⑤</span> 复盘：这套在练什么</h3>' +
        '<div class="recap">' +
          '<div class="recap-item"><b>写作：站队 + 让步</b><span>先说「我站哪边」，再给两个理由，最后让一步。</span></div>' +
          '<div class="recap-item"><b>阅读：先看地图</b><span>每段先看小标题，知道这一段在干什么，再回去找答案。</span></div>' +
          '<div class="recap-item"><b>翻译：短句准确</b><span>拆成小块，一块块摆；短而准，比长而花更好。</span></div>' +
        "</div>" +
      "</section>";

    var cb = document.getElementById("jdCoachBtn");
    if (cb) cb.onclick = function () { if (window.fillCoachFromPaper) window.fillCoachFromPaper(p); };
  }

  function init() {
    if (!DATA.length) { main.innerHTML = '<div class="jd-empty">数据还没生成。</div>'; return; }
    var hash = (location.hash || "").replace(/^#/, "");
    var start = DATA.filter(function (p) { return p.id === hash; })[0] || DATA[0];
    state.year = start.y; state.id = start.id;
    renderPaper(start.id);

    document.getElementById("jdYears").addEventListener("click", function (e) {
      var b = e.target.closest("[data-y]"); if (!b) return;
      state.year = Number(b.getAttribute("data-y"));
      var first = byYear(state.year)[0];
      if (first) { renderPaper(first.id); location.hash = first.id; }
    });
    document.getElementById("jdSets").addEventListener("click", function (e) {
      var b = e.target.closest("[data-id]"); if (!b) return;
      renderPaper(b.getAttribute("data-id"));
      location.hash = b.getAttribute("data-id");
    });
    window.addEventListener("hashchange", function () {
      var id = (location.hash || "").replace(/^#/, "");
      if (id && DATA.some(function (p) { return p.id === id; })) renderPaper(id);
    });
    var c = document.getElementById("jdCount");
    if (c) c.textContent = String(DATA.length);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
