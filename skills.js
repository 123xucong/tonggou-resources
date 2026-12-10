/* ===========================================================
   同构四六级 · 四级全题型答题技巧（类比情景版）
   七板块：整卷地图 / 听力 / 阅读 / 写作 / 翻译 / 时间 / 优先级 / 方法论。
   原创整理，不含真题原文。
   =========================================================== */

(function () {
  "use strict";

  function table(headers, rows) {
    var head = "";
    if (headers) {
      head = "<thead><tr>";
      for (var i = 0; i < headers.length; i++) head += "<th>" + headers[i] + "</th>";
      head += "</tr></thead>";
    }
    var body = "<tbody>";
    for (var r = 0; r < rows.length; r++) {
      body += "<tr>";
      for (var c = 0; c < rows[r].length; c++) {
        body += '<td class="' + (c === 0 ? "w" : "") + '">' + rows[r][c] + "</td>";
      }
      body += "</tr>";
    }
    body += "</tbody>";
    return '<div class="sig-table"><table>' + head + body + "</table></div>";
  }

  function pMap() {
    return [
      '<section class="part" id="p-map">',
      '<div class="part-head"><span class="part-key">⓪</span><h3 class="part-title">先看整张卷子：四关、130 分钟、710 分</h3></div>',
      '<p class="part-sub">进考场先花 3 分钟翻一遍卷子，再动笔——知道每关考什么、各占多少分，才不会把时间花错地方。</p>',
      '<div class="strat"><h3><span class="tag">核心类比</span>把整场考试当「四关限时闯关」</h3>',
      '<div class="analogy">进商场先看楼层导览图，才知道电梯在哪、厕所几楼、哪层要排队。<b>四级也一样</b>：写作 30 分钟、听力 25 分钟、阅读 40 分钟、翻译 30 分钟，合计 130 分钟；满分 710，425 过线。<b class="boundary">类比边界：</b>关卡不是平均的——听力和阅读各占 35%，是主战场；写作翻译各 15%，靠「骨架 + 词块」稳定拿分。</div></div>',
      '<div class="strat"><h3><span class="tag">整卷结构</span>一表看清分值</h3>',
      table(["板块", "题量", "分值", "占比", "时间"], [
        ["写作", "1 篇", "106.5", "15%", "30 min"],
        ["听力", "25 题", "248.5", "35%", "25 min"],
        ["阅读", "30 题", "248.5", "35%", "40 min"],
        ["翻译", "1 段", "106.5", "15%", "30 min"],
        ["<b>合计</b>", "—", "<b>710</b>", "100%", "130 min"]
      ]),
      '<p>过线 425：不必每块满分，做到「大分不丢、小分不漏」即可。</p></div>',
      "</section>"
    ].join("");
  }

  function pListening() {
    return [
      '<section class="part" id="p-listening">',
      '<div class="part-head"><span class="part-key">①</span><h3 class="part-title">听力：答案是「信号词后面的那句话」</h3></div>',
      '<p class="part-sub">听力不是听懂每个词，是「在噪音里抓住那几个会转弯的信号」——答案常藏在转折、因果、建议之后。</p>',

      '<div class="strat"><h3><span class="tag">核心类比</span>把听力当「导航播报」</h3>',
      '<div class="analogy">开车时你不需要听懂导航每一句，只需要在它说「但是 / 然而 / 其实 / 注意」之后，听清那句<b>变道的指令</b>。<b class="boundary">类比边界：</b>真实规则是——答案多出现在<b>转折（but / however / actually / though）、因果（because / so / therefore）、建议（should / why not / I suggest）、强调（especially / the point is）</b>之后；开头往往是铺垫。</div>',
      table(["信号词", "情景含义", "答案位置"], [
        ["but / however / actually", "前面铺垫，后面才露真态度", "信号词之后"],
        ["because / so / therefore", "前面是结果，后面是原因（或反之）", "因果句里"],
        ["should / why not / I suggest", "给出建议、方案", "建议内容里"],
        ["especially / the point is", "强调重点", "强调内容里"]
      ]),
      "</div>",

      '<div class="strat"><h3><span class="tag">三小类情景</span>新闻 / 长对话 / 篇章</h3>',
      '<ul class="steps">',
      '<li><b>短篇新闻（7%）</b>：抓<b>首句导语</b>（时间、地点、人物、核心事件）——新闻是「倒金字塔」，最重要信息在最前面。</li>',
      '<li><b>长对话（8%）</b>：抓<b>回答句</b>和转折后的<b>观点 / 建议</b>；问「为什么」，答案常在 actually / the point is 之后。</li>',
      '<li><b>听力篇章（20%）</b>：分值最高，抓<b>首尾主旨 + 信号词</b>；篇章是「讲一个道理」，首句给主旨，结尾给结论。</li>',
      "</ul></div>",

      '<div class="strat"><h3><span class="tag">预读选项</span>用 Directions 抢跑</h3>',
      '<p>录音报 Directions 时别干等——快速扫选项，圈出<b>名词、数字、否定词、比较词</b>，预判「这题要听什么」。情景：像进餐厅先看菜单，点菜才不慌。</p></div>',

      '<div class="strat"><h3><span class="tag">同义替换</span>答案常不照说原词</h3>',
      table(null, [
        ["deadline", "→ due date"],
        ["promotion", "→ career advancement / move up"],
        ["quit", "→ resign / leave"],
        ["refund", "→ get money back"],
        ["cancel", "→ call off"],
        ["postpone", "→ put off / delay"]
      ]),
      '<p>听到 A 要联想 B：<b>「词面没出现，答案靠同义映射」</b>是听力最常考的坑。</p></div>',

      '<div class="strat"><h3><span class="tag">两个高频坑</span>数字与否定</h3>',
      '<ul class="steps">',
      '<li><b>数字题</b>：听到「原价 100，打八折」，答案要算 80；别选听到的第一个数字。</li>',
      '<li><b>否定题</b>：not / never / hardly / rarely 一出现，答案常「反着来」；听到「no problem」不等于「有问题」。</li>',
      "</ul></div>",
      "</section>"
    ].join("");
  }

  function pReading() {
    return [
      '<section class="part" id="p-reading">',
      '<div class="part-head"><span class="part-key">②</span><h3 class="part-title">阅读：先找五槽位，再看选项演什么</h3></div>',
      '<p class="part-sub">阅读题 = 把「谁对谁做了什么、结果怎样」这出戏，在原文和选项里各演一遍、比对。详见<a href="reading.html" style="color:var(--accent)">阅读五槽位页</a>，这里是精炼版。</p>',

      '<div class="strat"><h3><span class="tag">三题型 · 一句话技巧</span></h3>',
      '<ul class="steps">',
      '<li><b>选词填空（5%）</b>：先标 15 个选项的<b>词性</b>，再看空格「缺什么角色」——冠词 / 形容词后是名词，情态动词后是动词原形，be 后是形容词。</li>',
      '<li><b>长篇匹配（10%）</b>：圈题干<b>定位词</b>（专名 / 数字 / 否定 / 比较）→ 扫每段<b>首尾句</b>→ 靠<b>同义替换</b>对号，不看原词。</li>',
      '<li><b>仔细阅读（20%）</b>：填五个槽位【角色 / 动作 / 对象 / 结果 / 限定】，选项和原文逐一对；看到和原文一字不差的选项，先标「诱饵风险」。</li>',
      "</ul></div>",

      '<div class="strat"><h3><span class="tag">核心类比</span>原文是「剧本」，选项是「演员简历」</h3>',
      '<div class="analogy">正确答案几乎不会一字不差照搬原文，而是用同义替换「重新演一遍」原文的动作。<b class="boundary">类比边界：</b>看到与原文几乎一字不差的选项，先警惕——那很可能是诱饵；正确项多是同义替换。</div>',
      table(["绝对词", "应对动作"], [
        ["all / never / completely / only", "回原文验证同等强度；原文说 may / some，选项不能升级为 will / all"],
        ["eliminate / must / impossible", "先标「极端」，再找原文是否有对应"]
      ]),
      "</div>",

      '<div class="strat"><h3><span class="tag">通用节奏</span>先题干、后原文、顺藤摸瓜</h3>',
      '<ul class="steps">',
      '<li><b>顺序原则</b>：题目顺序通常与原文顺序一致——定位到一题，下一题就往下找。</li>',
      '<li><b>转折处出答案</b>：but / however / yet 后面常是考点。</li>',
      '<li><b>同义替换</b>：正确项常是原文的「换一种说法」，不是原词复现。</li>',
      "</ul></div>",

      '<div class="strat"><h3><span class="tag">选词填空</span>先按词性「分堆」</h3>',
      table(["空格前 / 位置", "缺什么角色"], [
        ["冠词 / 形容词 / 介词后", "名词"],
        ["情态动词 / to 后", "动词原形"],
        ["be / 系动词后", "形容词或分词"],
        ["主语后、缺谓语", "动词（注意时态 / 单复数）"]
      ]),
      "</div>",
      "</section>"
    ].join("");
  }

  function pWriting() {
    return [
      '<section class="part" id="p-writing">',
      '<div class="part-head"><span class="part-key">③</span><h3 class="part-title">写作：先搭骨架，再填词块</h3></div>',
      '<p class="part-sub">四级写作以议论文为主，120–180 词。不背整篇范文，背「骨架 + 词块」，考场上套用。</p>',

      '<div class="strat"><h3><span class="tag">核心类比</span>作文是「盖楼」，不是「砌一整面墙」</h3>',
      '<div class="analogy">盖楼先立<b>骨架</b>（梁柱 = 段落结构），再往骨架上<b>填砖</b>（词块 = 每段首句套语）。<b class="boundary">类比边界：</b>真实规则是——问题解决型骨架 = 现象 → 原因 → 措施 → 结论，每段首句用固定句型卡，中间内容自己填。</div>',
      '<div class="skeleton"><span class="step-k">问题解决型骨架</span><br /><span class="en">现象 → 原因 → 措施 → 结论 / 呼吁</span></div></div>',

      '<div class="strat"><h3><span class="tag">三类常见题型</span>对号入座</h3>',
      table(["题型", "识别信号", "骨架"], [
        ["议论文 · 现象 / 观点", "有人认为…也有人认为…", "引入现象 → 双方观点 → 我的看法 → 总结"],
        ["图表作文", "柱状图 / 折线图 / 表格", "描述趋势 → 分析原因 → 结论 / 预测"],
        ["书信 / 通知", "写信 / 通知 / 倡议", "称呼 → 目的 → 正文要点 → 结尾客套"]
      ]),
      "</div>",

      '<div class="strat"><h3><span class="tag">升级词块</span>把「小学生表达」换成「四级表达」</h3>',
      table(null, [
        ["think … is important", "→ attach great importance to"],
        ["help", "→ contribute to / play a role in"],
        ["more and more", "→ a growing number of"],
        ["affect a lot", "→ have a profound impact on"],
        ["in my opinion", "→ from my perspective / as far as I am concerned"]
      ]),
      "</div>",

      '<div class="strat"><h3><span class="tag">中式英语对照</span>这些坑别再踩</h3>',
      '<div class="ce-contrast">',
      '<div class="ce-bad"><b>✗ 错误</b>learn knowledge<br />open my eyes<br />bring convenient to</div>',
      '<div class="ce-good"><b>✓ 正确</b>acquire knowledge<br />broaden my horizons<br />bring convenience to</div>',
      "</div></div>",

      '<div class="strat"><h3><span class="tag">开头 / 结尾句型</span>各背两句就够</h3>',
      '<ul class="steps">',
      '<li>开头：It is widely acknowledged that … / With the development of …, more and more people …</li>',
      '<li>结尾：In conclusion, it is high time that we took effective measures to … / Only in this way can we …</li>',
      "</ul></div>",
      "</section>"
    ].join("");
  }

  function pTranslation() {
    return [
      '<section class="part" id="p-translation">',
      '<div class="part-head"><span class="part-key">④</span><h3 class="part-title">翻译：先拆意群，再套主谓宾</h3></div>',
      '<p class="part-sub">四大高频话题：传统文化、社会发展、校园生活、科普常识。底线是「信息完整 + 语法正确」，简单准确优先。</p>',

      '<div class="strat"><h3><span class="tag">核心类比</span>翻译是「拆乐高，再拼乐高」</h3>',
      '<div class="analogy">看到长中文句，不要逐字译，先<b>按意群拆成几块小积木</b>（谁 + 做什么 + 在哪 / 何时），再按英文语序拼起来。<b class="boundary">类比边界：</b>真实规则是——先梳理<b>主谓宾</b>，再组织译文；宁可用简单准确的表达，不冒险用不熟悉的复杂表达。</div>',
      '<ul class="steps">',
      '<li>① 长句<b>按意群拆成短句</b>；</li>',
      '<li>② 每句梳理<b>主谓宾</b>；</li>',
      '<li>③ 组织译文，<b>信息完整 + 语法正确</b>优先，简单准确。</li>',
      "</ul></div>",

      '<div class="strat"><h3><span class="tag">高频话题词块</span>可直接套</h3>',
      table(["话题", "高频词块"], [
        ["传统文化", "carry forward / inherit / with a long history / intangible cultural heritage"],
        ["社会发展", "with the rapid development of / a growing number of / play a role in"],
        ["校园生活", "enrich one’s knowledge / broaden one’s horizons / lay a solid foundation"],
        ["科普常识", "be widely used / have a profound impact on / be regarded as"]
      ]),
      "</div>",

      '<div class="strat"><h3><span class="tag">四个高频扣分点</span>译完回头查</h3>',
      '<ul class="steps">',
      '<li><b>时态</b>：讲历史用过去 / 现在完成；讲现状用一般现在。</li>',
      '<li><b>主谓一致</b>：单复数、第三人称单数别丢 s。</li>',
      '<li><b>冠词</b>：特指加 the，泛指用 a / an 或复数。</li>',
      '<li><b>拼写</b>：culture / traditional / development 这类高频词别写错。</li>',
      "</ul></div>",
      "</section>"
    ].join("");
  }

  function pTime() {
    return [
      '<section class="part" id="p-time">',
      '<div class="part-head"><span class="part-key">⑤</span><h3 class="part-title">考场时间分配：像做饭，先烧水再切菜</h3></div>',
      '<p class="part-sub">把最费时的「炖菜」放最后，会来不及。四级是流水线，每一步有固定节拍，不能乱序。</p>',
      '<div class="strat"><h3><span class="tag">核心类比</span>考试是「流水线」，不是「自由发挥」</h3>',
      '<div class="analogy">做饭时先烧水、再切菜、最后下锅，顺序错了就夹生。<b>四级也是</b>：写作 → 听力 → 阅读 → 翻译，固定顺序。<b class="boundary">类比边界：</b>听力放音不可暂停，必须先做；写作放最前，避免被听力打断思路。</div></div>',
      '<div class="strat"><h3><span class="tag">130 分钟时间线</span></h3>',
      table(["时间", "动作", "提示"], [
        ["0–30 min", "写作", "先列提纲 3 分钟，再写正文"],
        ["30–55 min", "听力", "放音不可暂停，提前预读选项"],
        ["55–95 min", "阅读", "选词 → 匹配 → 仔细，先易后难"],
        ["95–125 min", "翻译", "先拆句、再译、后查错"],
        ["125–130 min", "检查", "答题卡、拼写、单复数"]
      ]),
      "</div>",
      '<div class="strat"><h3><span class="tag">两个硬边界</span></h3>',
      '<ul class="steps">',
      '<li>阅读 40 分钟要控住：单篇仔细阅读别超过 12 分钟；做不完先蒙，<b>别空卡</b>。</li>',
      '<li>听力一旦开始就不能回头，写作必须在前 30 分钟收尾。</li>',
      "</ul></div>",
      "</section>"
    ].join("");
  }

  function pPriority() {
    return [
      '<section class="part" id="p-priority">',
      '<div class="part-head"><span class="part-key">⑥</span><h3 class="part-title">提分优先级：先补桶上最大的洞</h3></div>',
      '<p class="part-sub">一个桶有几块板，先补最短的那块，水才装得多。提分也一样：先补「分值大、提分快」的板。</p>',
      '<div class="strat"><h3><span class="tag">核心类比</span>提分是「补桶」，不是「平均用力」</h3>',
      '<div class="analogy">桶的容量由最短的板决定；分数由「最容易丢的那块」决定。<b class="boundary">类比边界：</b>因人而异——基础弱的先把写作 / 翻译的「保底分」拿稳，再攻阅读听力。</div></div>',
      '<div class="strat"><h3><span class="tag">性价比排序</span>参考，不是铁律</h3>',
      table(["优先级", "板块", "占比", "理由"], [
        ["①", "仔细阅读", "20%", "技巧性最强，练 2 周见效"],
        ["②", "听力篇章", "20%", "信号词 + 预读可快速提分"],
        ["③", "写作骨架", "15%", "模板稳定拿分"],
        ["④", "翻译词块", "15%", "话题词块可背可套"],
        ["⑤", "选词填空", "5%", "性价比最低，最后做"]
      ]),
      "</div>",
      "</section>"
    ].join("");
  }

  function pMethod() {
    return [
      '<section class="part" id="p-method">',
      '<div class="part-head"><span class="part-key">⑦</span><h3 class="part-title">底层方法：类比迁移 + 情景代入</h3></div>',
      '<p class="part-sub">以上所有技巧，底层是同一套「同构」思维：不背题，找结构；不记答案，演情景。</p>',
      '<div class="strat"><h3><span class="tag">一句话</span>类比不是找同义词，是找「结构关系相同」</h3>',
      '<div class="analogy">A 对 B 的关系，搬到 C 上——这才叫迁移。<b>情景代入</b>则是把每道题演成一个小场景：谁、在哪、做什么、结果怎样。<b class="boundary">类比边界：</b>类比只生成「假设」，不提供「证明」；任何技巧都要回到真题与模考验证。</div></div>',
      '<div class="strat"><h3><span class="tag">五步法</span>拆 → 找 → 迁 → 演 → 验</h3>',
      '<div class="flow">',
      '<div class="flow-step"><b>拆</b><span>把题拆成 角色 / 动作 / 对象 / 结果 / 限定 五个槽位。</span></div>',
      '<div class="flow-step"><b>找</b><span>找结构相同的旧题、旧句，别找同义词。</span></div>',
      '<div class="flow-step"><b>迁</b><span>把旧题的解法，原样搬到新题的结构上。</span></div>',
      '<div class="flow-step"><b>演</b><span>把每个选项放回情景里，演一遍看谁对得上。</span></div>',
      '<div class="flow-step"><b>验</b><span>回原文 / 真题验证，不对就换结构重来。</span></div>',
      "</div></div>",
      '<div class="strat"><h3><span class="tag">落到每天</span>一个结构，四步走</h3>',
      '<ul class="steps">',
      '<li><b>练一道</b>：选一道真题，先拆五个槽位，再选答案。</li>',
      '<li><b>对一次</b>：对照解析，看自己拆错在哪。</li>',
      '<li><b>迁一题</b>：把同一结构换到另一套真题上，再做一遍。</li>',
      '<li><b>复一遍</b>：第 1 / 3 / 7 天各复述一次这个结构。</li>',
      "</ul></div>",
      "</section>"
    ].join("");
  }

  var NAV = [
    { id: "p-map", name: "整卷地图" },
    { id: "p-listening", name: "听力" },
    { id: "p-reading", name: "阅读" },
    { id: "p-writing", name: "写作" },
    { id: "p-translation", name: "翻译" },
    { id: "p-time", name: "时间分配" },
    { id: "p-priority", name: "提分优先级" },
    { id: "p-method", name: "方法论" }
  ];

  function init() {
    document.getElementById("skNav").innerHTML = NAV.map(function (n) {
      return '<a href="#' + n.id + '"><span class="k">·</span>' + n.name + "</a>";
    }).join("");
    document.getElementById("skills").innerHTML =
      pMap() + pListening() + pReading() + pWriting() + pTranslation() + pTime() + pPriority() + pMethod();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
