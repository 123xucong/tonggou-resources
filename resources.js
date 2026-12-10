/* ===========================================================
   同构四六级 · 四级资源导航
   数据：2015–2026 全部四级真题整卷（76 套）+ 权威来源 + 站内工具。
   外链只导航不转载；真题版权归原机构。
   =========================================================== */

(function () {
  "use strict";

  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  /* 真题整卷：来源「懒笔记」2015–2026 共 76 套。
     SPEC = [年份, [[月, [套号...]], ...]] */
  var PAPER_BASE = "https://english-exam.lazynote.cn/cet4/paper/";
  var SPEC = [
    [2026, [["06", [1, 2, 3]]]],
    [2025, [["12", [1, 2, 3]], ["06", [1, 2, 3]]]],
    [2024, [["12", [1, 2, 3]], ["06", [1, 2, 3]]]],
    [2023, [["12", [1, 2, 3]], ["06", [1, 2, 3]], ["03", [1, 2, 3]]]],
    [2022, [["12", [1, 2, 3]], ["09", [1, 2, 3]], ["06", [1, 2, 3]]]],
    [2021, [["12", [1, 2, 3]], ["06", [1, 2, 3]]]],
    [2020, [["12", [1, 2, 3]], ["09", [1, 2, 3]], ["07", [1]]]],
    [2019, [["12", [1, 2, 3]], ["06", [1, 2, 3]]]],
    [2018, [["12", [1, 2, 3]], ["06", [1, 2, 3]]]],
    [2017, [["12", [1, 2, 3]], ["06", [1, 2, 3]]]],
    [2016, [["12", [1, 2, 3]], ["06", [1, 2, 3]]]],
    [2015, [["12", [1, 2, 3]], ["06", [1, 2, 3]]]]
  ];

  var totalSets = 0;
  SPEC.forEach(function (y) {
    y[1].forEach(function (s) { totalSets += s[1].length; });
  });

  /* 其他权威来源（已核验可访问） */
  var SOURCES = [
    { k: "真题·总入口", name: "懒笔记 · 四级真题整卷", desc: "2015–2026 共 76 套，整卷 PDF/Word 下载、逐题解析、文章精读、逐句语法、高频词统计。", url: "https://english-exam.lazynote.cn/cet4/", badge: "76 套全" },
    { k: "官方·信息", name: "中国教育考试网（NEEA）", desc: "四级官方报名、考试时间、成绩查询、考试说明，信息以此为准。", url: "https://cet.neea.edu.cn/", badge: "官方" },
    { k: "资讯·考情", name: "中国教育在线 · 四六级", desc: "考试政策、报名时间、成绩查询与历年考情汇总。", url: "https://www.eol.cn/", badge: "资讯" },
    { k: "解析·课程", name: "新东方在线 · 四级", desc: "真题解析、听力阅读技巧课、写作翻译模板，适合系统跟学。", url: "https://cet4.koolearn.com/", badge: "解析" },
    { k: "真题·词汇", name: "星火英语", desc: "真题书、词汇书、听力专项，纸质与线上配套资源齐全。", url: "https://www.sparke.cn/", badge: "词汇" },
    { k: "听力·真题", name: "可可英语 · 四级", desc: "听力真题、VOA/BBC 语料、翻译练习，练耳朵的好去处。", url: "https://www.kekenet.com/cet4/", badge: "听力" },
    { k: "试卷·下载", name: "考试资料网", desc: "各类考试试卷与资料下载入口，可按科目检索。", url: "https://www.ppkao.com/", badge: "下载" },
    { k: "语料·翻译", name: "中国日报 · 双语新闻", desc: "官方双语语料，练翻译与阅读的「真题同源」素材。", url: "https://language.chinadaily.com.cn/", badge: "语料" },
    { k: "词汇·打卡", name: "扇贝", desc: "四级词书、听力训练、每日打卡，适合碎片时间。", url: "https://www.shanbay.com/", badge: "词汇" },
    { k: "词汇·图像", name: "百词斩", desc: "图像记词、四级词书，适合视觉型记忆。", url: "https://www.baicizhan.com/", badge: "词汇" },
    { k: "真题·资讯", name: "无忧考网 · 四六级", desc: "历年真题、模拟题、考试资讯聚合。", url: "https://www.51test.net/", badge: "资讯" },
    { k: "经验·社区", name: "知乎 · 四级话题", desc: "过来人经验、提分方法、避坑帖，适合找「同类人」的路径。", url: "https://www.zhihu.com/", badge: "经验" }
  ];

  var TOOLS = [
    { k: "18 · 精读", name: "全部 76 套 · 小朋友版精读", desc: "一套一套读：写作范文、四篇阅读段落地图、翻译逐句对照。", url: "jingdu.html", badge: "原创工具" },
    { k: "17 · 分析", name: "试卷结构分析 · 小朋友版", desc: "把 76 套卷子拆成四个房间，用积木法读句子、找主线法读作文。", url: "papers.html", badge: "原创工具" },
    { k: "14 · 阅读", name: "阅读情景诊断教练", desc: "五槽位系统（角色/动作/对象/结果/限定）+ 三题型方法论 + 同义替换词块库 + 诊断器。", url: "reading.html", badge: "原创工具" },
    { k: "12 · 语法", name: "句子构成搭建课程包", desc: "词性→成分→句型→时态→从句→非谓语，六模块 + 综合拆句 + 30 天计划。", url: "grammar.html", badge: "原创工具" },
    { k: "13 · 陪练", name: "语法陪练台", desc: "一次一题，先答后反馈；五大语法模块循环。", url: "drill.html", badge: "原创工具" },
    { k: "11 · 图谱", name: "词汇知识点模式分类图谱", desc: "按真题考查方式归类的 6 大词汇维度 + 6 个子工具。", url: "map.html", badge: "原创工具" },
    { k: "10 · 带练", name: "语法与词汇带练台", desc: "每次一个微知识点，类比→情境→拆句→变式→归纳→复述。", url: "coach.html", badge: "原创工具" },
    { k: "09 · 刷题", name: "四级词汇选择题", desc: "4549 词库，看词选义/看义选词/例句填空/四维深挖，错题本。", url: "quiz.html", badge: "原创工具" }
  ];

  function paperCard(year, sessions, isLatest) {
    var body = sessions.map(function (s) {
      var m = s[0], sets = s[1];
      var chips = sets.map(function (n) {
        var url = PAPER_BASE + year + "-" + m + "-" + n + "/";
        return '<a class="set-chip" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">第' + n + "套</a>";
      }).join("");
      return '<div class="sess"><span class="sess-label">' + m + ' 月</span><span class="set-row">' + chips + "</span></div>";
    }).join("");
    var count = sessions.reduce(function (a, s) { return a + s[1].length; }, 0);
    var firstM = sessions[0][0], firstN = sessions[0][1][0];
    var jump = PAPER_BASE + year + "-" + firstM + "-" + firstN + "/";
    return '<article class="year-card' + (isLatest ? " latest" : "") + '">' +
      '<div class="year-head"><span class="year-num">' + year + "</span>" +
      '<span class="year-meta">' + count + " 套" + (isLatest ? " · 最新" : "") + "</span></div>" +
      '<div class="sess-list">' + body + "</div>" +
      '<a class="year-all" href="' + esc(jump) + '" target="_blank" rel="noopener noreferrer">从原站打开 ↗</a>' +
      "</article>";
  }

  function sourceCard(it) {
    return '<a class="rs-card external" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="k">' + esc(it.k) + "</span>" +
      "<h3>" + esc(it.name) + "</h3>" +
      "<p>" + esc(it.desc) + "</p>" +
      '<div class="meta">' + (it.badge ? '<span class="badge">' + esc(it.badge) + "</span>" : "") + "外部链接 · 版权归原机构</div>" +
      '<span class="go">↗ 前往原站</span></a>';
  }

  function toolCard(it) {
    return '<a class="rs-card internal" href="' + esc(it.url) + '">' +
      '<span class="k">' + esc(it.k) + "</span>" +
      "<h3>" + esc(it.name) + "</h3>" +
      "<p>" + esc(it.desc) + "</p>" +
      '<div class="meta">' + (it.badge ? '<span class="badge">' + esc(it.badge) + "</span>" : "") + "站内</div>" +
      '<span class="go">→ 进入</span></a>';
  }

  function init() {
    var el = document.getElementById("papersGrid");
    if (el) el.innerHTML = SPEC.map(function (y) { return paperCard(y[0], y[1], y[0] === 2026); }).join("");
    var sg = document.getElementById("sourcesGrid");
    if (sg) sg.innerHTML = SOURCES.map(sourceCard).join("");
    var ig = document.getElementById("internalGrid");
    if (ig) ig.innerHTML = TOOLS.map(toolCard).join("");
    var st = document.getElementById("rsTotal");
    if (st) st.textContent = String(totalSets);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
