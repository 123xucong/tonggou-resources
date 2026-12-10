/* ===========================================================
   同构四六级 · 词汇知识点模式分类图谱
   数据：6 大维度 + 6 个子工具 + 30 天优先级。
   内容按 CET-4 真题考查方式归类（非字母表）。
   =========================================================== */

(function () {
  "use strict";

  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  var TAG = {
    cloze: "选词填空·词性判断",
    read: "阅读·同义替换",
    listen: "听力·场景识别",
    write: "写作/翻译·搭配输出"
  };

  function ttag(key) {
    var cls = { cloze: "cloze", read: "read", listen: "listen", write: "write" }[key] || "";
    return '<span class="ttag ' + cls + '">' + esc(TAG[key] || key) + "</span>";
  }

  /* =========================================================
     优先级
     ========================================================= */
  var PRIORITY = [
    { k: "F", name: "写译搭配", rank: 1 },
    { k: "D", name: "派生词族", rank: 2 },
    { k: "A", name: "熟词生义", rank: 3 },
    { k: "E", name: "听力场景", rank: 4 },
    { k: "C", name: "近义词", rank: 5 },
    { k: "B", name: "形近词", rank: 6 }
  ];
  var PRIORITY_NOTE =
    '30 天拼的是「背了就能在卷面上换分」的转化率，不是「背得最全」。' +
    '<b>F 写译搭配</b>排第一：写译占 30% 且是主动输出，背一个搭配就能直接写进句子里，转化路径最短。' +
    '<b>D 派生词族</b>紧随其后：选词填空本质是「靠后缀定词性」的游戏，一个词根带一串词，一分投入多题产出。' +
    '<b>A 熟词生义</b>是阅读和听力的隐形失分点，但总量可控，值得第 2–3 周集中歼灭。' +
    '<b>E 听力场景词</b>权重虽大，但词必须配合「听」才有效，建议边听边背。' +
    '<b>C 近义词</b>偏精细，适合基础已稳时精修；<b>B 形近词</b>考频稀疏，最后扫一遍即可。' +
    '口诀：先拿写译和词性信号的分，再补熟词生义的坑，听力边听边背，形近词最后扫尾。';

  /* =========================================================
     A. 熟词生义
     ========================================================= */
  var A_WORDS = [
    { w: "address", pos: "v.", known: "n. 地址", meaning: "<b>处理、解决</b>；向…讲话", coll: "address the issue / a problem", tag: "read" },
    { w: "course", pos: "n.", known: "课程", meaning: "<b>过程、进程</b>；一道菜", coll: "in the course of", tag: "read" },
    { w: "fine", pos: "n./v.", known: "adj. 好的", meaning: "<b>罚款</b>", coll: "pay a fine / be fined for", tag: "listen" },
    { w: "check", pos: "n.", known: "v. 检查", meaning: "<b>支票</b>；托运", coll: "cash a check / check baggage", tag: "listen" },
    { w: "plant", pos: "n.", known: "植物", meaning: "<b>工厂</b>", coll: "a power / manufacturing plant", tag: "listen" },
    { w: "bill", pos: "n.", known: "账单", meaning: "<b>法案</b>；钞票", coll: "pass / approve a bill", tag: "read" },
    { w: "minute", pos: "adj.", known: "n. 分钟", meaning: "<b>极小的</b>（读 /maɪˈnjuːt/）", coll: "minute details", tag: "read" },
    { w: "spring", pos: "n./v.", known: "春天", meaning: "<b>泉水</b>；弹簧；跳", coll: "hot spring", tag: "listen" }
  ];

  var A_TOOL = [
    { w: "address", pos: "v.", known: "n. 地址", nnew: "处理、解决（也作「向…讲话」）",
      absurd: "当它前面是情态动词/主语是人、后面直接跟 the problem / the issue 时，「地址这个问题」讲不通。逻辑荒谬点：政府怎么能「地址」污染问题？",
      ex: "The government should address the problem of air pollution.", exzh: "政府应处理空气污染问题。",
      syn: "solve / deal with / tackle", anchor: "address = 把「问题」投递到处理台。" },
    { w: "course", pos: "n.", known: "课程", nnew: "过程、进程（in the course of）",
      absurd: "出现在 in the ___ of 结构里、或前面不是「上课」语境时，「课程」讲不通。",
      ex: "In the course of the study, researchers collected data.", exzh: "研究过程中，研究者收集数据。",
      syn: "during / in the process of", anchor: "course 是一条「走的路」：课程是求学之路，进程是时间之路。" },
    { w: "fine", pos: "n./v.", known: "adj. 好的、晴朗的", nnew: "罚款",
      absurd: "前面是 pay / get / be fined 时，「付一个『好』」讲不通 → 罚款。",
      ex: "Drivers who park illegally will be fined.", exzh: "违规停车将被罚款。",
      syn: "penalty（罚金）", anchor: "犯错要 fine 你一笔钱——好的东西和罚款，都是「结算」。" },
    { w: "check", pos: "n.", known: "v. 检查", nnew: "支票（美式）；托运（行李）",
      absurd: "前面是 cash / write a 时是「支票」；机场语境 check + baggage 是「托运」。",
      ex: "He paid by check. Please check your luggage at the counter.", exzh: "他开支票付款；请在柜台托运行李。",
      syn: "支票 = bank draft；托运 = register", anchor: "check 是一张「要核对」的纸，也是「交给柜台核对」的箱子。" },
    { w: "plant", pos: "n.", known: "n. 植物；v. 种植", nnew: "工厂（power / manufacturing plant）",
      absurd: "前面是 power / nuclear / manufacturing 时，「种一个电厂」讲不通 → 工厂。",
      ex: "The new power plant will provide electricity for the city.", exzh: "新电厂将为这座城市供电。",
      syn: "factory / mill", anchor: "plant 是「种」出来的：植物长地上，工厂「种」在工业园里。" },
    { w: "bill", pos: "n.", known: "账单", nnew: "法案；钞票",
      absurd: "前面是 pass / approve / sign 时是「法案」；前面有金额数词时是「钞票」。",
      ex: "Congress passed the bill last month.", exzh: "国会上月通过了该法案。",
      syn: "法案 = law / act；钞票 = note", anchor: "bill 是一张「要签字生效」的纸：账单签了付钱，法案签了成法律。" }
  ];

  /* =========================================================
     B. 形近词辨析
     ========================================================= */
  var B_WORDS = [
    { w: "adapt / adopt / adept", pos: "v. / v. / adj.", meaning: "适应·改编 ‖ 采纳·收养 ‖ 熟练的", tag: "cloze" },
    { w: "affect / effect", pos: "v. / n.", meaning: "影响(动) ‖ 效果(名)", tag: "cloze" },
    { w: "complement / compliment / comply", pos: "v./n. / n./v. / v.", meaning: "补充 ‖ 赞美 ‖ 遵守(with)", tag: "read" },
    { w: "considerable / considerate", pos: "adj. / adj.", meaning: "相当大的 ‖ 体贴的", tag: "cloze" },
    { w: "preserve / conserve / reserve / deserve", pos: "v.×4", meaning: "保原状 ‖ 省资源 ‖ 预订保留 ‖ 应得", tag: "read" },
    { w: "sensible / sensitive", pos: "adj. / adj.", meaning: "明智的 ‖ 敏感的(to)", tag: "listen" },
    { w: "principle / principal", pos: "n. / adj.+n.", meaning: "原则 ‖ 主要的/校长", tag: "cloze" },
    { w: "arise / arouse / rise / raise", pos: "vi. / vt. / vi. / vt.", meaning: "出现 ‖ 激起 ‖ 上升 ‖ 举起·提高", tag: "cloze" }
  ];

  var B_TOOL = [
    { words: ["adapt", "adopt", "adept"],
      pos: "adapt(v.)、adopt(v.)、adept(adj.)——若空在名词前缺形容词，排除 adapt/adopt；若缺谓语动词，排除 adept。",
      coll: "adapt <b>to</b> / adopt <b>a plan · a child</b> / be adept <b>at</b>",
      meaning: "adapt「适应/改编」，adopt「采纳/收养」，adept「熟练的」",
      q: "After moving abroad, it took her a year to ____ to the new culture.",
      opts: "A. adopt　B. adapt　C. adept",
      ans: "B. adapt",
      exclude: "空后是 to，只有 adapt to 是固定搭配；adopt 后接名词，adept 是形容词不能作谓语。" },
    { words: ["affect", "effect"],
      pos: "affect(v.)、effect(n.)。",
      coll: "affect <b>sb/sth</b>（直接及物）/ have an effect <b>on</b>",
      meaning: "a 是动词去作用，e 是名词出结果",
      q: "Lack of sleep can have a serious ____ on your health.",
      opts: "A. affect　B. effect",
      ans: "B. effect",
      exclude: "空格在 a serious（冠词+形容词）后、on 前，缺名词；affect 是动词，语法信号直接排除。" },
    { words: ["complement", "compliment", "comply"],
      pos: "complement(v./n.)、compliment(n./v.)、comply(v.)。",
      coll: "complement each other / pay a compliment <b>to</b> / comply <b>with</b>",
      meaning: "complement「补充使完整」，compliment「赞美」，comply「遵守」",
      q: "All employees must ____ with the company's safety rules.",
      opts: "A. complement　B. compliment　C. comply",
      ans: "C. comply",
      exclude: "空后是 with，只有 comply with 搭配成立；另两个后不接 with。" },
    { words: ["considerable", "considerate"],
      pos: "都是 adj.。",
      coll: "a considerable <b>amount/difference</b> / be considerate <b>of/to</b>（+人）",
      meaning: "considerable「相当大的」，considerate「体贴的」",
      q: "She is always ____ of her roommates' feelings.",
      opts: "A. considerable　B. considerate",
      ans: "B. considerate",
      exclude: "of + feelings（人的感受）要「体贴」；considerable 修饰数量/程度，不接人的感受。" },
    { words: ["preserve", "conserve", "reserve", "deserve"],
      pos: "都是 v.。",
      coll: "preserve <b>food/the environment</b> / conserve <b>energy</b> / reserve <b>a table</b> / deserve <b>to win</b>",
      meaning: "preserve「保原样」，conserve「省着用」，reserve「先占位」，deserve「活该配得上」",
      q: "We should ____ electricity by turning off lights when leaving.",
      opts: "A. preserve　B. conserve　C. reserve　D. deserve",
      ans: "B. conserve",
      exclude: "宾语是 electricity（能源），「节约」是 conserve；preserve 保原状/食物，reserve 占位置，deserve 讲应得。" },
    { words: ["sensible", "sensitive"],
      pos: "都是 adj.。",
      coll: "a sensible <b>decision</b> / be sensitive <b>to</b>",
      meaning: "sensible「明智的」，sensitive「敏感的」",
      q: "His skin is highly ____ to sunlight.",
      opts: "A. sensible　B. sensitive",
      ans: "B. sensitive",
      exclude: "to sunlight，sensitive to 是固定搭配「对…敏感」；sensible 后不接 to。" }
  ];

  /* =========================================================
     C. 近义词微观差异
     ========================================================= */
  var C_WORDS = [
    { w: "solve / address / tackle / cope with", pos: "v.", meaning: "宾语类型 + 正式度有别", tag: "read" },
    { w: "ensure / assure / guarantee", pos: "v.", meaning: "宾语是「事」还是「人」", tag: "cloze" },
    { w: "economic / economical", pos: "adj. / adj.", meaning: "经济的 ‖ 节约的", tag: "cloze" },
    { w: "refuse / decline / reject", pos: "v.×3", meaning: "语气强弱 + 及物性", tag: "read" },
    { w: "extend / expand", pos: "v. / v.", meaning: "延伸(长度时间) ‖ 扩张(范围体积)", tag: "cloze" },
    { w: "acquire / require / inquire", pos: "v.×3", meaning: "获得 ‖ 要求 ‖ 询问", tag: "cloze" }
  ];

  var C_TOOL = [
    { group: "solve / address / tackle / cope with",
      rows: [
        { w: "solve", focus: "给出答案、解决", coll: "solve a problem / mystery", tone: "中性、具体", sig: "空格后是 problem / mystery，强调「解出答案」" },
        { w: "address", focus: "正式地处理", coll: "address the issue / concern", tone: "正式、书面", sig: "空格后是 issue / concern，语境偏官方" },
        { w: "tackle", focus: "着手硬啃", coll: "tackle a problem / task", tone: "积极、费力", sig: "空格后是 task / challenge，有「下决心干」" },
        { w: "cope with", focus: "应付得过来", coll: "cope with stress / pressure", tone: "消极应对", sig: "空格后是 stress / pressure / difficulty" }
      ],
      q: "The committee is discussing how to ____ the housing shortage in big cities.",
      opts: "A. solve　B. address　C. cope with",
      ans: "B. address",
      ex: "宾语是 housing shortage（社会议题），主语是 committee（官方机构），用 address 最贴合「正式处理」；solve 太「解题」，cope with 偏「个人勉强应对」，语体不搭。" },
    { group: "ensure / assure / guarantee",
      rows: [
        { w: "ensure", focus: "确保某事发生", coll: "ensure that… / safety", tone: "中性", sig: "宾语是「事情/从句」，不是人" },
        { w: "assure", focus: "向某人保证", coll: "assure sb that / of", tone: "安抚", sig: "宾语是「人」(sb)" },
        { w: "guarantee", focus: "担保、承诺", coll: "guarantee quality / a refund", tone: "商业承诺", sig: "商务/产品质量语境，可作名词" }
      ],
      q: "We must ____ that every student has access to the library.",
      opts: "A. ensure　B. assure　C. guarantee",
      ans: "A. ensure",
      ex: "空后是 that 从句、且不是「向人保证」，用 ensure；assure 必须接 sb，guarantee 偏商业担保。" },
    { group: "economic / economical",
      rows: [
        { w: "economic", focus: "经济的、宏观", coll: "economic growth / policy / crisis", tone: "中性", sig: "后面是 growth / policy / reform 等宏观词" },
        { w: "economical", focus: "节约的、划算的", coll: "an economical car / be economical", tone: "褒义", sig: "后面是具体事物（car / fuel），讲省钱省资源" }
      ],
      q: "The government announced a new ____ policy to boost growth.",
      opts: "A. economic　B. economical",
      ans: "A. economic",
      ex: "宾语是 policy + 语境「促增长」，是宏观「经济的」economic；economical 是「省钱的」，修饰政策不搭。" }
  ];

  /* =========================================================
     D. 派生词族
     ========================================================= */
  var D_WORDS = [
    { w: "vary", pos: "词族", meaning: "variety / variation / various / variable / invariably", tag: "cloze" },
    { w: "sustain", pos: "词族", meaning: "sustainability / sustainable", tag: "write" },
    { w: "tend", pos: "词族", meaning: "tendency", tag: "cloze" },
    { w: "act", pos: "词族", meaning: "action / activity / actor / active / actively", tag: "cloze" },
    { w: "use", pos: "词族", meaning: "usage / user / useful / useless / usefully", tag: "cloze" },
    { w: "care", pos: "词族", meaning: "careful / careless / carefully", tag: "cloze" }
  ];

  var D_TOOL = {
    root: "vary",
    cells: [
      { pos: "动词", en: "vary", sfx: "—", note: "变化、不同" },
      { pos: "名词", en: "variety", sfx: "-ty", note: "多样性；variation -tion" },
      { pos: "形容词", en: "various", sfx: "-ous", note: "各种各样的；variable -able" },
      { pos: "副词", en: "invariably", sfx: "-ly", note: "始终、一贯地" }
    ],
    quizText: "Teachers have noticed that students' study habits <span class='gap'>____</span>(1) greatly. There is a wide <span class='gap'>____</span>(2) of learning methods, and <span class='gap'>____</span>(3) factors, such as sleep and stress, can influence performance.　备选：vary / variety / various / variation",
    quizItems: [
      "空 1 = <b>vary</b>：句子缺谓语动词，主语 habits 是复数，故用动词原形。",
      "空 2 = <b>variety</b>：a wide（冠词 + 形容词）之后缺名词。",
      "空 3 = <b>various</b>：factors（名词）之前缺形容词修饰。"
    ],
    up: "写作/翻译替换低端表达：<b>a wide variety of</b> 替换 <b>many / a lot of</b>（A wide variety of reasons → 比 many 更书面）。",
    others: [
      { root: "sustain", cells: "sustainability(-ability) / sustainable(-able) / sustain(v.)", up: "sustainable → 替换「长期的/环保的」" },
      { root: "tend", cells: "tendency(-ency) / tend(v.)", up: "have a tendency to → 替换「常常」" },
      { root: "act", cells: "action(-tion) / activity(-ity) / actor(-or) / active(-ive) / actively(-ly)", up: "play an active role in → 替换 help" },
      { root: "use", cells: "usage(-age) / user(-er) / use·reuse(v.) / useful(-ful) / useless(-less) / usefully(-ly)", up: "be of great use → 替换 useful" },
      { root: "care", cells: "care(n./v.) / careful(-ful) / careless(-less) / carefully(-ly)", up: "—" }
    ]
  };

  /* =========================================================
     E. 听力场景词
     ========================================================= */
  var E_TOOL = [
    { name: "校园 Campus", type: "长对话 + 听力篇章",
      words: [
        { w: "deadline", ipa: "/ˈdedlaɪn/", rep: "due date" },
        { w: "assignment", ipa: "/əˈsaɪnmənt/", rep: "task / homework" },
        { w: "semester", ipa: "/sɪˈmestə(r)/", rep: "term" },
        { w: "scholarship", ipa: "/ˈskɒləʃɪp/", rep: "financial aid / grant" },
        { w: "tuition", ipa: "/tjuˈɪʃn/", rep: "fees" },
        { w: "professor", ipa: "/prəˈfesə(r)/", rep: "lecturer / instructor" },
        { w: "lecture", ipa: "/ˈlektʃə(r)/", rep: "talk / class" },
        { w: "graduate", ipa: "/ˈɡrædʒueɪt/", rep: "finish school" },
        { w: "credit", ipa: "/ˈkredɪt/", rep: "course point" },
        { w: "dorm", ipa: "/dɔːm/", rep: "residence hall" },
        { w: "register", ipa: "/ˈredʒɪstə(r)/", rep: "sign up / enroll" }
      ],
      pairs: ["听到 deadline → 答案常在 due date / extension（延期）", "听到 scholarship → 联想 financial aid / apply（申请）", "听到 register → 联想 sign up / enroll in a course"],
      note: "信号词 <b>but / however / actually</b> 通常出现在<b>答案之前</b>（转折后才出关键信息）。" },
    { name: "生活服务 Daily Service", type: "长对话",
      words: [
        { w: "reservation", ipa: "/ˌrezəˈveɪʃn/", rep: "booking" },
        { w: "appointment", ipa: "/əˈpɔɪntmənt/", rep: "meeting / visit" },
        { w: "receipt", ipa: "/rɪˈsiːt/", rep: "proof of purchase" },
        { w: "refund", ipa: "/ˈriːfʌnd/", rep: "get money back" },
        { w: "discount", ipa: "/ˈdɪskaʊnt/", rep: "price off / on sale" },
        { w: "deposit", ipa: "/dɪˈpɒzɪt/", rep: "down payment" },
        { w: "fare", ipa: "/feə(r)/", rep: "ticket price" },
        { w: "laundry", ipa: "/ˈlɔːndri/", rep: "washing" },
        { w: "delivery", ipa: "/dɪˈlɪvəri/", rep: "shipping" },
        { w: "complaint", ipa: "/kəmˈpleɪnt/", rep: "dissatisfaction" }
      ],
      pairs: ["听到 refund → 联想 get my money back / receipt（凭证）", "听到 discount → 联想 on sale / 20% off", "听到 reservation → 联想 booking / cancel（取消）"],
      note: "信号词 <b>actually / the problem is</b> 常出现在<b>答案之前</b>——先出客套再转折到真实问题。" },
    { name: "职场 Workplace", type: "长对话 + 听力篇章",
      words: [
        { w: "resume(CV)", ipa: "/ˈrezjumeɪ/", rep: "curriculum vitae" },
        { w: "interview", ipa: "/ˈɪntəvjuː/", rep: "job talk" },
        { w: "promotion", ipa: "/prəˈməʊʃn/", rep: "career advancement / move up" },
        { w: "salary", ipa: "/ˈsæləri/", rep: "pay / income" },
        { w: "colleague", ipa: "/ˈkɒliːɡ/", rep: "co-worker" },
        { w: "applicant", ipa: "/ˈæplɪkənt/", rep: "candidate / job seeker" },
        { w: "hire", ipa: "/ˈhaɪə(r)/", rep: "take on / employ" },
        { w: "quit", ipa: "/kwɪt/", rep: "resign / leave" },
        { w: "overtime", ipa: "/ˈəʊvətaɪm/", rep: "extra hours" },
        { w: "qualification", ipa: "/ˌkwɒlɪfɪˈkeɪʃn/", rep: "requirement / skill" }
      ],
      pairs: ["听到 promotion → 联想 career advancement / get a raise（加薪）", "听到 quit → 联想 resign / hand in notice（辞职）", "听到 overtime → 联想 extra hours / work late"],
      note: "信号词 <b>but / however</b> 出现在<b>答案之前</b>，常用「先肯定后转折」引出真实态度。" },
    { name: "简单新闻 News", type: "短篇新闻",
      words: [
        { w: "earthquake", ipa: "/ˈɜːθkweɪk/", rep: "quake / tremor" },
        { w: "accident", ipa: "/ˈæksɪdənt/", rep: "crash / incident" },
        { w: "election", ipa: "/ɪˈlekʃn/", rep: "vote / campaign" },
        { w: "summit", ipa: "/ˈsʌmɪt/", rep: "meeting of leaders" },
        { w: "inflation", ipa: "/ɪnˈfleɪʃn/", rep: "rising prices" },
        { w: "unemployment", ipa: "/ˌʌnɪmˈplɔɪmənt/", rep: "jobless rate" },
        { w: "investigation", ipa: "/ɪnˌvestɪˈɡeɪʃn/", rep: "inquiry / probe" },
        { w: "conflict", ipa: "/ˈkɒnflɪkt/", rep: "clash / dispute" },
        { w: "crisis", ipa: "/ˈkraɪsɪs/", rep: "emergency / critical moment" },
        { w: "committee", ipa: "/kəˈmɪti/", rep: "panel / board" },
        { w: "measure", ipa: "/ˈmeʒə(r)/", rep: "step / action" }
      ],
      pairs: ["听到 inflation → 联想 rising prices / cost of living", "听到 unemployment → 联想 jobless rate / layoffs（裁员）", "听到 measure → 联想 take steps / action（措施）"],
      note: "几乎只出现在<b>短篇新闻</b>（每篇只考首句主旨 + 关键数字）。关键信息通常在<b>导语（答案之前）</b>就给出，后面是细节展开。" }
  ];

  /* =========================================================
     F. 写译固定搭配
     ========================================================= */
  var F_TOOL = [
    { name: "校园生活 Campus Life",
      words: ["enrich one's knowledge", "broaden one's horizons", "lay a solid foundation", "develop one's abilities", "take part in / participate in activities", "relieve academic pressure", "acquire practical skills", "cultivate an interest in"],
      up: ["attach great importance to（替换 think…is important）", "play a significant part in（替换 be important）", "acquire knowledge（替换 learn things）"],
      chinglish: [
        { bad: "learn knowledge", good: "acquire / gain knowledge", note: "learn 后不接 knowledge" },
        { bad: "open my eyes", good: "broaden my horizons", note: "开阔眼界" }
      ],
      essay: "College life gives us a chance to <b>broaden our horizons</b> and <b>enrich our knowledge</b>. By <b>participating in club activities</b>, students <b>develop their abilities</b> and <b>lay a solid foundation</b> for the future. At the same time, we should <b>relieve academic pressure</b> by doing regular exercise. In short, a rich campus life helps us <b>acquire practical skills</b> for the real world." },
    { name: "传统文化 Traditional Culture",
      words: ["traditional Chinese culture", "intangible cultural heritage", "with a long history", "preserve traditional customs", "celebrate the festival", "traditional arts (e.g., Peking Opera)", "inherit the value of…", "pass down from generation to generation"],
      up: ["carry forward（替换 develop）", "inherit（替换 keep）", "embody the wisdom of（替换 show）"],
      chinglish: [
        { bad: "the culture of China", good: "Chinese culture", note: "更简洁地道" },
        { bad: "long history culture", good: "a culture with a long history", note: "" }
      ],
      essay: "China has a <b>long history</b> and rich <b>traditional culture</b>. It is our duty to <b>carry forward</b> this heritage and <b>preserve traditional customs</b>. These treasures, <b>passed down from generation to generation</b>, <b>embody the wisdom of</b> our ancestors. Therefore, young people should <b>inherit</b> and protect them." },
    { name: "绿色环保 Green / Environment",
      words: ["protect the environment", "reduce pollution", "save energy / renewable energy", "raise public awareness", "sustainable development", "conserve natural resources", "sort and recycle waste", "cut carbon emissions"],
      up: ["contribute to（替换 help）", "raise public awareness of（替换 tell people）", "be environmentally friendly（替换 be good for the environment）"],
      chinglish: [
        { bad: "protect environment", good: "protect the environment", note: "漏冠词" },
        { bad: "make the environment better", good: "improve the environment", note: "" }
      ],
      essay: "It is high time we <b>raised public awareness of</b> environmental protection. Everyone can <b>contribute to</b> reducing pollution by <b>saving energy</b> and <b>sorting waste</b> for recycling. What matters most is <b>sustainable development</b>, which means we should <b>conserve natural resources</b> for future generations." },
    { name: "社会现象 Social Phenomena",
      words: ["a common phenomenon", "a growing number of", "attract public attention", "address the problem", "with the development of society", "mounting pressure", "heighten awareness", "play an important role in"],
      up: ["a growing number of（替换 more and more）", "attach great importance to（替换 think important）", "it is widely acknowledged that（替换 many people think）"],
      chinglish: [
        { bad: "more and more people", good: "a growing number of people", note: "更书面" },
        { bad: "society develops fast", good: "with the rapid development of society", note: "" }
      ],
      essay: "<b>A growing number of</b> young people choose to work in big cities, which has <b>attracted public attention</b>. <b>With the rapid development of society</b>, this trend is understandable. However, we should <b>address the problem</b> of <b>mounting pressure</b> in cities and <b>attach great importance to</b> a balanced lifestyle." },
    { name: "科技发展 Science & Technology",
      words: ["science and technology", "the rapid development of", "bring convenience to", "the Internet / online", "artificial intelligence (AI)", "have a profound impact on", "smart devices", "be widely used / applied"],
      up: ["have a profound impact on（替换 affect a lot）", "bring convenience to（替换 make…easier）", "be widely used（替换 many people use）"],
      chinglish: [
        { bad: "high technology develops", good: "science and technology develops rapidly", note: "说「科技」用 science and technology" },
        { bad: "bring convenient to", good: "bring convenience to", note: "convenient 是形容词，名词是 convenience" }
      ],
      essay: "<b>The rapid development of science and technology</b> has <b>had a profound impact on</b> our daily life. Smartphones and other <b>smart devices bring great convenience to</b> us, and <b>artificial intelligence is widely used</b> in many fields. Meanwhile, we should be careful not to rely on technology too much." }
  ];

  /* =========================================================
     渲染
     ========================================================= */
  function tagCell(key) { return key ? ttag(key) : ""; }
  function renderWordTable(cols, rows) {
    var head = cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("");
    var body = rows.map(function (cells) {
      return "<tr>" + cells.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>";
    }).join("");
    return '<table class="word-table"><thead><tr>' + head + "</tr></thead><tbody>" + body + "</tbody></table>";
  }

  function tableA() {
    return renderWordTable(["词", "熟义", "四级生义", "考场常见搭配", "考法"], A_WORDS.map(function (w) {
      return [
        '<span class="w">' + esc(w.w) + '<small>' + esc(w.pos) + "</small></span>",
        '<span class="meaning">' + esc(w.known) + "</span>",
        '<span class="meaning">' + w.meaning + "</span>",
        '<span class="meaning mono" style="font-size:11.5px">' + esc(w.coll) + "</span>",
        tagCell(w.tag)
      ];
    }));
  }
  function tableB() {
    return renderWordTable(["词群", "词性差异", "核心区分点", "考法"], B_WORDS.map(function (w) {
      return [
        '<span class="w" style="font-size:13px">' + esc(w.w) + "</span>",
        '<span class="meaning mono" style="font-size:11px">' + esc(w.pos) + "</span>",
        '<span class="meaning">' + esc(w.meaning) + "</span>",
        tagCell(w.tag)
      ];
    }));
  }
  function tableC() {
    return renderWordTable(["词群", "词性", "核心区分点", "考法"], C_WORDS.map(function (w) {
      return [
        '<span class="w" style="font-size:13px">' + esc(w.w) + "</span>",
        '<span class="meaning mono" style="font-size:11px">' + esc(w.pos) + "</span>",
        '<span class="meaning">' + esc(w.meaning) + "</span>",
        tagCell(w.tag)
      ];
    }));
  }
  function tableD() {
    return renderWordTable(["词根", "派生链（名词/动词/形容词/副词）", "考法"], D_WORDS.map(function (w) {
      return [
        '<span class="w">' + esc(w.w) + "</span>",
        '<span class="meaning mono" style="font-size:11.5px">' + esc(w.meaning) + "</span>",
        tagCell(w.tag)
      ];
    }));
  }

  function renderA() {
    var cards = A_TOOL.map(function (a) {
      return '<div class="anatomy">' +
        '<div class="an-word">' + esc(a.w) + '<span class="pos">' + esc(a.pos) + "</span></div>" +
        '<div class="an-row"><b>熟义（第一反应）</b>' + esc(a.known) + "</div>" +
        '<div class="an-row"><b>四级生义</b>' + a.nnew + "</div>" +
        '<div class="an-row"><b>触发条件 · 逻辑荒谬信号</b><span class="an-absurd">' + a.absurd + "</span></div>" +
        '<div class="an-row"><b>真题级例句</b><span class="en">' + esc(a.ex) + '</span><span class="zh">　' + esc(a.exzh) + "</span></div>" +
        '<div class="an-row"><b>同义替换</b><span class="mono">' + esc(a.syn) + "</span></div>" +
        '<div class="an-row"><b>一句话记忆锚点</b>' + esc(a.anchor) + "</div>" +
        "</div>";
    }).join("");
    return '<details class="tool-block" open><summary>提示词 1 · 熟词生义解剖器（6 个词逐个拆）</summary><div class="tool-body">' + cards + "</div></details>";
  }

  function renderB() {
    var cards = B_TOOL.map(function (t) {
      var wds = t.words.map(function (w, i) {
        return (i ? '<span class="slash">/</span>' : "") + esc(w);
      }).join("");
      return '<div class="triple">' +
        '<p class="tri-words">' + wds + "</p>" +
        '<div class="tri-grid">' +
        '<div class="tri-cell"><b>辨词性</b>' + t.pos + "</div>" +
        '<div class="tri-cell"><b>辨搭配</b><span class="en">' + t.coll + "</span></div>" +
        '<div class="tri-cell"><b>辨词义</b>' + esc(t.meaning) + "</div>" +
        "</div>" +
        '<div class="tri-quiz"><p class="q">微型仿真：<i>' + esc(t.q) + "</i><br /><span class='mono'>" + esc(t.opts) + "</span></p>" +
        '<p class="tri-ans"><b>答案 ' + esc(t.ans) + "</b>　<span class='exclude'>排除逻辑：" + esc(t.exclude) + "</span></p></div>" +
        "</div>";
    }).join("");
    return '<details class="tool-block" open><summary>提示词 2 · 形近词「一词三辨」卡片（6 组）</summary><div class="tool-body">' + cards + "</div></details>";
  }

  function renderC() {
    var groups = C_TOOL.map(function (g) {
      var rows = g.rows.map(function (r) {
        return "<tr><td class='w'>" + esc(r.w) + "</td><td>" + esc(r.focus) + "</td><td class='mono'>" + esc(r.coll) + "</td><td>" + esc(r.tone) + "</td><td><span class='sig'>" + esc(r.sig) + "</span></td></tr>";
      }).join("");
      var table = '<table class="syn-table"><thead><tr><th>词</th><th>核心侧重</th><th>典型宾语/搭配</th><th>感情色彩</th><th>考场识别信号</th></tr></thead><tbody>' + rows + "</tbody></table>";
      return '<div class="syn-group">' + table +
        '<p class="syn-quiz">微辨析：<i>' + esc(g.q) + "</i>（" + esc(g.opts) + "）<br /><b>答案 " + esc(g.ans) + "</b>　<span class='ex'>排除：" + esc(g.ex) + "</span></p>" +
        "</div>";
    }).join("");
    return '<details class="tool-block" open><summary>提示词 3 · 近义词「微观差异」对照表（3 组）</summary><div class="tool-body">' + groups + "</div></details>";
  }

  function renderD() {
    var cells = D_TOOL.cells.map(function (c) {
      return '<div class="fam-cell"><b>' + esc(c.pos) + "</b><span class='en'>" + esc(c.en) + '<span class="sfx">' + esc(c.sfx) + "</span></span><br />" + esc(c.note) + "</div>";
    }).join("");
    var items = D_TOOL.quizItems.map(function (i) { return "<li>" + i + "</li>"; }).join("");
    var others = D_TOOL.others.map(function (o) {
      return '<div class="fam-cell"><b>词根 ' + esc(o.root) + "</b><span class='en mono' style='font-size:10.5px'>" + esc(o.cells) + "</span><br /><span class='sig'>升级：</span>" + esc(o.up) + "</div>";
    }).join("");
    return '<details class="tool-block" open><summary>提示词 4 · 派生词族作战单元（vary 示范 + 5 族速查）</summary><div class="tool-body">' +
      '<div class="family"><p class="fam-root">词根 vary</p><div class="fam-grid">' + cells + "</div>" +
      '<div class="fam-quiz"><b>同一词根 3 空仿真</b><p class="blanks">' + D_TOOL.quizText + "</p><ul>" + items + "</ul></div>" +
      '<p class="fam-up">' + D_TOOL.up + "</p></div>" +
      '<div class="fam-grid">' + others + "</div>" +
      "</div></details>";
  }

  function renderE() {
    var scenes = E_TOOL.map(function (s) {
      var items = s.words.map(function (w) {
        return '<div class="scene-item"><span class="w">' + esc(w.w) + '</span><span class="ipa">' + esc(w.ipa) + '</span><br /><span class="rep">→ ' + esc(w.rep) + "</span></div>";
      }).join("");
      var pairs = s.pairs.map(function (p) { return "<span>" + p + "</span>"; }).join("　·　");
      return '<div class="scene"><div class="sc-head"><h4>' + esc(s.name) + '</h4><span class="sc-type">' + esc(s.type) + "</span></div>" +
        '<div class="scene-grid">' + items + "</div>" +
        '<p class="scene-pairs"><b>听到 A 联想 B</b>　' + pairs + "</p>" +
        '<p class="scene-note">' + s.note + "</p></div>";
    }).join("");
    return '<details class="tool-block" open><summary>提示词 5 · 听力场景词库（4 类场景 · 听音辨义）</summary><div class="tool-body">' + scenes + "</div></details>";
  }

  function renderF() {
    var topics = F_TOOL.map(function (t) {
      var words = t.words.map(function (w) { return '<li><span class="en">' + esc(w) + "</span></li>"; }).join("");
      var up = t.up.map(function (u) { return "<li>" + esc(u) + "</li>"; }).join("");
      var chinglish = t.chinglish.map(function (c) {
        return '<li><span class="bad">✗ ' + esc(c.bad) + '</span> → <span class="good">✓ ' + esc(c.good) + "</span>" + (c.note ? "（" + esc(c.note) + "）" : "") + "</li>";
      }).join("");
      return '<div class="topic"><div class="tp-head"><h4>' + esc(t.name) + "</h4></div>" +
        '<div class="tp-cols">' +
        '<div><h5>核心话题词 + 可直接输出搭配</h5><ul>' + words + "</ul></div>" +
        '<div><h5>替换低端表达</h5><ul>' + up + "</ul>" +
        '<h5 style="margin-top:10px">中式英语对照</h5><ul class="tp-chinglish">' + chinglish + "</ul></div>" +
        "</div>" +
        '<p class="tp-essay">' + t.essay + "</p></div>";
    }).join("");
    return '<details class="tool-block" open><summary>提示词 6 · 写译固定搭配「话题包」（5 话题）</summary><div class="tool-body">' + topics + "</div></details>";
  }

  var DIMS = [
    { key: "A", name: "熟词生义", sub: "熟义 ↔ 四级生义对照 + 考场常见搭配。", table: tableA(), tool: renderA() },
    { key: "B", name: "形近词辨析", sub: "拼写差 1–2 个字母、词性 / 搭配不同的词群。", table: tableB(), tool: renderB() },
    { key: "C", name: "近义词微观差异", sub: "中文义近、但搭配 / 宾语类型 / 感情色彩有区分。", table: tableC(), tool: renderC() },
    { key: "D", name: "派生词族", sub: "同一词根的名/动/形/副链条 + 词性信号后缀。", table: tableD(), tool: renderD() },
    { key: "E", name: "听力场景词", sub: "校园 / 生活 / 职场 / 新闻四类，听音辨义优先。", table: null, tool: renderE() },
    { key: "F", name: "写译固定搭配", sub: "校园生活 / 传统文化 / 绿色环保 / 社会现象 / 科技发展五话题。", table: null, tool: renderF() }
  ];

  function renderDims() {
    var html = DIMS.map(function (d) {
      var table = d.table || "";
      return '<section class="dim" id="dim-' + d.key + '">' +
        '<div class="dim-head"><span class="dim-key">' + d.key + "</span><h3 class='dim-title'>" + esc(d.name) + "</h3></div>" +
        '<p class="dim-sub">' + esc(d.sub) + "</p>" +
        table +
        d.tool +
        "</section>";
    }).join("");
    document.getElementById("dims").innerHTML = html;
  }

  function renderNav() {
    var nav = document.getElementById("dimNav");
    nav.innerHTML = DIMS.map(function (d) {
      return '<a href="#dim-' + d.key + '"><span class="k">' + d.key + "</span>" + esc(d.name) + "</a>";
    }).join("");
  }

  function renderPriority() {
    var strip = document.getElementById("prioStrip");
    strip.innerHTML = PRIORITY.map(function (p) {
      var cls = p.rank === 1 ? "prio-cell first" : "prio-cell";
      return '<div class="' + cls + '"><span class="k">' + p.k + "</span><b>" + p.rank + "</b><span>" + esc(p.name) + "</span></div>";
    }).join("");
    document.getElementById("prioNote").innerHTML = PRIORITY_NOTE;
  }

  function init() {
    renderPriority();
    renderNav();
    renderDims();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
