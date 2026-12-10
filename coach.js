/* ===========================================================
   同构四六级 · 语法带练台（四级教练）
   数据：五个微知识点，每个按「类比→情境→拆句→变式→归纳→复述」六步走。
   交互：先答后看、变式先猜后看、迁移造句、复盘入错题本（本地存储）。
   =========================================================== */

(function () {
  "use strict";

  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  /* ---------- 角色标签 ---------- */
  var ROLE_LABEL = {
    subj: "主语", pred: "谓语", obj: "宾语", predc: "表语", attr: "定语",
    adv: "状语", comp: "补语", app: "同位语", clause: "从句", nonf: "非谓语", mark: "标记词"
  };
  var ROLE_CLASS = {
    subj: "t-subj", pred: "t-pred", obj: "t-obj", predc: "t-predc", attr: "t-attr",
    adv: "t-adv", comp: "t-comp", app: "t-app", clause: "t-clause", nonf: "t-nonf", mark: "t-mark"
  };

  /* ---------- 数据 ---------- */
  var LESSONS = [
    {
      id: "voice",
      no: "01", tag: "语态", title: "被动语态：原宾语去哪了",
      goal: "练「主动 ↔ 被动」这一个转换：谓语动词怎么变、原宾语升到哪里、原主语退到哪里。",
      src: "The government should address the problem of air pollution.",
      srcZh: "政府应当处理空气污染问题。",
      srcNote: "素材取自站内刷题页「全科教练 · 教练台」address 词条例句。",
      ask: {
        q: "先答：这个句子的谓语动词是哪个？主干是「谁做什么」还是「谁被怎样」？",
        hint: "提示：找「能变时态 / 加 should 的那个动词」，再找它前面的名词。",
        dx: "谓语是 <b>should address</b>；主干是「谁做什么」——The government（主语）should address（谓语）the problem of air pollution（宾语）。原句是<b>主动</b>，宾语还好好待在动词后面。"
      },
      analogy: {
        like: "把主动句想成「投手把球投出去」：主语 the government 是投手，动词 address 是投球动作，宾语 the problem 是那颗球。改成被动，就像把镜头切到球——球变成主角，被投手投出去。",
        boundary: "类比边界：真实规则不是「镜头切换」这种文学说法，而是三条硬规则——① 原宾语提前当主语；② 谓语变成 be + 过去分词（这里 should be addressed）；③ 原主语退到 by 后面、作「执行者状语」，且常可省略。"
      },
      parse: {
        tokens: [
          { t: "The government", r: "subj" },
          { t: "should address", r: "pred" },
          { t: "the problem of air pollution", r: "obj" }
        ],
        rows: [
          { en: "The government", role: "主语（Subject）", note: "做「处理」这个动作的人。" },
          { en: "should address", role: "谓语（情态动词 + 动词原形）", note: "should 表「应当」，address = 处理、解决。" },
          { en: "the problem of air pollution", role: "宾语（Object）", note: "of air pollution 是介词短语，作 problem 的定语。" }
        ]
      },
      vars: [
        {
          label: "变式① · 换语态：主动 → 被动",
          from: "The government should address the problem of air pollution.",
          to: "The problem of air pollution should be addressed (by the government).",
          toZh: "空气污染问题应当（被政府）处理。",
          move: "谓语 <b>should address</b> → <b>should be addressed</b>（加 be + 过去分词）；原宾语 <b>the problem of air pollution</b> 升为<b>主语</b>；原主语 <b>the government</b> 退到 by 后、作<b>执行者状语</b>，可省略。",
          why: "被动的「宗」就是：宾语升主语、动词变 be + 过去分词、主语退 by 后。三条一条都不少。"
        },
        {
          label: "变式② · 换主语：政府 → 市政府",
          from: "The government should address the problem of air pollution.",
          to: "The city council should address the problem of air pollution.",
          toZh: "市政府应当处理空气污染问题。",
          move: "只换<b>主语</b> the government → the city council，谓语、宾语原封不动。",
          why: "换主语只是换「谁做」，主干结构「谁做什么」不变；句子成分各就各位，一个都没动。"
        },
        {
          label: "变式③ · 换时态：现在将来 → 一般过去",
          from: "The government should address the problem of air pollution.",
          to: "The government addressed the problem of air pollution last year.",
          toZh: "政府去年处理了空气污染问题。",
          move: "谓语 <b>should address</b> → <b>addressed</b>（一般过去时），句尾补一个<b>时间状语</b> last year。",
          why: "时态只改谓语动词的「形」，不改成分位置；主干仍是「政府处理问题」。"
        }
      ],
      zong: "主动变被动三步走：找原宾语 → 提到句首当主语 → 谓语变 be + 过去分词，原主语退到 by 后（可省略）。",
      transfer: { prompt: "把下面的主动句改成被动，再口述：主语是谁、谓语是什么、原宾语去了哪里。", starter: "Students clean the classroom every day." },
      check: [
        "我能说出谓语动词是哪个（should address / should be addressed）",
        "我能说出主干是「谁做什么」还是「谁被怎样」",
        "我能说出被动语态中原宾语去了哪里（升为句首主语）",
        "我能说出原主语去了哪里（by 后，作执行者状语）",
        "我能说出变化前后成分如何一一对应"
      ]
    },

    {
      id: "attributive",
      no: "02", tag: "从句", title: "定语从句：who/that 挂在哪",
      goal: "练「定语从句」这一个点：从句修饰谁、关系词在从句里充当什么成分。",
      src: "Students who take part in club activities often perform better at school.",
      srcZh: "参加社团活动的学生在学校里往往表现得更好。",
      srcNote: "素材取自站内刷题页「真题 · 信号词」阅读长难句示例。",
      ask: {
        q: "先答：这个句子的主句谓语是哪个？who 引导的部分修饰谁、在句中充当什么成分？",
        hint: "提示：先别管 who 那段，把主句的主谓找出来；who 那段是「挂在某个名词后面」的。",
        dx: "主句谓语是 <b>perform</b>；主干 = Students（主语）perform better（谓语 + 状语）。<b>who take part in club activities</b> 是<b>定语从句</b>，修饰前面的 <b>Students</b>；who 在从句里作<b>主语</b>。"
      },
      analogy: {
        like: "把定语从句想成「给名词贴身份证的备注」：Students 是名字，who take part in club activities 是备注栏——「哪些学生？参加社团的那些。」备注不是主角，是给主角补充信息的。",
        boundary: "类比边界：备注不是「独立句子」。规则是——关系词 who/that 必须紧跟它修饰的先行词 Students；who 在从句里顶替 Students 当主语，所以从句要有自己的谓语 take part in。"
      },
      parse: {
        tokens: [
          { t: "Students", r: "subj" },
          { t: "who take part in club activities", r: "clause" },
          { t: "often", r: "adv" },
          { t: "perform", r: "pred" },
          { t: "better", r: "adv" },
          { t: "at school", r: "adv" }
        ],
        rows: [
          { en: "Students", role: "主句主语（先行词）", note: "被定语从句修饰的名词叫「先行词」。" },
          { en: "who take part in club activities", role: "定语从句（修饰 Students）", note: "who 作从句主语，从句谓语是 take part in。" },
          { en: "perform", role: "主句谓语", note: "主句真正的动作。" },
          { en: "often / better / at school", role: "状语（频度 / 程度 / 地点）", note: "都修饰主句谓语 perform。" }
        ]
      },
      vars: [
        {
          label: "变式① · 换先行词：学生 → 青少年",
          from: "Students who take part in club activities often perform better at school.",
          to: "Teenagers who take part in club activities often perform better at school.",
          toZh: "参加社团活动的青少年在学校里往往表现得更好。",
          move: "换<b>主语 / 先行词</b> Students → Teenagers，定语从句不动，仍然修饰它。",
          why: "定语从句是「跟着先行词走」的备注，换先行词，备注自动改贴到新名词上。"
        },
        {
          label: "变式② · 换关系词：who → that",
          from: "Students who take part in club activities often perform better at school.",
          to: "Students that take part in club activities often perform better at school.",
          toZh: "（同①）",
          move: "关系词 <b>who → that</b>，成分不变，仍是定语从句、仍作从句主语。",
          why: "先行词是人时，who 和 that 常可互换；四级考的是「它是不是同一个成分」，不是考长得像不像。"
        },
        {
          label: "变式③ · 换非谓语：从句 → 现在分词",
          from: "Students who take part in club activities often perform better at school.",
          to: "Students taking part in club activities often perform better at school.",
          toZh: "（同①）",
          move: "定语从句 <b>who take part in…</b> 压缩成<b>现在分词短语</b> taking part in…，仍作后置定语；分词逻辑主语 = Students。",
          why: "从句和非谓语常能互换：从句有主语 who，非谓语没有、逻辑主语由先行词 Students 兼任。"
        }
      ],
      zong: "先找主句谓语（perform），再定主干（Students perform better），最后看 who 那段挂在哪个名词后面当定语。",
      transfer: { prompt: "用「先行词 + who 作主语的定语从句」造一句，写你身边的人。", starter: "People who exercise regularly often ____." },
      check: [
        "我能说出主句谓语是哪个（perform）",
        "我能说出主干（Students perform better）",
        "我能说出 who 从句修饰谁、充当什么成分（定语，修饰 Students）",
        "我能说出 who 在从句里充当什么成分（主语）",
        "我能说出从句变非谓语后逻辑主语是谁（Students）"
      ]
    },

    {
      id: "participle",
      no: "03", tag: "非谓语", title: "现在分词：逻辑主语是谁",
      goal: "练「现在分词作状语」这一个点：分词动作是谁做的、它和主句是什么关系。",
      src: "The plane crashed, killing all 200 people aboard.",
      srcZh: "飞机失事，机上 200 人全部遇难。",
      srcNote: "素材取自站内词库 aboard 词条例句（The plane crashed, killing all 200 people aboard.）。",
      ask: {
        q: "先答：主句谓语是哪个？killing 这个 -ing 分词的动作是谁做的（逻辑主语是谁）？",
        hint: "提示：-ing 分词没有自己的主语，它的「幕后主语」通常就是主句主语。",
        dx: "主句谓语是 <b>crashed</b>；<b>killing all 200 people aboard</b> 是现在分词短语、作<b>结果状语</b>，逻辑主语是主句主语 <b>the plane</b>（飞机坠毁「导致」机上 200 人遇难）。"
      },
      analogy: {
        like: "把现在分词想成「同一主角的第二个连续动作镜头」：主角 the plane 先 crashed（坠毁），紧接着又 killing（杀死/带走）了机上的 200 人。两个镜头，同一个主角。",
        boundary: "类比边界：分词不是「第二个谓语」，它是非谓语、不能独立成句。规则是——分词的逻辑主语默认等于主句主语；如果分词动作不是主句主语做的，就会产生「悬垂分词」，四级常考这个错。"
      },
      parse: {
        tokens: [
          { t: "The plane", r: "subj" },
          { t: "crashed", r: "pred" },
          { t: "killing all 200 people aboard", r: "nonf" }
        ],
        rows: [
          { en: "The plane", role: "主句主语", note: "也是分词 killing 的逻辑主语。" },
          { en: "crashed", role: "主句谓语（一般过去时）", note: "坠毁。" },
          { en: "killing all 200 people aboard", role: "现在分词短语（结果状语）", note: "aboard 是副词「在机上」，作 people 的后置定语。" }
        ]
      },
      vars: [
        {
          label: "变式① · 换主语：飞机 → 火车",
          from: "The plane crashed, killing all 200 people aboard.",
          to: "The train derailed, killing dozens of passengers.",
          toZh: "火车脱轨，数十名乘客遇难。",
          move: "换<b>主语</b> the plane → the train，谓语 crashed → derailed；分词逻辑主语自动变成 the train。",
          why: "分词的逻辑主语跟着主句主语走，主语换，逻辑主语就换。"
        },
        {
          label: "变式② · 换非谓语：分词 → 并列谓语",
          from: "The plane crashed, killing all 200 people aboard.",
          to: "The plane crashed and killed all 200 people aboard.",
          toZh: "（同原句）",
          move: "分词 <b>killing</b> → 并列谓语 <b>killed</b>（加 and）；原来一个谓语 + 一个非谓语，变成两个并列谓语。",
          why: "非谓语能「升级」成谓语（用连词连起来），也能「降级」回非谓语；成分性质变了，但意思和主角都不变。"
        },
        {
          label: "变式③ · 换语态：主动 → 被动",
          from: "The plane crashed, killing all 200 people aboard.",
          to: "All 200 people aboard were killed in the crash.",
          toZh: "机上 200 人全部在坠机中遇难。",
          move: "原句的<b>宾语</b>（分词里的 people）升为<b>主语</b>，谓语变 <b>were killed</b>（被动），in the crash 作<b>状语</b>。",
          why: "被动那条「宗」又出现了：宾语升主语、动词变 be + 过去分词。换角度（人被杀）不改事实。"
        }
      ],
      zong: "先找主句谓语（crashed），分词 killing 没有自己的主语，它的逻辑主语就是主句主语 the plane；分词动作与主句是「连续 / 结果」关系。",
      transfer: { prompt: "用「主句 + , 现在分词作结果/伴随状语」造一句，写一件连续发生的事。", starter: "The bus broke down, ____." },
      check: [
        "我能说出主句谓语是哪个（crashed）",
        "我能说出主干（The plane crashed）",
        "我能说出非谓语 killing 的逻辑主语是谁（the plane）",
        "我能说出 killing… 充当什么成分（结果状语）",
        "我能说出变被动后原宾语 people 去了哪里（升为句首主语）"
      ]
    },

    {
      id: "components",
      no: "04", tag: "句子成分", title: "主谓宾 + 定语 + 状语",
      goal: "练「找主干 + 认修饰」：谁是核心主谓宾，定语 / 状语各自挂在谁身上。",
      src: "Regular exercise makes a significant difference to your health.",
      srcZh: "规律锻炼对你的健康有显著影响。",
      srcNote: "素材取自站内刷题页「全科教练」significant 词条例句。",
      ask: {
        q: "先答：主干「谁做什么」是哪几个词？significant 和 to your health 分别修饰谁？",
        hint: "提示：先把「主语 + 谓语 + 宾语」抽出来，剩下的都是挂在它们身上的修饰。",
        dx: "主干 = <b>Regular exercise（主语）makes（谓语）a significant difference（宾语）</b>。significant 是<b>定语</b>、修饰 difference；to your health 是<b>状语</b>、修饰谓语 makes。"
      },
      analogy: {
        like: "把句子想成「一根主干 + 挂饰」：主干是树干（Regular exercise makes a difference），regular 是给 exercise 贴的标签，significant 是给 difference 贴的标签，to your health 是说明「对谁产生影响」的说明牌。",
        boundary: "类比边界：树干和挂饰的比喻只帮你看清「谁是核心、谁是修饰」。规则是——修饰词删掉后句子主干仍成立（Regular exercise makes a difference 是完整句）；但定语修饰名词、状语修饰动词，两者「贴的对象」不同，不能混。"
      },
      parse: {
        tokens: [
          { t: "Regular", r: "attr" },
          { t: "exercise", r: "subj" },
          { t: "makes", r: "pred" },
          { t: "a", r: "mark" },
          { t: "significant", r: "attr" },
          { t: "difference", r: "obj" },
          { t: "to your health", r: "adv" }
        ],
        rows: [
          { en: "Regular exercise", role: "主语", note: "regular 是定语，修饰 exercise；合起来作主语。" },
          { en: "makes", role: "谓语", note: "make a difference = 产生影响。" },
          { en: "a significant difference", role: "宾语", note: "significant 是定语，修饰 difference。" },
          { en: "to your health", role: "状语（介词短语）", note: "修饰谓语 makes，说明「对谁产生影响」。" }
        ]
      },
      vars: [
        {
          label: "变式① · 换宾语：健康 → 词汇量",
          from: "Regular exercise makes a significant difference to your health.",
          to: "Regular reading makes a significant difference to your vocabulary.",
          toZh: "规律阅读对你的词汇量有显著影响。",
          move: "换<b>宾语</b>（a significant difference 后面介词短语的宾语）health → vocabulary，主语 exercise → reading；主干结构不变。",
          why: "换「谁受影响」，只动状语里的名词；主谓宾的骨架一个都没挪。"
        },
        {
          label: "变式② · 换主语：名词 → 主语从句",
          from: "Regular exercise makes a significant difference to your health.",
          to: "What you do every day makes a significant difference to your health.",
          toZh: "你每天做的事对你的健康有显著影响。",
          move: "主语 <b>Regular exercise</b> → <b>主语从句 What you do every day</b>；谓语 makes 随主语从句用单数。",
          why: "主语从句整体当一个「名词」用，充当主语；主谓宾骨架不变，只是主语变「长」了。"
        },
        {
          label: "变式③ · 换语态：主动 → 被动",
          from: "Regular exercise makes a significant difference to your health.",
          to: "A significant difference is made to your health by regular exercise.",
          toZh: "（被动：健康上的显著影响由规律锻炼带来）",
          move: "原宾语 <b>a significant difference</b> 升为<b>主语</b>，谓语 <b>makes → is made</b>，原主语 regular exercise 退到 by 后。",
          why: "又见那条「宗」：宾语升主语、be + 过去分词、原主语退 by 后。significant 仍作定语、修饰 difference。"
        }
      ],
      zong: "先找谓语动词 makes，再定主干（谁 makes 什么 difference），最后看修饰挂在哪——定语贴名词（regular→exercise，significant→difference），状语贴动词（to your health→makes）。",
      transfer: { prompt: "造一句「主 + make(s) a difference to + 名词」，并口述定语和状语各挂在哪。", starter: "Small habits make ____ to ____." },
      check: [
        "我能说出谓语是哪个（makes）",
        "我能说出主干（Regular exercise makes a difference）",
        "我能说出 regular / significant 是定语、修饰哪个名词",
        "我能说出 to your health 是状语、修饰哪个动词",
        "我能说出换被动后原宾语 a significant difference 去了哪里"
      ]
    },

    {
      id: "gerund",
      no: "05", tag: "词汇·搭配", title: "contribute to：to 是介词",
      goal: "练「contribute to + 动名词」这一个搭配：to 是介词不是不定式，后接名词 / -ing。",
      src: "Everyone can contribute to protecting the environment.",
      srcZh: "人人都能为保护环境出一份力。",
      srcNote: "素材取自站内刷题页「全科教练」contribute 词条例句。",
      ask: {
        q: "先答：contribute to 里的 to 是「不定式 to do」还是「介词」？protecting the environment 在句中充当什么成分？",
        hint: "提示：介词后面只能接名词性成分；如果 to 是不定式，后面该跟动词原形 protect。",
        dx: "这里的 to 是<b>介词</b>，不是不定式；所以后面接<b>动名词 protecting the environment</b>，作 to 的宾语。contribute to 整体是谓语。protecting 的逻辑主语泛指「人人」。"
      },
      analogy: {
        like: "把 contribute to 想成「往募捐箱投一份」：to 是「投向」的方向牌，方向牌后面要放一个「东西」（名词性质），所以放 protecting（把动作名词化成『保护环境这件事』）。",
        boundary: "类比边界：不是所有 to 都是介词。规则是——若 to 是不定式符号，后面跟动词原形（want to protect）；若 to 是介词（contribute to / look forward to / object to），后面只能接名词或 -ing。判断靠「记搭配」，不靠猜。"
      },
      parse: {
        tokens: [
          { t: "Everyone", r: "subj" },
          { t: "can contribute to", r: "pred" },
          { t: "protecting the environment", r: "nonf" }
        ],
        rows: [
          { en: "Everyone", role: "主语", note: "人人、每个人。" },
          { en: "can contribute to", role: "谓语（情态动词 + 动词短语）", note: "contribute to = 为……出力；to 是介词。" },
          { en: "protecting the environment", role: "动名词短语（介词 to 的宾语）", note: "逻辑主语泛指 people（人人）。" }
        ]
      },
      vars: [
        {
          label: "变式① · 换宾语：动名词 → 名词",
          from: "Everyone can contribute to protecting the environment.",
          to: "Everyone can contribute ideas to the project.",
          toZh: "人人都能为项目贡献想法。",
          move: "宾语由<b>动名词短语</b> protecting the environment → <b>名词</b> ideas，并多一个介词短语 to the project 作状语。",
          why: "to 后面「名词性质」的东西都能放：-ing 和普通名词都行，规则不变。"
        },
        {
          label: "变式② · 换主语：人人 → 学生",
          from: "Everyone can contribute to protecting the environment.",
          to: "Every student can contribute to protecting the environment.",
          toZh: "每位学生都能为保护环境出一份力。",
          move: "换<b>主语</b> Everyone → Every student，谓语、宾语都不动。",
          why: "换主语只是换「谁出力」，contribute to + 动名词 这个搭配是「宗」，不随主语变。"
        },
        {
          label: "变式③ · 换情态：can → should",
          from: "Everyone can contribute to protecting the environment.",
          to: "Everyone should contribute to protecting the environment.",
          toZh: "人人都应当为保护环境出一份力。",
          move: "情态动词 <b>can → should</b>，语气从「能」变「应当」；谓语其余部分、宾语都不动。",
          why: "换情态只改「语气」，不改成分；contribute to + 动名词 依然稳稳作谓语 + 宾语。"
        }
      ],
      zong: "看到 to + 动词，先判断 to 是「不定式」还是「介词」：contribute to / look forward to / object to 里的 to 是介词，后面接名词或 -ing。",
      transfer: { prompt: "用 contribute to + 动名词 造一句，写你能为班级/社区出一份力的事。", starter: "I can contribute to ____ (-ing) ____." },
      check: [
        "我能说出谓语是哪个（can contribute to）",
        "我能说出主干（Everyone can contribute to protecting the environment）",
        "我能说出 protecting the environment 充当什么成分（to 的宾语）",
        "我能说出 to 是介词还是不定式（介词）",
        "我能说出非谓语 protecting 的逻辑主语（泛指人）"
      ]
    }
  ];

  /* ---------- 存储 ---------- */
  var KEY = "coach_progress_v1";
  var S = { done: {}, review: [] };
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); S = { done: o.done || {}, review: o.review || [] }; }
    } catch (e) { S = { done: {}, review: [] }; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 忽略 */ }
  }

  /* ---------- 渲染工具 ---------- */
  function parseLineHTML(parse) {
    var toks = parse.tokens.map(function (tk) {
      return '<span class="tok ' + (ROLE_CLASS[tk.r] || "") + '" title="' + esc(ROLE_LABEL[tk.r] || "") + '">' + esc(tk.t) + "</span>";
    }).join("");
    var tags = parse.tokens.map(function (tk) {
      return '<span class="pt">' + esc(tk.t) + " = " + esc(ROLE_LABEL[tk.r] || "") + "</span>";
    }).join("");
    var rows = parse.rows.map(function (r) {
      return '<div class="pg-row"><b>' + esc(r.en) + '</b><span class="pg-role">' + esc(r.role) + " · " + esc(r.note) + "</span></div>";
    }).join("");
    return '<div class="parse-line">' + toks + "</div>" +
      '<div class="parse-tags">' + tags + "</div>" +
      '<div class="parse-grid">' + rows + "</div>";
  }

  function varsHTML(lesson) {
    return lesson.vars.map(function (v, i) {
      return '<div class="var-box">' +
        '<p class="sec-label" style="margin:0 0 6px">' + esc(v.label) + "</p>" +
        '<p class="var-src">' + esc(v.from) + "</p>" +
        '<div class="var-arrow">↓ 变成 ↓</div>' +
        '<p class="var-src">' + esc(v.to) + '<span class="zh">' + esc(v.toZh) + "</span></p>" +
        '<div class="ask-btns" style="margin-top:8px">' +
        '<button class="btn ghost small" type="button" data-reveal="varmove' + i + '">我先说成分怎么变 →</button>' +
        "</div>" +
        '<div class="reveal-box" id="varmove' + i + '" hidden>' +
        '<p class="rb-label">成分怎么变</p><p class="var-move">' + v.move + "</p>" +
        '<p class="rb-label" style="margin-top:8px">为什么</p><p class="var-move">' + v.why + "</p>" +
        "</div></div>";
    }).join("");
  }

  function renderLesson(id) {
    var lesson = null;
    for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) lesson = LESSONS[i];
    if (!lesson) return;

    var done = !!S.done[id];
    var mastery = done ? (S.done[id].mastery || 0) : 0;

    var checkItems = lesson.check.map(function (c, i) {
      var checked = done && S.done[id].checks && S.done[id].checks[i] ? " checked" : "";
      return '<label><input type="checkbox" data-check="' + i + '"' + checked + " /> <span>" + esc(c) + "</span></label>";
    }).join("");

    var html =
      '<div class="lesson-head">' +
      '<p class="sec-label">TODAY · ' + esc(lesson.no) + " / 0" + LESSONS.length + " · " + esc(lesson.tag) + "</p>" +
      '<h2>' + esc(lesson.title) + "</h2>" +
      '<p class="lh-goal">① 今日微目标：<b>' + esc(lesson.goal) + "</b></p>" +
      '<div class="lh-meta"><span>约 15 分钟</span><span>六步：类比 → 情境 → 拆句 → 变式 → 归纳 → 复述</span></div>' +
      "</div>" +

      '<div class="step"><div class="step-head"><span class="step-no">② 网站素材</span><h3 class="step-title">先读这一句</h3></div>' +
      '<p class="step-sub">' + esc(lesson.srcNote) + "</p>" +
      '<div class="src-sentence">' + esc(lesson.src) + '<span class="zh">' + esc(lesson.srcZh) + "</span></div></div>" +

      '<div class="step"><div class="step-head"><span class="step-no">③ 先答区</span><h3 class="step-title">你先说，我再诊断</h3></div>' +
      '<div class="ask-area"><p class="ask-q">' + esc(lesson.ask.q) + "</p>" +
      '<p class="ask-hint">' + esc(lesson.ask.hint) + "</p>" +
      '<div class="ask-btns"><button class="btn" type="button" data-reveal="dx">我答完了，看诊断</button></div>' +
      '<div class="reveal-box" id="dx" hidden><p class="rb-label">诊断</p><p style="margin:0">' + lesson.ask.dx + "</p></div></div></div>" +

      '<div class="step"><div class="step-head"><span class="step-no">④ 类比情境</span><h3 class="step-title">生活类比 + 边界</h3></div>' +
      '<div class="analogy">' +
      '<div class="an-box"><h4>类比 · 帮你理解</h4><p>' + esc(lesson.analogy.like) + "</p></div>" +
      '<div class="an-box an-boundary"><h4>类比边界 · 回到规则</h4><p>' + esc(lesson.analogy.boundary) + "</p></div>" +
      "</div></div>" +

      '<div class="step"><div class="step-head"><span class="step-no">⑤ 成分拆解</span><h3 class="step-title">主干 + 修饰，一个都不漏</h3></div>' +
      parseLineHTML(lesson.parse) +
      "</div>" +

      '<div class="step"><div class="step-head"><span class="step-no">⑥ 变式推演</span><h3 class="step-title">三连变：每变一次，先猜再核对</h3></div>' +
      '<p class="step-sub">围绕同一个核心意思，做三种变化。每次先点「我先说」，说出成分怎么变，再点开核对。</p>' +
      varsHTML(lesson) +
      "</div>" +

      '<div class="step"><div class="step-head"><span class="step-no">⑦ 一句话「宗」</span><h3 class="step-title">万变不离其宗</h3></div>' +
      '<div class="zong-card"><p class="zong-label">宗 · 判断流程 / 口诀</p><p>' + esc(lesson.zong) + "</p></div></div>" +

      '<div class="step"><div class="step-head"><span class="step-no">⑧ 迁移练习</span><h3 class="step-title">你用同类结构造一句</h3></div>' +
      '<div class="transfer-area"><p style="margin:0 0 8px">' + esc(lesson.transfer.prompt) + "</p>" +
      '<p class="ask-hint" style="margin:0 0 8px">开头提示：' + esc(lesson.transfer.starter) + "</p>" +
      '<textarea id="transferText" placeholder="在这里写下你的句子，然后口述成分……"></textarea></div></div>' +

      '<div class="step"><div class="step-head"><span class="step-no">⑨ 复盘</span><h3 class="step-title">万变不离其宗 · 自检清单</h3></div>' +
      '<p class="step-sub">逐条勾选。勾不全，就回到缺的那一处再看一眼，不要糊弄。</p>' +
      '<div class="checklist" id="checkList">' + checkItems + "</div>" +

      '<div class="review-form" id="reviewForm">' +
      '<label>错因（我卡在哪：词义 / 搭配 / 句法 / 语境）<input type="text" id="rvCause" value="' + esc(done ? (S.done[id].cause || "") : "") + '" placeholder="例：我把 to 当成不定式了" /></label>' +
      '<label>掌握度（1 生疏 ↔ 5 能独立口述）<select id="rvMastery">' +
      [1, 2, 3, 4, 5].map(function (n) {
        return '<option value="' + n + '"' + (mastery === n ? " selected" : "") + ">" + n + "</option>";
      }).join("") +
      "</select></label>" +
      '<div class="ask-btns"><button class="btn" id="saveReviewBtn" type="button">存入错题本 / 复盘</button></div>' +
      "</div></div>" +

      '<div class="lesson-nav"><button class="btn ghost" id="backPickBtn" type="button">← 换一个点</button></div>';

    var view = $("#lessonView");
    view.innerHTML = html;
    view.hidden = false;
    $("#pickPanel").hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- 选择器 ---------- */
  function renderPicks() {
    var grid = $("#lessonGrid");
    grid.innerHTML = LESSONS.map(function (l) {
      var done = !!S.done[l.id];
      return '<button class="lesson-card' + (done ? " done" : "") + '" type="button" data-id="' + l.id + '">' +
        '<span class="lc-no">' + l.no + "</span>" +
        '<span class="lc-tag">' + esc(l.tag) + "</span>" +
        "<h3>" + esc(l.title) + "</h3>" +
        "<p>" + esc(l.goal) + "</p></button>";
    }).join("");
  }

  function renderStats() {
    var ids = LESSONS.map(function (l) { return l.id; });
    var doneCount = ids.filter(function (id) { return !!S.done[id]; }).length;
    var mastered = ids.filter(function (id) { return S.done[id] && S.done[id].mastery >= 4; }).length;
    var review = S.review.length;
    $("#statDone").textContent = doneCount;
    $("#statMastered").textContent = mastered;
    $("#statReview").textContent = review;
  }

  function renderReviewBook() {
    var list = $("#reviewList");
    if (!S.review.length) {
      list.innerHTML = '<p class="review-empty">还没有复盘记录。带练一次、点「存入错题本 / 复盘」，这里就会长出一条字段。</p>';
      return;
    }
    list.innerHTML = S.review.map(function (r, i) {
      return '<div class="review-item"><div class="ri-head">' +
        '<h4 class="ri-title">' + esc(r.title) + '</h4>' +
        '<span class="ri-mastery">掌握度 ' + esc(r.mastery) + "/5 · " + esc(r.time) + "</span></div>" +
        '<div class="ri-field"><b>原题</b>' + esc(r.src) + "</div>" +
        '<div class="ri-field"><b>错因</b>' + esc(r.cause || "—") + "</div>" +
        '<div class="ri-field"><b>核心规则</b>' + esc(r.zong) + "</div>" +
        '<div class="ri-field"><b>类比</b>' + esc(r.analogy) + "</div>" +
        '<div class="ri-field"><b>变式</b>' + esc(r.vars) + "</div>" +
        "</div>";
    }).join("");
  }

  function exportReview() {
    if (!S.review.length) { window.alert("还没有复盘记录可导出。"); return; }
    var text = S.review.map(function (r) {
      return ["# " + r.title + "（" + r.time + "）",
        "原题：" + r.src,
        "错因：" + (r.cause || "—"),
        "核心规则：" + r.zong,
        "类比：" + r.analogy,
        "变式：" + r.vars,
        "掌握度：" + r.mastery + "/5"].join("\n");
    }).join("\n\n---\n\n");
    var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "复盘记录.txt";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  /* ---------- 事件绑定（事件委托） ---------- */
  function bind() {
    $("#lessonGrid").addEventListener("click", function (e) {
      var card = e.target.closest(".lesson-card");
      if (card) renderLesson(card.dataset.id);
    });

    $("#lessonView").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-reveal]");
      if (btn) {
        var target = document.getElementById(btn.dataset.reveal);
        if (target) { target.hidden = !target.hidden; btn.hidden = true; }
        return;
      }
      if (e.target.closest("#backPickBtn")) {
        $("#lessonView").hidden = true;
        $("#pickPanel").hidden = false;
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      if (e.target.closest("#saveReviewBtn")) {
        saveReview();
      }
    });

    $("#exportReviewBtn").addEventListener("click", exportReview);
    $("#clearReviewBtn").addEventListener("click", function () {
      if (!S.review.length) return;
      if (!window.confirm("清空全部复盘记录？")) return;
      S.review = [];
      save(); renderReviewBook(); renderStats();
    });
  }

  function currentLessonId() {
    // 从当前 lesson 视图反推：直接取最后一个渲染的 id（存全局）
    return _curId;
  }
  var _curId = null;

  function saveReview() {
    var id = _curId;
    if (!id) return;
    var lesson = null;
    for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) lesson = LESSONS[i];
    if (!lesson) return;

    var checks = [];
    var nodes = $("#checkList").querySelectorAll("input[data-check]");
    for (var k = 0; k < nodes.length; k++) checks.push(nodes[k].checked);

    var cause = $("#rvCause").value.trim();
    var mastery = parseInt($("#rvMastery").value, 10) || 1;
    var transfer = $("#transferText").value.trim();

    S.done[id] = { mastery: mastery, cause: cause, checks: checks, transfer: transfer };

    var timeStr = new Date().toLocaleString("zh-CN", { hour12: false });
    var varsSummary = lesson.vars.map(function (v) { return v.to; }).join("；");
    S.review.push({
      title: lesson.tag + " · " + lesson.title,
      src: lesson.src,
      cause: cause,
      zong: lesson.zong,
      analogy: lesson.analogy.like,
      vars: varsSummary,
      mastery: mastery,
      transfer: transfer,
      time: timeStr
    });

    save(); renderStats(); renderReviewBook();
    var btn = $("#saveReviewBtn");
    var old = btn.textContent;
    btn.textContent = "✓ 已存入";
    setTimeout(function () { btn.textContent = old; }, 1400);
  }

  /* ---------- 初始化 ---------- */
  function init() {
    load();
    renderPicks();
    renderStats();
    renderReviewBook();
    bind();
  }

  // 覆盖 renderLesson 里记录当前 id
  var _origRender = renderLesson;
  renderLesson = function (id) { _curId = id; _origRender(id); };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
