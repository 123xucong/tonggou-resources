/* ===========================================================
   同构四六级 · 句子构成搭建课程包
   数据：总地图 + 六模块 + 综合拆句 + 30 天顺序。
   方法：主干—修饰—连接 三层结构，反复回到「句子怎么搭」。
   =========================================================== */

(function () {
  "use strict";

  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  /* 成分着色：tk(文本, 角色) */
  var ROLE = {
    subj: "tk-subj", pred: "tk-pred", obj: "tk-obj", predc: "tk-predc",
    attr: "tk-attr", adv: "tk-adv", comp: "tk-comp", app: "tk-app",
    clause: "tk-clause", nonf: "tk-nonf", mark: "tk-mark"
  };
  function tk(t, r) { return '<span class="tk ' + (ROLE[r] || "") + '">' + esc(t) + "</span>"; }

  var LEGEND = [
    ["主语", "subj"], ["谓语", "pred"], ["宾语", "obj"], ["表语", "predc"],
    ["定语", "attr"], ["状语", "adv"], ["补语", "comp"], ["同位语", "app"],
    ["从句/连接", "clause"], ["非谓语", "nonf"], ["标志词", "mark"]
  ];
  function legend() {
    return '<div class="legend">' + LEGEND.map(function (l) {
      return '<span class="lg"><span class="tk ' + ROLE[l[1]] + '">●</span> ' + l[0] + "</span>";
    }).join("") + "</div>";
  }

  function exLine(tokens, zh) {
    return '<div class="ex-wrap"><div class="ex-en">' + tokens.join(" ") + "</div>" +
      (zh ? '<p class="ex-zh">' + zh + "</p>" : "") + "</div>";
  }

  function signalCard(items) {
    var body = items.map(function (it) {
      return '<div class="sig-item"><span class="sig-s">' + esc(it.s) + "</span><span class='sig-t'>" + it.t + "</span></div>";
    }).join("");
    return '<div class="signal"><div class="sig-head">考场识别卡 · 看到信号想到什么</div><div class="sig-body">' + body + "</div></div>";
  }

  /* =========================================================
     总地图
     ========================================================= */
  var MAP_FLOW = [
    { k: "M1", name: "词性", sub: "每块积木是什么材料" },
    { k: "M2", name: "句子成分", sub: "积木在句子里干什么活" },
    { k: "M3", name: "基础句型", sub: "五根骨架，动词定句型" },
    { k: "M4", name: "八大时态", sub: "动作挂在哪个时间点" },
    { k: "M5", name: "从句", sub: "把句子叠进句子里" },
    { k: "M6", name: "非谓语", sub: "把动词压成修饰块" }
  ];
  var MAP_NOTE =
    '搭句子就像盖楼：<b>词性</b>是「材料」（砖、钢筋、玻璃），<b>句子成分</b>是「岗位」（谁承重、谁装饰），' +
    '<b>基础句型</b>是「五套标准图纸」，<b>时态</b>是「施工时间标签」，<b>从句</b>是「把一个完整的句子塞进另一个句子当零件」，' +
    '<b>非谓语</b>是「把动词压缩成一块修饰用的砖」。' +
    '读任何长句，永远先分三层——<b>主干</b>（谁做什么/谁怎么样）、<b>修饰</b>（定语、状语）、<b>连接</b>（连词、关系词、非谓语）。主干抓到了，长句就塌缩成一句话。';

  /* =========================================================
     模块一：词性
     ========================================================= */
  function m1() {
    var html =
      '<section class="mod" id="mod-M1"><div class="mod-head"><span class="mod-key">M1</span><h3 class="mod-title">词性：每块积木是什么材料</h3></div>' +
      '<p class="mod-sub">重点不是背十个名字，而是建立「词性 → 句子成分」的映射：什么材料，通常去干什么活。</p>' +
      legend() +

      '<div class="block"><h3><span class="tag">总原则</span>词性决定它能当什么成分</h3>' +
      '<div class="def"><b>一句话定义：</b>词性是词的「材料属性」；同一个词，材料定了，它能在句子里干的活（成分）也就基本定了。</div>' +
      '<div class="gr-table-wrap">' +
      '<table class="gr-table"><thead><tr><th>词性</th><th>通常做什么成分</th><th>四级例句</th></tr></thead><tbody>' +
      '<tr><td class="w">名词 / 代词</td><td>主语、宾语、表语、同位语</td><td>' + esc("Students / knowledge / it / they") + '</td></tr>' +
      '<tr><td class="w">形容词</td><td>定语、表语、补语</td><td>' + esc("a significant change / is important") + '</td></tr>' +
      '<tr><td class="w">副词</td><td>状语，修饰形容词/副词/整句</td><td>' + esc("perform better / very quickly / However,") + '</td></tr>' +
      '<tr><td class="w">介词 + 名词</td><td>介词短语：定语、状语、表语</td><td>' + esc("in the library / with confidence") + '</td></tr>' +
      '<tr><td class="w">连词</td><td>连接词、短语、句子</td><td>' + esc("and / but / because") + '</td></tr>' +
      '<tr><td class="w">冠词 / 数词</td><td>名词的「限定标志」</td><td>' + esc("a book / the answer / two students") + '</td></tr>' +
      '<tr><td class="w">感叹词</td><td>独立成分，表达情绪</td><td>' + esc("Oh / Well / Wow") + '</td></tr>' +
      "</tbody></table></div></div>" +

      '<div class="block"><h3><span class="tag">十大词类 · 逐个过</span></h3>' +

      '<p><b>① 名词（noun，缩写 n.）</b>——表示人、事、物、概念。识别信号：能加 the/a，能做主语或宾语。</p>' +
      exLine([tk("Knowledge", "subj"), tk("is", "pred"), tk("power", "predc") + "."], "知识就是力量。——knowledge 作主语，power 作表语。") +

      '<p><b>② 动词（verb，v.）</b>——表示动作或状态，是句子的「发动机」。识别信号：能变时态（do/did/done）。</p>' +
      exLine([tk("Students", "subj"), tk("review", "pred"), tk("their notes", "obj") + "."], "学生复习笔记。——review 是谓语，能变成 reviewed / reviewing。") +

      '<p><b>③ 形容词（adjective，adj.）</b>——修饰名词，回答「什么样的」。识别信号：能放在名词前、或 be 动词后。</p>' +
      exLine([tk("Regular", "attr"), tk("exercise", "subj"), tk("is", "pred"), tk("beneficial", "predc") + "."], "规律锻炼有益。——regular 作定语修饰 exercise；beneficial 作表语。") +

      '<p><b>④ 副词（adverb，adv.）</b>——修饰动词/形容词/副词/整句，回答「怎么样/何时/何地/多频繁」。</p>' +
      exLine([tk("Students", "subj"), tk("perform", "pred"), tk("better", "adv"), tk("at school", "adv") + "."], "学生在校表现更好。——better 修饰动词 perform；at school 是介词短语作地点状语。") +

      '<p><b>⑤ 代词（pronoun，pron.）</b>——代替名词，避免重复。识别信号：it / they / he / this / everyone。</p>' +
      exLine([tk("He", "subj"), tk("lost", "pred"), tk("his key", "obj") + ", but " + tk("he", "subj"), tk("found", "pred"), tk("it", "obj") + " later."], "他丢了钥匙，但后来又找到了。——he 代 he，it 代 key。") +

      '<p><b>⑥ 介词（preposition，prep.）</b>——表示时间/空间/方式等关系，后面必须跟名词，构成介词短语。</p>' +
      exLine([tk("The book", "subj"), tk("is", "pred"), tk("on the desk", "predc") + "."], "书在桌上。——on the desk 是介词短语作表语。") +

      '<p><b>⑦ 连词（conjunction，conj.）</b>——连接词、短语、句子。识别信号：and / but / because / when / that。</p>' +
      exLine([tk("She", "subj"), tk("worked", "pred"), tk("hard", "adv"), tk("and", "mark"), tk("passed", "pred"), tk("the exam", "obj") + "."], "她努力学习，通过了考试。——and 连接两个并列谓语。") +

      '<p><b>⑧ 冠词（article）</b>——a / an / the，是名词的「限定标志」，提示「后面要来一个名词」。</p>' +
      exLine([tk("She made", "pred"), tk("a decision", "obj") + "."], "她做了一个决定。——a 提示 decision 是名词。") +

      '<p><b>⑨ 数词（numeral）</b>——表示数量或顺序，也是名词的限定标志。</p>' +
      exLine([tk("Two", "attr"), tk("students", "subj"), tk("missed", "pred"), tk("the first class", "obj") + "."], "两个学生错过了第一节课。——two 和 first 都提示后面的名词。") +

      '<p><b>⑩ 感叹词（interjection）</b>——独立成分，表达情绪，不参与语法。</p>' +
      exLine([tk("Well,", "mark"), tk("let us", "subj"), tk("begin", "pred") + "."], "好了，我们开始吧。——well 是感叹词，独立成分。") +
      "</div>" +

      '<div class="block"><h3><span class="tag">易错点</span></h3>' +
      "<p>① 同一个词可能是「多材料」，靠<b>位置</b>定词性：book 可作名词（a book）也可作动词（book a room 预订房间）。</p>" +
      "<p>② 副词≠形容词：修饰名词用形容词（a <b>careful</b> plan），修饰动词用副词（plan <b>carefully</b>）。四级选词填空最爱考这个。</p></div>" +

      '<div class="block"><h3><span class="tag">微型练习</span></h3>' +
      '<div class="prac"><p class="pq">判断下列词在句中的词性：<i>She books a ticket online every weekend.</i></p>' +
      '<p class="pans"><b>答案</b>：She（代词）books（<b>动词</b>，不是名词）a ticket（名词短语）online（副词）every weekend（状语）。' +
      '<span class="why">为什么：books 前面是主语 She、后面是宾语 a ticket，这个位置只能是谓语动词「预订」，不是「书」。</span></p></div></div>' +

      signalCard([
        { s: "看到 a/the/数字 + ___", t: "后面大概率是名词，空格填名词" },
        { s: "看到 ___ 名词（修饰名词）", t: "填形容词" },
        { s: "看到 动词 ___ 或 ___ 形容词", t: "填副词（修饰动作或程度）" },
        { s: "看到 介词 ___", t: "填名词/动名词，构成介词短语" },
        { s: "看到 and/but/because 两边结构", t: "找「连接」的对象，判断是词、短语还是句子" }
      ]) +
      "</section>";
    return html;
  }

  /* =========================================================
     模块二：句子成分
     ========================================================= */
  function m2() {
    var html =
      '<section class="mod" id="mod-M2"><div class="mod-head"><span class="mod-key">M2</span><h3 class="mod-title">句子成分：积木在句子里干什么活</h3></div>' +
      '<p class="mod-sub">拿到句子，先找谓语，再找主语，再找宾语/表语，最后挂定语、状语、补语。</p>' +
      legend() +

      '<div class="block"><h3><span class="tag">八个成分 · 提问信号</span></h3>' +
      '<div class="gr-table-wrap"><table class="gr-table"><thead><tr><th>成分</th><th>白话解释</th><th>提问信号</th><th>典型词性</th></tr></thead><tbody>' +
      '<tr><td class="w">主语</td><td>句子在说「谁/什么」</td><td>谁？什么？</td><td>名词/代词</td></tr>' +
      '<tr><td class="w">谓语</td><td>「做什么/是什么」</td><td>做什么？怎么了？</td><td>动词</td></tr>' +
      '<tr><td class="w">宾语</td><td>动作的承受者</td><td>做什么东西？</td><td>名词/代词</td></tr>' +
      '<tr><td class="w">表语</td><td>说明主语「怎么样」</td><td>怎么样？是什么？</td><td>形容词/名词</td></tr>' +
      '<tr><td class="w">定语</td><td>修饰名词，「什么样的」</td><td>什么样的？谁的？</td><td>形容词/介词短语</td></tr>' +
      '<tr><td class="w">状语</td><td>修饰动作，「怎么/何时/何地」</td><td>怎么样？何时？何地？</td><td>副词/介词短语</td></tr>' +
      '<tr><td class="w">补语</td><td>补充说明宾语/主语「成了什么」</td><td>把它弄成什么？</td><td>形容词/名词/分词</td></tr>' +
      '<tr><td class="w">同位语</td><td>给名词换一个说法</td><td>它 = 谁？</td><td>名词</td></tr>' +
      "</tbody></table></div>" +
      '<p>记忆锚点：<b>定语贴名词，状语贴动词；补语是「把宾语/主语弄成什么样」。</b></p></div>' +

      '<div class="block"><h3><span class="tag">成分标注模板（四步）</span></h3>' +
      '<ol><li>① <b>先找谓语动词</b>（能变时态的那个词）；</li>' +
      '<li>② 谓语前面找<b>主语</b>（谁在做）；</li>' +
      '<li>③ 谓语后面看：有动作承受者是<b>宾语</b>，有「怎么样/是什么」是<b>表语</b>；</li>' +
      '<li>④ 最后挂修饰：贴名词的是<b>定语</b>，贴动词/形容词/整句的是<b>状语</b>，补充说明宾语/主语的是<b>补语</b>。</li></ol></div>' +

      '<div class="block"><h3><span class="tag">逐词成分标注示范 ①</span></h3>' +
      exLine([tk("The government", "subj"), tk("should address", "pred"), tk("the problem of air pollution", "obj") + "."], "政府应当处理空气污染问题。") +
      '<p class="ex-note">主语 = The government（谁）；谓语 = should address（做什么）；宾语 = the problem of air pollution（做什么东西）。其中 <b>of air pollution</b> 是介词短语，作 problem 的<b>定语</b>。</p></div>' +

      '<div class="block"><h3><span class="tag">逐词成分标注示范 ②</span></h3>' +
      exLine([tk("Regular exercise", "subj"), tk("makes", "pred"), tk("a significant difference", "obj"), tk("to your health", "adv") + "."], "规律锻炼对你的健康有显著影响。") +
      '<p class="ex-note">主语 = Regular exercise；谓语 = makes；宾语 = a significant difference；状语 = to your health（贴动词 makes）。修饰里：<b>regular</b> 是定语贴 exercise，<b>significant</b> 是定语贴 difference。</p></div>' +

      '<div class="block"><h3><span class="tag">易错点</span></h3>' +
      "<p>① 状语和定语最容易混：<b>定语修饰名词</b>（a significant difference），<b>状语修饰动词/形容词/整句</b>（to your health 修饰 makes）。</p>" +
      "<p>② 表语只在<b>系动词</b>后面出现（be / become / seem / look）；普通动词后面是宾语，不是表语。</p></div>" +

      '<div class="block"><h3><span class="tag">微型练习</span></h3>' +
      '<div class="prac"><p class="pq">标出成分：<i>She found the movie very interesting.</i></p>' +
      '<p class="pans"><b>答案</b>：She（主语）found（谓语）the movie（宾语）very interesting（<b>宾语补足语</b>）。' +
      '<span class="why">为什么：interesting 是补充说明宾语 movie「怎么样」的，不是修饰动作，所以是补语不是状语。</span></p></div></div>' +

      signalCard([
        { s: "看到句子，先抓「能变时态的动词」", t: "它是谓语，全句的锚点" },
        { s: "谓语前问「谁」", t: "答案是主语" },
        { s: "谓语后问「做什么东西」", t: "答案是宾语" },
        { s: "系动词后问「怎么样/是什么」", t: "答案是表语" },
        { s: "贴着名词的", t: "定语；贴着动词的，状语；补充说明宾语/主语的，补语" }
      ]) +
      "</section>";
    return html;
  }

  /* =========================================================
     模块三：基础句型
     ========================================================= */
  function m3() {
    var html =
      '<section class="mod" id="mod-M3"><div class="mod-head"><span class="mod-key">M3</span><h3 class="mod-title">基础句型：动词类型决定句型</h3></div>' +
      '<p class="mod-sub">五种骨架 + There be。判断句型，先看谓语动词是什么「脾气」。</p>' +

      '<div class="block"><h3><span class="tag">五种基本句型 + There be</span></h3>' +
      '<div class="gr-table-wrap"><table class="gr-table"><thead><tr><th>句型</th><th>动词指纹</th><th>四级例句</th></tr></thead><tbody>' +
      '<tr><td class="w">1 主谓（S+V）</td><td>不及物动词，后面不接宾语</td><td>' + esc("The train has arrived.") + '</td></tr>' +
      '<tr><td class="w">2 主谓宾（S+V+O）</td><td>及物动词，后面接一个宾语</td><td>' + esc("Students should review their notes.") + '</td></tr>' +
      '<tr><td class="w">3 主系表（S+V+P）</td><td>系动词：be/become/seem/look</td><td>' + esc("The plan seems practical.") + '</td></tr>' +
      '<tr><td class="w">4 主谓双宾（S+V+O+O）</td><td>give/send/tell 类，两个宾语</td><td>' + esc("She told us a story.") + '</td></tr>' +
      '<tr><td class="w">5 主谓宾补（S+V+O+C）</td><td>make/keep/find 类，宾语+补语</td><td>' + esc("The news made everyone happy.") + '</td></tr>' +
      '<tr><td class="w">There be</td><td>表示「存在」，be 随后面名词变</td><td>' + esc("There are two reasons.") + '</td></tr>' +
      "</tbody></table></div></div>" +

      '<div class="block"><h3><span class="tag">逐个拆解</span></h3>' +
      '<p><b>① 主谓（不及物动词）</b>：动词自己把意思说完，后面不需要宾语。</p>' +
      exLine([tk("The train", "subj"), tk("has arrived", "pred") + "."], "火车已经到了。") +
      '<p><b>② 主谓宾（及物动词）</b>：动词后面必须接一个承受者。</p>' +
      exLine([tk("Students", "subj"), tk("should review", "pred"), tk("their notes", "obj") + "."], "学生应该复习笔记。") +
      '<p><b>③ 主系表（系动词）</b>：be/become/seem/look 后面接「说明主语状态」的表语。</p>' +
      exLine([tk("The plan", "subj"), tk("seems", "pred"), tk("practical", "predc") + "."], "这个计划看起来可行。") +
      '<p><b>④ 主谓双宾（give/send/tell 类）</b>：动词后面接「人 + 物」两个宾语。</p>' +
      exLine([tk("She", "subj"), tk("told", "pred"), tk("us", "obj"), tk("a story", "obj") + "."], "她给我们讲了个故事。——us 是间接宾语（人），a story 是直接宾语（物）。") +
      '<p><b>⑤ 主谓宾补（make/keep/find 类）</b>：宾语后面还要补一句说明宾语「成了什么/怎么样」。</p>' +
      exLine([tk("The news", "subj"), tk("made", "pred"), tk("everyone", "obj"), tk("happy", "comp") + "."], "这个消息让每个人都很开心。——happy 是宾语补足语，补充说明 everyone。") +
      '<p><b>There be 句型</b>：表示「某处存在某物」，be 的单复数跟着后面的名词走。</p>' +
      exLine([tk("There", "mark"), tk("are", "pred"), tk("two reasons", "subj") + "."], "有两个原因。——真正主语是 two reasons，所以用 are。") +
      "</div>" +

      '<div class="block"><h3><span class="tag">句型判断流程</span></h3>' +
      '<ol><li>先找<b>谓语动词</b>；</li>' +
      '<li>判断动词类型：不及物 / 及物 / 系动词 / 双宾 / 宾补；</li>' +
      '<li>看动词后面跟不跟宾语，跟几个，宾语后面有没有补语。</li></ol></div>' +

      '<div class="block"><h3><span class="tag">易错点</span></h3>' +
      "<p>① 双宾和宾补最像：双宾是「两个独立的名词」（人 + 物），宾补是「宾语 + 对宾语的说明」。判断法：把后两项调换位置，若读得通就是双宾；若中间能插入「是/成为」就是宾补。</p></div>" +

      '<div class="block"><h3><span class="tag">微型练习（5 句判断句型）</span></h3>' +
      '<div class="prac"><p class="pq">判断下列各句属于哪种基本句型：</p>' +
      '<p class="pq" style="font-family:var(--en-serif)">1. The library opens at eight.<br />2. He gave me a chance.<br />3. The story sounds interesting.<br />4. They found the room empty.<br />5. She smiled.</p>' +
      '<p class="pans"><b>答案</b>：1 主谓（opens 不及物，at eight 是状语）；2 主谓双宾（me + a chance）；3 主系表（sounds 系动词 + interesting）；4 主谓宾补（found the room empty，empty 补说明 room）；5 主谓（smiled 不及物）。</p></div></div>' +

      signalCard([
        { s: "动词后不需要宾语", t: "主谓句型，后面多是状语" },
        { s: "动词后接一个名词", t: "主谓宾句型" },
        { s: "be/become/seem/look 后", t: "主系表，后面是表语" },
        { s: "give/send/tell + 人 + 物", t: "主谓双宾" },
        { s: "make/keep/find + 宾语 + 说明", t: "主谓宾补" }
      ]) +
      "</section>";
    return html;
  }

  /* =========================================================
     模块四：八大时态
     ========================================================= */
  var TENSES = [
    { en: "一般现在时", form: "do/does · don't/doesn't", axis: "现在，习惯/事实", use: "经常性动作、客观事实、时刻表", sig: "always / usually / every day", ex: "She usually walks to school.", exzh: "她通常步行上学。", pit: "第三人称单数要加 -s（walks），别漏。" },
    { en: "一般过去时", form: "did · didn't", axis: "过去，已结束", use: "过去某时发生且结束的动作", sig: "yesterday / ago / last week", ex: "She walked to school yesterday.", exzh: "她昨天步行上学。", pit: "过去时只讲「过去」，不暗示和现在有没有关系。" },
    { en: "一般将来时", form: "will do · won't do", axis: "未来", use: "将来要发生；预测；临时决定", sig: "tomorrow / next week / in the future", ex: "She will walk to school tomorrow.", exzh: "她明天会步行上学。", pit: "will do 是预测/临时决定；be going to 更强调「计划/迹象」。" },
    { en: "现在进行时", form: "am/is/are doing", axis: "现在，正在", use: "此刻正在进行；近期安排", sig: "now / at the moment / Look!", ex: "She is walking to school now.", exzh: "她此刻正步行上学。", pit: "进行时强调「正在」，和一般现在时的「习惯」区分开。" },
    { en: "过去进行时", form: "was/were doing", axis: "过去，正在", use: "过去某时刻正在进行的动作；常作背景", sig: "at that time / while / when", ex: "She was walking to school when it began to rain.", exzh: "她正走路上学时，天开始下雨。", pit: "was doing 是「背景」，后面 when 短动作是「打断」。" },
    { en: "现在完成时", form: "have/has done", axis: "过去→现在", use: "过去发生、影响持续到现在；经历；since/for", sig: "since / for / already / yet / so far", ex: "She has walked to school for three years.", exzh: "她步行上学已经三年了。", pit: "和一般过去最大区别：完成时和「现在」有联系（for 三年，还在继续）。" },
    { en: "过去完成时", form: "had done", axis: "过去的过去", use: "在过去某个动作之前已完成", sig: "by the time / before / after", ex: "She had left before I arrived.", exzh: "我到达之前，她已经离开了。", pit: "必须先有一个「过去参照点」，had done 是比它还早的动作。" },
    { en: "过去将来时", form: "would do · was/were going to", axis: "过去的未来", use: "从过去视角看将来要发生的事", sig: "said / told / knew + would", ex: "She said she would walk to school.", exzh: "她说她（那时打算）步行上学。", pit: "常出现在宾语从句里，主句是过去时，从句用 would。" }
  ];

  function m4() {
    var cards = TENSES.map(function (t) {
      return '<div class="block"><h3><span class="tag">' + esc(t.en) + "</span></h3>" +
        '<div class="gr-table-wrap"><table class="gr-table"><tbody>' +
        '<tr><td class="w">形式</td><td>' + esc(t.form) + "</td></tr>" +
        '<tr><td class="w">时间轴位置</td><td>' + esc(t.axis) + "</td></tr>" +
        '<tr><td class="w">核心场景</td><td>' + esc(t.use) + "</td></tr>" +
        '<tr><td class="w">识别信号词</td><td class="mono">' + esc(t.sig) + "</td></tr>" +
        "</tbody></table></div>" +
        exLine([esc(t.ex)], esc(t.exzh)) +
        '<p class="ex-note"><b>易错点：</b>' + esc(t.pit) + "</p></div>";
    }).join("");

    var table = '<table class="gr-table"><thead><tr><th>时态</th><th>结构</th><th>时间定位</th><th>关键信号</th></tr></thead><tbody>' +
      TENSES.map(function (t) {
        return "<tr><td class='w'>" + esc(t.en) + "</td><td class='mono'>" + esc(t.form) + "</td><td>" + esc(t.axis) + "</td><td class='mono'>" + esc(t.sig) + "</td></tr>";
      }).join("") + "</tbody></table>";

    var html =
      '<section class="mod" id="mod-M4"><div class="mod-head"><span class="mod-key">M4</span><h3 class="mod-title">八大基础时态：动作挂在哪个时间点</h3></div>' +
      '<p class="mod-sub">看到时态不要只翻译，要判断：动作发生在哪个时间点、和另一个动作的先后关系。</p>' +
      '<div class="block"><h3><span class="tag">八大时态对照表</span></h3>' + table + "</div>" +
      cards +
      '<div class="block"><h3><span class="tag">易错点专讲</span></h3>' +
      '<p><b>① 一般过去 vs 现在完成</b>：一般过去只讲「过去发生、已结束」（yesterday / last year）；现在完成强调「和现在有联系」（for/since，影响持续到现在）。例：I <b>lost</b> my key yesterday.（已发生）vs I <b>have lost</b> my key, so I can\'t get in.（影响现在，进不去门）。</p>' +
      '<p><b>② 过去完成 vs 现在完成</b>：过去完成必须有「过去的参照点」，表示「过去的过去」；现在完成以「现在」为参照。例：By the time I arrived, the train <b>had left</b>（在 arrive 之前离开）vs The train <b>has left</b>（现在已离开）。</p></div>' +

      '<div class="block"><h3><span class="tag">微型练习</span></h3>' +
      '<div class="prac"><p class="pq">选择：<i>I ____ in this city since 2018.</i>（A. live　B. have lived　C. lived）</p>' +
      '<p class="pans"><b>答案 B</b>。<span class="why">为什么：since 2018 是从过去延续到现在的信号，必须用现在完成时 have lived；C 一般过去只讲过去、断开现在。</span></p></div></div>' +

      signalCard([
        { s: "看到 since / for / so far / already", t: "现在完成时" },
        { s: "看到 yesterday / ago / last week", t: "一般过去时" },
        { s: "看到 by the time + 过去动作", t: "过去完成时（过去的过去）" },
        { s: "看到 now / at the moment / Look!", t: "现在进行时" },
        { s: "看到 主句过去时 + 从句 would", t: "过去将来时（宾语从句时态呼应）" }
      ]) +
      "</section>";
    return html;
  }

  /* =========================================================
     模块五：从句与时态呼应
     ========================================================= */
  function m5() {
    var html =
      '<section class="mod" id="mod-M5"><div class="mod-head"><span class="mod-key">M5</span><h3 class="mod-title">从句：把句子叠进句子里</h3></div>' +
      '<p class="mod-sub">一个完整句子，塞进另一个句子当零件，就成了从句。判断从句类型，看「连接词」+「从句缺什么成分」。</p>' +

      '<div class="block"><h3><span class="tag">三类从句 · 成分缺口判断法</span></h3>' +
      '<div class="gr-table-wrap"><table class="gr-table"><thead><tr><th>从句类型</th><th>连接词/先行词信号</th><th>从句缺什么</th></tr></thead><tbody>' +
      '<tr><td class="w">名词性从句</td><td>that / what / whether / if</td><td>缺主语/宾语/表语/同位语（当名词用）</td></tr>' +
      '<tr><td class="w">定语从句</td><td>that / which / who / whose / when / where / why</td><td>缺主语/宾语（修饰先行词）</td></tr>' +
      '<tr><td class="w">状语从句</td><td>because / when / if / though / so that…</td><td>缺状语（时间/原因/条件等）</td></tr>' +
      "</tbody></table></div>" +
      "<p>关键：<b>that 不充当成分只连接；what 必须在从句里作主语/宾语。</b>这是名词性从句最高频的考点。</p></div>" +

      '<div class="block"><h3><span class="tag">① 名词性从句</span></h3>' +
      '<p><b>主语从句</b>：整个从句当主语。</p>' +
      exLine([tk("What she said", "subj"), tk("surprised", "pred"), tk("us", "obj") + "."], "她说的话让我们吃惊。——what 在从句里作 said 的宾语。") +
      '<p><b>宾语从句</b>：整个从句当宾语。</p>' +
      exLine([tk("I", "subj"), tk("believe", "pred"), tk("that he is honest", "obj") + "."], "我相信他是诚实的。——that 只连接、不作成分。") +
      '<p><b>表语从句 / 同位语从句</b>：表语从句在系动词后；同位语从句解释前面的名词。</p>' +
      exLine([tk("The fact", "subj"), tk("that she passed", "app"), tk("encouraged", "pred"), tk("us", "obj") + "."], "她通过了这一事实鼓舞了我们。——that 引导同位语从句，解释 fact 的内容。") +
      "</div>" +

      '<div class="block"><h3><span class="tag">② 定语从句</span></h3>' +
      exLine([tk("Students", "subj"), tk("who manage their time well", "clause"), tk("often perform", "pred"), tk("better", "adv") + "."], "能管理好时间的学生往往表现更好。——who 指代先行词 Students，在从句里作主语。") +
      "<p>关系代词：that/which（物）、who（人）、whose（谁的）；关系副词：when（时间）、where（地点）、why（原因）。</p>" +
      "<p><b>限制性 vs 非限制性</b>：非限制性有逗号隔开、是补充信息，逗号后<b>不能用 that</b>。例：My teacher, <b>who</b> has taught for 20 years, is retiring.（不能用 that）。</p></div>" +

      '<div class="block"><h3><span class="tag">③ 状语从句</span></h3>' +
      "<p>时间（when/while）、条件（if/unless）、原因（because/since/as）、让步（though/although/while）、结果（so…that）、目的（so that）、方式（as）、比较（than）。</p>" +
      exLine([tk("We", "subj"), tk("stayed indoors", "pred"), tk("because it rained heavily", "clause") + "."], "因为下大雨，我们待在室内。——because 引导原因状语从句，修饰整个主句。") +
      "</div>" +

      '<div class="block"><h3><span class="tag">从句中的时态（重点）</span></h3>' +
      '<p><b>a. 宾语从句时态呼应</b>：主句过去时，从句用相应过去时；但<b>客观真理用一般现在时</b>。例：The teacher said the earth <b>goes</b> round the sun.（真理，不随主句变过去）。</p>' +
      '<p><b>b. 时间/条件状语从句「主将从现」</b>：主句将来时，从句用一般现在时。例：I <b>will call</b> you when I <b>arrive</b>。（when 从句用现在时 arrive，不用 will arrive）。</p>' +
      '<p><b>c. 定语从句时态相对独立</b>：从句时态按自身需要选，不受主句约束。</p>' +
      '<p><b>d. since 从句</b>：since + 过去时点，主句用现在完成时。例：He <b>has changed</b> a lot since he <b>left</b> school.</p></div>' +

      '<div class="block"><h3><span class="tag">主句 + 从句切分示范</span></h3>' +
      exLine([tk("I will call you", "pred"), tk("when", "mark"), tk("I arrive", "clause") + "."], "我一到就给你打电话。→ 主句 I will call you（将来），when 从句 I arrive（现在，主将从现）。") +
      exLine([tk("The teacher said", "pred"), tk("that the earth goes round the sun", "clause") + "."], "老师说地球绕太阳转。→ 主句过去时，但从句是客观真理，用一般现在时 goes。") +
      exLine([tk("This is the book", "pred"), tk("that I bought yesterday", "clause") + "."], "这就是我昨天买的那本书。→ that 引导定语从句，从句时态 bought 独立（昨天）。") +
      "</div>" +

      '<div class="block"><h3><span class="tag">易错点</span></h3>' +
      "<p>① that vs what：that 不充当成分，what 必须作主语/宾语。缺宾语时，名词性从句里用 what 不用 that。</p>" +
      "<p>② 非限制性定语从句逗号后不能用 that，只能用 which / who。</p></div>" +

      '<div class="block"><h3><span class="tag">微型练习</span></h3>' +
      '<div class="prac"><p class="pq">选择：<i>____ she said made everyone think.</i>（A. That　B. What　C. Which）</p>' +
      '<p class="pans"><b>答案 B（What）</b>。<span class="why">为什么：从句 said 缺宾语，需要一个「能作宾语」的连接词，what 正合适；that 不作成分，which 是定语从句才用。</span></p></div></div>' +

      signalCard([
        { s: "连接词后从句缺主语/宾语", t: "名词性从句用 what（或定语从句用 which/who）" },
        { s: "连接词后从句完整", t: "that 引导名词性从句，只连接不作成分" },
        { s: "逗号 + 关系词", t: "非限制性定语从句，不能用 that" },
        { s: "if/when 条件时间从句 + 主句将来", t: "从句用一般现在时（主将从现）" },
        { s: "主句过去 + 宾语从句", t: "从句用过去时，但客观真理用一般现在" }
      ]) +
      "</section>";
    return html;
  }

  /* =========================================================
     模块六：非谓语动词
     ========================================================= */
  function m6() {
    var html =
      '<section class="mod" id="mod-M6"><div class="mod-head"><span class="mod-key">M6</span><h3 class="mod-title">非谓语动词：把动词压成修饰块</h3></div>' +
      '<p class="mod-sub">一个句子只能有一个谓语；再想用动词，就得把它「降级」成非谓语：to do、doing、done。判断用「四问」。</p>' +

      '<div class="block"><h3><span class="tag">四问判断法</span></h3>' +
      '<ol><li>① <b>逻辑主语是谁</b>？（这个动作是「谁」做的）</li>' +
      '<li>② <b>和谓语比，动作先后</b>？（同时 / 先发生 / 已完成）</li>' +
      '<li>③ <b>主动还是被动</b>？（逻辑主语做还是被做）</li>' +
      '<li>④ <b>在句中做什么成分</b>？（主语/宾语/表语/定语/状语/补语）</li></ol></div>' +

      '<div class="block"><h3><span class="tag">四种非谓语 · 逐个拆</span></h3>' +
      '<p><b>① 不定式 to do</b>——表「目的 / 将来要做」。功能：主语、宾语、表语、定语、状语、补语。</p>' +
      exLine([tk("To pass the exam", "nonf"), tk("she", "subj"), tk("reviews", "pred"), tk("every day", "adv") + "."], "为了通过考试，她每天复习。——to pass 表目的，逻辑主语 she。") +
      '<p><b>② 动名词 doing</b>——偏名词性质，表「习惯 / 抽象概念」。功能：主语、宾语、表语、定语。</p>' +
      exLine([tk("Reading", "subj"), tk("broadens", "pred"), tk("our minds", "obj") + "."], "阅读开阔思维。——reading 是动名词作主语。") +
      '<p><b>③ 现在分词 doing</b>——表「主动 / 正在进行」。功能：定语、状语、补语、表语。</p>' +
      exLine([tk("Students", "subj"), tk("taking part in activities", "attr"), tk("perform", "pred"), tk("better", "adv") + "."], "参加活动的学生表现更好。——taking… 现在分词作后置定语，逻辑主语 Students。") +
      '<p><b>④ 过去分词 done</b>——表「被动 / 已经完成」。功能：定语、状语、补语、表语。</p>' +
      exLine([tk("The book", "subj"), tk("written by him", "attr"), tk("became", "pred"), tk("popular", "predc") + "."], "他写的那本书变得很受欢迎。——written 过去分词作定语，表被动（书被写）。") +
      "</div>" +

      '<div class="block"><h3><span class="tag">易错点</span></h3>' +
      '<p><b>① remember to do vs remember doing</b>：remember <b>to do</b>（记得要去做，未做）；remember <b>doing</b>（记得做过，已做）。</p>' +
      '<p><b>② done vs being done</b>：done 表「被动且完成」；being done 表「被动且正在进行」。例：the problem <b>solved</b>（已解决的）vs the problem <b>being discussed</b>（正在被讨论的）。</p>' +
      '<p><b>③ 不定式作定语 vs 分词作定语</b>：不定式表「将来/目的」（a plan <b>to make</b>）；分词表「主动/进行/被动/完成」（a plan <b>made</b> by us）。</p></div>' +

      '<div class="block"><h3><span class="tag">非谓语 vs 谓语 辨析练习（5 句）</span></h3>' +
      '<div class="prac">' +
      '<p class="pq" style="font-family:var(--en-serif)">1. He kept ____ (talk) all morning.<br />2. ____ (Walk) in the park, she met an old friend.<br />3. The machine ____ (repair) yesterday works well now.<br />4. She plans ____ (visit) the museum.<br />5. The problem ____ (discuss) now is very important.</p>' +
      '<p class="pans"><b>答案</b>：1 talking（keep doing 固定搭配）；2 Walking（分词作状语，逻辑主语 she，主动）；3 repaired（过去分词作定语，被动「被修」）；4 to visit（plan to do 固定搭配）；5 being discussed（现在正被讨论，被动+进行）。<span class="why">判断要点：先看句子是否已有谓语，再决定空格是谓语还是非谓语，再四问定形式。</span></p>' +
      "</div></div>" +

      signalCard([
        { s: "句子已有谓语，再出现动词", t: "多半要降级为非谓语" },
        { s: "表目的/将来/计划", t: "用 to do" },
        { s: "作主语/宾语/习惯", t: "用 doing（动名词）" },
        { s: "主动且同时发生（修饰名词）", t: "用 doing（现在分词）" },
        { s: "被动或已完成（修饰名词）", t: "用 done（过去分词）" }
      ]) +
      "</section>";
    return html;
  }

  /* =========================================================
     综合拆句训练
     ========================================================= */
  var PARSE = [
    {
      no: "句 1 · 含从句",
      src: "Students who manage their time well often perform better at school because they learn to organize their study.",
      tokens: [
        ["Students", "subj"], ["who manage their time well", "clause"], ["often", "adv"],
        ["perform", "pred"], ["better", "adv"], ["at school", "adv"],
        ["because they learn to organize their study", "clause"]
      ],
      trunk: "主干：Students（谁）+ perform better（做什么/怎么样）——学生表现得更好。",
      roles: "Students 主语；perform 谓语；better 状语；at school 状语；who manage their time well 定语从句修饰 Students；because… 原因状语从句修饰主句。",
      pos: "名词 Students / 动词 perform·manage·learn / 副词 often·better / 代词 their·they / 连词 who·because / 介词 at·to / 冠词 the 省略",
      tense: "主句 perform（一般现在）；who 从句 manage（一般现在）；because 从句 learn（一般现在）。",
      clause: "who… 定语从句（who 作主语）；because… 原因状语从句（because 引导）。",
      nonf: "to organize 不定式，作 learn 的宾语，逻辑主语 they。",
      zh: "能管理好时间的学生在学校往往表现更好，因为他们学会了安排学习。",
      core: "去掉修饰后：Students perform better. ——最核心的意思就是「学生表现得更好」。"
    },
    {
      no: "句 2 · 含非谓语",
      src: "Facing a difficult exam, many students stay up late, hoping to improve their scores.",
      tokens: [
        ["Facing a difficult exam", "nonf"], ["many students", "subj"], ["stay up", "pred"],
        ["late", "adv"], ["hoping to improve their scores", "nonf"]
      ],
      trunk: "主干：many students（谁）+ stay up late（做什么）——许多学生熬夜。",
      roles: "many students 主语；stay up 谓语；late 状语；Facing a difficult exam 现在分词作状语（原因/伴随）；hoping to improve their scores 现在分词作状语（伴随/结果）。",
      pos: "名词 students / 动词 stay up / 副词 late / 非谓语 facing·hoping·to improve / 代词 their",
      tense: "主句 stay up（一般现在）；非谓语没有时态，靠与谓语的时间关系判断（同时进行）。",
      clause: "无从句。",
      nonf: "Facing… 现在分词，逻辑主语 many students，主动；hoping… 现在分词，逻辑主语 many students，主动；to improve 不定式，作 hoping 的宾语。",
      zh: "面对一场很难的考试，许多学生熬夜，希望能提高分数。",
      core: "去掉修饰后：Many students stay up late. ——核心意思「学生熬夜」。"
    },
    {
      no: "句 3 · 含完成时",
      src: "By the time the teacher arrived, the students had already finished the discussion.",
      tokens: [
        ["By the time the teacher arrived", "clause"], ["the students", "subj"],
        ["had finished", "pred"], ["already", "adv"], ["the discussion", "obj"]
      ],
      trunk: "主干：the students（谁）+ had finished（做什么）+ the discussion（做什么东西）——学生已完成讨论。",
      roles: "the students 主语；had finished 谓语；the discussion 宾语；already 状语；By the time… 时间状语从句。",
      pos: "名词 students·teacher·discussion / 动词 arrived·finished / 副词 already / 连词 by the time / 冠词 the",
      tense: "主句 had finished（过去完成）；从句 arrived（一般过去）。过去的过去：先完成讨论，后老师到。",
      clause: "By the time the teacher arrived 时间状语从句。",
      nonf: "无。",
      zh: "老师到达时，学生们已经完成了讨论。",
      core: "去掉修饰后：The students had finished the discussion. ——核心意思「学生已完成讨论」。"
    }
  ];

  function renderParse() {
    return PARSE.map(function (p) {
      var roles = p.roles;
      var rows = [
        ["主干还原", p.trunk],
        ["逐词成分", p.roles],
        ["词性", p.pos],
        ["时态", p.tense],
        ["从句", p.clause],
        ["非谓语", p.nonf],
        ["中文翻译", p.zh]
      ];
      var grid = rows.map(function (r) {
        return '<div class="pc-row"><b>' + r[0] + "</b><p>" + r[1] + "</p></div>";
      }).join("");
      return '<div class="parse-card"><div class="pc-no">' + esc(p.no) + "</div>" +
        '<p class="pc-src">' + p.tokens.map(function (t) { return tk(t[0], t[1]); }).join(" ") + "</p>" +
        '<div class="pc-grid">' + grid + "</div>" +
        '<p class="pc-core">' + esc(p.core) + "</p></div>";
    }).join("");
  }

  /* =========================================================
     30 天学习顺序
     ========================================================= */
  var PLAN = [
    { day: "第 1–5 天", title: "M1 词性 → M2 成分", body: "先打通「词性→成分」映射，建立「先找谓语、再找主语」的反射。这两块是地基，所有长句拆解都靠它。" },
    { day: "第 6–10 天", title: "M3 基础句型", body: "五种骨架 + There be。学会「动词定句型」，看到一个动词就知道它后面该不该接宾语、接什么。" },
    { day: "第 11–15 天", title: "M4 八大时态", body: "用「时间轴」记时态，重点啃一般过去 vs 现在完成、过去完成 vs 现在完成两组易混。" },
    { day: "第 16–22 天", title: "M5 从句", body: "先吃透「连接词 + 成分缺口判断」，再专项练时态呼应（主将从现、宾语从句时态）。" },
    { day: "第 23–27 天", title: "M6 非谓语", body: "用「四问判断法」练 to do / doing / done，尤其搞清逻辑主语和主动/被动。" },
    { day: "第 28–30 天", title: "综合拆句 + 自测", body: "拿真题长句做综合拆句，按「主干—修饰—连接」三层还原；再回头用「语法陪练台」循环刷 5 个模块的题。" }
  ];

  function renderPlan() {
    return '<div class="plan-steps">' + PLAN.map(function (s) {
      return '<div class="plan-step"><div class="ps-day">' + esc(s.day) + "</div>" +
        '<div class="ps-body"><h4>' + esc(s.title) + "</h4><p>" + esc(s.body) + "</p></div></div>";
    }).join("") + "</div>" +
      '<p class="map-note" style="margin-top:14px"><b>自测建议</b>：每学完一个模块，立刻去「语法陪练台」刷对应模块的题，做错的题记回错题本，第二天先重做错题再学新课。这样「学—练—纠错」闭环，比一口气看完六模块有效得多。</p>';
  }

  /* =========================================================
     组装
     ========================================================= */
  var MODULES = [
    { key: "M1", name: "词性", fn: m1 },
    { key: "M2", name: "句子成分", fn: m2 },
    { key: "M3", name: "基础句型", fn: m3 },
    { key: "M4", name: "八大时态", fn: m4 },
    { key: "M5", name: "从句与时态呼应", fn: m5 },
    { key: "M6", name: "非谓语动词", fn: m6 }
  ];

  function init() {
    document.getElementById("mapFlow").innerHTML = MAP_FLOW.map(function (c) {
      return '<div class="map-cell"><span class="k">' + c.k + "</span><b>" + esc(c.name) + "</b><span>" + esc(c.sub) + "</span></div>";
    }).join("");
    document.getElementById("mapNote").innerHTML = MAP_NOTE;

    document.getElementById("grNav").innerHTML = MAP_FLOW.map(function (c) {
      return '<a href="#mod-' + c.k + '"><span class="k">' + c.k + "</span>" + esc(c.name) + "</a>";
    }).join("");

    document.getElementById("modules").innerHTML = MODULES.map(function (m) { return m.fn(); }).join("");
    document.getElementById("parseOut").innerHTML = renderParse();
    document.getElementById("planOut").innerHTML = renderPlan();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
