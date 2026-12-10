/* ===========================================================
   同构四六级 · 阅读情景诊断教练
   五槽位情景映射系统：角色/动作/对象/结果/限定。
   覆盖选词填空、长篇匹配、仔细阅读；含同义替换词块库 + 交互诊断器。
   =========================================================== */

(function () {
  "use strict";

  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  /* =========================================================
     五槽位
     ========================================================= */
  var SLOTS = [
    { k: "角色", en: "WHO", q: "谁在行动？", desc: "人 / 机构 / 政策 / 技术 / 研究 / 群体" },
    { k: "动作", en: "DO", q: "做了什么？", desc: "动词或动词短语，精确到动作本身，不是领域" },
    { k: "对象", en: "TO", q: "落在谁/什么上？", desc: "动作的承受者" },
    { k: "结果/方向", en: "RESULT", q: "正面还是负面？", desc: "增强/削弱 · 上升/下降 · 支持/反对" },
    { k: "限定", en: "LIMIT", q: "范围/时间/条件？", desc: "all/most/some · already/will · if/when" }
  ];

  var SLOT_RULES = [
    '<span class="ok">✓ 正确</span> = 五个槽位与原文对应句<b>逐一对上</b>，且限定词没有偷偷放宽或收紧。',
    '<span class="no">✗ 错误</span> = 至少一个槽位被<b>偷换、缺失、放大、缩小或反向</b>。',
    '做题不是「读文章」，是「在原文里找一段能<b>演完这五个槽位的小剧场</b>」。',
    '如果某个选项演出来的动作，原文<b>根本没上演过</b>，就是无中生有。'
  ];

  /* =========================================================
     题型方法论
     ========================================================= */
  function mCloze() {
    return '<section class="method" id="m-cloze"><div class="method-head"><span class="method-key">①</span><h3 class="method-title">选词填空：先定空位角色，再找动作演员</h3></div>' +
      '<p class="method-sub">空格不是「缺一个词」，是「舞台上缺一个角色」。</p>' +

      '<div class="block"><h3><span class="tag">语法约束 · 硬槽位</span></h3>' +
      '<div class="rd-table"><table><tbody>' +
      '<tr><td class="w">情态动词后</td><td>动词原形</td></tr>' +
      '<tr><td class="w">冠词 / 形容词后</td><td>名词</td></tr>' +
      '<tr><td class="w">名词前</td><td>形容词</td></tr>' +
      '<tr><td class="w">完整句子后修饰动词</td><td>副词</td></tr>' +
      '<tr><td class="w">be / become 后</td><td>形容词 或 过去分词</td></tr>' +
      "</tbody></table></div>" +
      '<p>先判断空格角色（名词=谁/什么、动词=做什么、形容词=什么样的、副词=怎么做的），再看前后词的「剧情提示」决定它该演正面还是负面动作。</p></div>' +

      '<div class="block"><h3><span class="tag">搭配与情景 · 软槽位</span></h3>' +
      '<p><b>固定搭配优先级最高</b>：invest in / matter much / take measures / raise awareness of / contribute to / pose risks to。</p>' +
      '<p><b>上下文逻辑决定褒贬</b>：前文「选择过多」、后文「避免做决定」→ 空格大概率是负面心理状态（confused），不是 regular 或 crucial。</p></div>' +

      '<div class="block"><h3><span class="tag">类比动作</span></h3>' +
      '<div class="analogy">做完一个空，用一句话复述：<b>「这个空演的是 [角色] 对 [对象] 做了一个 [方向] 的动作。」</b>如果复述不通，说明词性对但语义槽位错。</div></div></section>';
  }

  function mMatch() {
    return '<section class="method" id="m-match"><div class="method-head"><span class="method-key">②</span><h3 class="method-title">长篇匹配：题干是剧情梗概，原文是分镜脚本</h3></div>' +
      '<p class="method-sub">匹配不是找相同词，是找「同一套角色—动作—对象」在不同镜头里的演出，85% 以上靠同义替换。</p>' +

      '<div class="block"><h3><span class="tag">定位动作</span></h3>' +
      '<p>优先圈题干中的<b>专有名词、数字、否定/比较词、核心名词和动词</b>。跳过整段精读，扫每段<b>首尾句 + 转折词</b>（but/however）——首尾句最易是答案出处。</p></div>' +

      '<div class="block"><h3><span class="tag">同义替换四层</span></h3>' +
      '<div class="rd-table"><table><tbody>' +
      '<tr><td class="w">单词层</td><td>important <span class="arrow">→</span> vital / crucial / essential；solve <span class="arrow">→</span> address<span class="lv">单词</span></td></tr>' +
      '<tr><td class="w">短语层</td><td>make full use of <span class="arrow">→</span> take advantage of；raises local business revenues <span class="arrow">→</span> boosts the economic fortunes<span class="lv">短语</span></td></tr>' +
      '<tr><td class="w">句式层</td><td>主动 ↔ 被动；肯定 ↔ 双重否定<span class="lv">句式</span></td></tr>' +
      '<tr><td class="w">概括层</td><td>题干是段落核心信息的压缩，原文用细节展开<span class="lv">概括</span></td></tr>' +
      "</tbody></table></div></div>" +

      '<div class="block"><h3><span class="tag">干扰项情景标签</span></h3>' +
      '<div class="dist-card"><h4>原词陷阱</h4><p>题干 pressure，段落也有 pressure，但动作是「increase work pressure」，方向相反，不是答案。</p></div>' +
      '<div class="dist-card"><h4>局部细节冒充主旨</h4><p>段落有题干个别词，但段落核心动作与题干无关。</p></div>' +
      '<div class="dist-card"><h4>重复匹配</h4><p>已匹配的段落必须标记，防止一题多填。</p></div></div>' +

      '<div class="block"><h3><span class="tag">类比动作</span></h3>' +
      '<div class="analogy">找到候选段落，不看「有没有原词」，而是把题干和该段各演一遍：<b>「题干的 [角色] 对 [对象] 做了 [动作]，结果是 [方向]。」</b>两边五槽位对得上，才是匹配。</div></div></section>';
  }

  function mCareful() {
    return '<section class="method" id="m-careful"><div class="method-head"><span class="method-key">③</span><h3 class="method-title">仔细阅读：原文是事实剧本，选项是演员简历</h3></div>' +
      '<p class="method-sub">正确答案几乎不会一字不差照搬原文，而是用同义替换「重新演一遍」。看到与原文几乎一字不差的选项，先警惕——那很可能是诱饵。</p>' +

      '<div class="block"><h3><span class="tag">题型与动作</span></h3>' +
      '<p><b>细节题</b>：题干问什么动作，原文演什么动作，选项必须演同一个动作。</p>' +
      '<p><b>因果题</b>：抓 because / since / lead to / result in / contribute to / be attributed to；转折词 but/however 后往往是作者真正的判断。</p>' +
      '<p><b>推断题</b>：只能在原文明确说过的动作基础上「走一步」，不能替作者写续集。may ≠ will，部分 ≠ 全部。</p>' +
      '<p><b>主旨题</b>：看首尾段 + 每段首句，答案必须覆盖全文多个段落的核心讨论，不能只抓一个片段。</p></div>' +

      '<div class="block"><h3><span class="tag">干扰项情景拆解（七种标签）</span></h3>' +
      '<div class="dist-card"><h4>无中生有</h4><p>原文没演过的动作，选项自己加了一场戏。<span class="ex">例：原文只说短视频信息「碎片化」，选项说「内容质量普遍很差」——原文从未评价质量。</span></p></div>' +
      '<div class="dist-card"><h4>过度推断</h4><p>原文演到「部分城市试行有效」，选项演成「全国全面推广」。</p></div>' +
      '<div class="dist-card"><h4>偷换主体/对象</h4><p>原文「年轻人更愿意接受新消费模式」，选项改成「所有人群都愿意」。</p></div>' +
      '<div class="dist-card"><h4>偷换动作</h4><p>原文 sign the contract，选项换成 review the agreement——动作不同。</p></div>' +
      '<div class="dist-card"><h4>正反混淆</h4><p>原文 flexibility，选项加「eliminates commuting stress」——原文没提，且绝对化。</p></div>' +
      '<div class="dist-card"><h4>范围篡改</h4><p>原文「elderly residents report the highest satisfaction」，选项「families with children」——原文提了，但不是 MOST。</p></div>' +
      '<div class="dist-card"><h4>张冠李戴</h4><p>多人观点 / 多项研究对应关系混乱，指代不明。</p></div></div>' +

      '<div class="block"><h3><span class="tag">绝对词警戒</span></h3>' +
      '<div class="abs-alert"><div class="abs-head">出现这些词，强制回原文验证同等强度</div>' +
      '<div class="abs-words">all · never · completely · only · eliminate · must</div>' +
      '<p style="margin-top:8px">原文只说 may / some / flexibility，选项一律不能升级为 will / all / elimination。</p></div></div></section>';
  }

  /* =========================================================
     同义替换词块库
     ========================================================= */
  var LEX_GROUPS = [
    { name: "重要 / 关键", words: [
      { src: "important", tgt: "crucial / significant / vital / essential" },
      { src: "matter much", tgt: "play a key role" }
    ]},
    { name: "解决 / 处理", words: [
      { src: "solve", tgt: "address / tackle / deal with" }
    ]},
    { name: "导致 / 结果", words: [
      { src: "result in", tgt: "give rise to / contribute to / lead to" },
      { src: "be attributed to", tgt: "be caused by / be due to" }
    ]},
    { name: "数量增多", words: [
      { src: "more and more", tgt: "a growing number of" }
    ]},
    { name: "有益 / 有害", words: [
      { src: "beneficial", tgt: "favorable / supportive" },
      { src: "detrimental", tgt: "unfavorable / harmful" },
      { src: "pose risks to", tgt: "threaten / endanger" }
    ]},
    { name: "利用 / 获益", words: [
      { src: "make full use of", tgt: "take advantage of / make the most of" },
      { src: "raises local business revenues", tgt: "boosts the economic fortunes" }
    ]},
    { name: "意识 / 措施", words: [
      { src: "raise awareness of", tgt: "draw attention to" },
      { src: "take measures", tgt: "take steps / take action" }
    ]},
    { name: "同意 / 强调", words: [
      { src: "agree", tgt: "be in favor of / support" },
      { src: "emphasize", tgt: "highlight / stress / attach importance to" }
    ]}
  ];

  function renderLex() {
    return LEX_GROUPS.map(function (g) {
      var chips = g.words.map(function (w) {
        return '<span class="lex-chip"><span class="src">' + esc(w.src) + '</span><span class="arrow">→</span>' + esc(w.tgt) + "</span>";
      }).join("");
      return '<div class="lex-group"><h4>' + esc(g.name) + '</h4><div class="lex-chips">' + chips + "</div></div>";
    }).join("");
  }

  /* =========================================================
     五槽位诊断器（交互）
     ========================================================= */
  var TYPE_HINT = {
    cloze: { name: "选词填空", slots: ["角色", "动作", "对象", "结果/方向", "限定"] },
    match: { name: "长篇匹配", slots: ["角色", "动作", "对象", "结果/方向", "限定"] },
    detail: { name: "仔细阅读 · 细节", slots: ["角色", "动作", "对象", "结果/方向", "限定"] },
    cause: { name: "仔细阅读 · 因果", slots: ["角色", "动作", "对象", "结果/方向", "限定"] },
    infer: { name: "仔细阅读 · 推断", slots: ["角色", "动作", "对象", "结果/方向", "限定"] },
    main: { name: "仔细阅读 · 主旨", slots: ["角色", "动作", "对象", "结果/方向", "限定"] }
  };

  function renderTool() {
    var typeOptions = Object.keys(TYPE_HINT).map(function (k) {
      return '<option value="' + k + '">' + esc(TYPE_HINT[k].name) + "</option>";
    }).join("");

    var slotInputs = function (prefix) {
      return SLOTS.map(function (s) {
        return '<div class="tool-input"><label>' + s.k + " · " + esc(s.q) + '</label><input type="text" id="' + prefix + "-" + s.en.toLowerCase() + '" placeholder="' + esc(s.desc) + '" /></div>';
      }).join("");
    };

    return '<div class="tool-step"><label>选择题型</label><select id="toolType">' + typeOptions + "</select></div>" +
      '<div class="tool-step"><label>原文对应句 / 段落（可选，帮助你定位）</label><textarea id="toolSrc" placeholder="粘贴原文关键句……"></textarea></div>' +
      '<div class="tool-step"><div class="tool-grid">' +
      '<div class="tool-col orig"><h4>原文演了什么（五个槽位）</h4>' + slotInputs("o") + "</div>" +
      '<div class="tool-col opt"><h4>你的选项演了什么（五个槽位）</h4>' + slotInputs("c") + "</div>" +
      "</div></div>" +
      '<div class="tool-step"><button class="btn" id="toolRun" type="button">并排比对 →</button></div>' +
      '<div class="tool-result" id="toolResult" hidden></div>';
  }

  function runTool() {
    var result = document.getElementById("toolResult");
    result.hidden = false;

    var labels = SLOTS.map(function (s) { return s.k; });
    var cells = SLOTS.map(function (s) {
      var o = document.getElementById("o-" + s.en.toLowerCase()).value.trim();
      var c = document.getElementById("c-" + s.en.toLowerCase()).value.trim();
      var ok = o && c && o === c;
      var none = !o && !c;
      var cls = ok ? "ok" : (none ? "" : "no");
      return '<div class="m-cell ' + cls + '"><b>' + esc(s.k) + "</b>" +
        '<span>原文: ' + esc(o || "—") + "</span><br /><span>选项: " + esc(c || "—") + "</span></div>";
    }).join("");

    // 找第一个不匹配槽位
    var firstBad = null;
    SLOTS.forEach(function (s) {
      var o = document.getElementById("o-" + s.en.toLowerCase()).value.trim();
      var c = document.getElementById("c-" + s.en.toLowerCase()).value.trim();
      if (firstBad === null && o && c && o !== c) firstBad = s.k;
    });

    var verdict;
    if (firstBad) {
      verdict = "第一个对不上的槽位是 <b>" + firstBad + "</b>。回原文检查：是不是这个槽位被偷换、放大、缩小或反向了？选项错误 = 至少一个槽位出问题。";
    } else if (cells.indexOf("no") === -1) {
      verdict = "五个槽位（已填的）都能对上——但要再核对<b>限定词</b>：原文说 some，选项不能是 all；原文说 may，选项不能是 will。";
    } else {
      verdict = "先把两边槽位都填全再比对。";
    }

    result.innerHTML = '<h4>五槽位并排比对</h4><div class="match">' + cells + "</div>" +
      '<p class="verdict">' + verdict + "</p>";
  }

  /* =========================================================
     导航
     ========================================================= */
  var NAV = [
    { id: "core", name: "五槽位框架" },
    { id: "m-cloze", name: "选词填空" },
    { id: "m-match", name: "长篇匹配" },
    { id: "m-careful", name: "仔细阅读" },
    { id: "tool", name: "诊断器" },
    { id: "lex", name: "词块库" }
  ];

  function init() {
    document.getElementById("slotGrid").innerHTML = SLOTS.map(function (s) {
      return '<div class="slot-cell"><span class="k">' + s.en + "</span><h4>" + esc(s.k) + "</h4><p>" + esc(s.desc) + '</p><span class="q">提问：' + esc(s.q) + "</span></div>";
    }).join("");
    document.getElementById("slotRule").innerHTML = '<h3>类比规则 · 判断流程</h3>' + SLOT_RULES.map(function (r) {
      return '<p class="rule-line">' + r + "</p>";
    }).join("");

    document.getElementById("rdNav").innerHTML = NAV.map(function (n) {
      return '<a href="#' + n.id + '"><span class="k">·</span>' + esc(n.name) + "</a>";
    }).join("");

    document.getElementById("methods").innerHTML = mCloze() + mMatch() + mCareful();
    document.getElementById("toolOut").innerHTML = renderTool();
    document.getElementById("lexOut").innerHTML = renderLex();

    document.getElementById("toolRun").addEventListener("click", runTool);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
