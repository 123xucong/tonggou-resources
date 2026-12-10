/* ===========================================================
   同构四六级 · 刷题页「教练五步」卡片（人工精选，不自动生成）
   五步 = 理解（生活类比）→ 情境（3 个真实场景）→ 对比（易错/假朋友）→ 输出（造句）→ 自测

   window.__COACH = {
     词: {
       analogy:  中文生活类比
       sim:      相似点
       diff:     不同点
       coll:     固定搭配
       ex / exzh:四级例句 / 译文
       pitfall:  易错点 / 假朋友
       scenes: [ { s: 场景一句话, en: 英文句, coll: 搭配(须为 en 的子串), cue: 中文回忆提示 } x3 ]
       out:      { prompt: 造句任务, starter: 开头提示 }
       quiz:     [ { q, opts:[4], ans } ]
     }
   }
   =========================================================== */

window.__COACH = {

  "address": {
    analogy: "把 address 想成「前台接线员」：平时你报「地址」找它，也能把「问题」交给它去处理。",
    sim: "相似点：同一个词形，都带「把某事指向 / 送达某处」的方向感。",
    diff: "不同点：名词 = 地点（住址）；动词 = 处理、解决，宾语是 issue / problem，不是地方。",
    coll: "address the issue / address a problem / address concerns",
    ex: "The government should address the problem of air pollution.",
    exzh: "政府应当处理空气污染问题。",
    pitfall: "假朋友：看到 address the issue，别翻成「地址这个问题」，是「解决这个问题」。",
    scenes: [
      { s: "校园 · 小组作业意见不合", en: "We need to address the disagreement before the deadline.", coll: "address the disagreement", cue: "我们得在截止前 ____ 这个分歧（解决）。" },
      { s: "求职 · 面试被问如何应对压力", en: "I address stress by making a clear daily plan.", coll: "address stress", cue: "我通过列清晰的每日计划来 ____ 压力（处理）。" },
      { s: "旅行 · 酒店账单多收一笔", en: "Please address the mistake on my bill.", coll: "address the mistake", cue: "请 ____ 我账单上的错误（处理）。" }
    ],
    out: { prompt: "用 address 造一句：写一件你在校园里要「处理」的事。", starter: "The student union needs to address ____." },
    quiz: [{ q: "address the issue 中 address 的意思是？", opts: ["处理、解决", "地址", "发表演讲", "称呼"], ans: 0 }]
  },

  "significant": {
    analogy: "把 significant 想成「体重秤上那个一眼可见的变化」——大到明显、不可忽略。",
    sim: "相似点：都强调「大、明显、有分量」。",
    diff: "不同点：significant 侧重「有实际影响」，不只「大」；比较级用 more significant（多音节）。",
    coll: "a significant difference / play a significant part / a significant effect",
    ex: "Regular exercise makes a significant difference to your health.",
    exzh: "规律锻炼对你的健康有显著影响。",
    pitfall: "变形易错：比较级是 more significant，不是 significanter；名词是 significance。",
    scenes: [
      { s: "校园 · 成绩进步", en: "My score improved a significant amount this term.", coll: "a significant amount", cue: "这学期我的分数有 ____ 的提升（显著的）。" },
      { s: "求职 · 实习经历的影响", en: "Internship experience plays a significant part in job hunting.", coll: "plays a significant part", cue: "实习经历在求职中起 ____ 作用（重要的）。" },
      { s: "生活 · 睡眠与记忆", en: "Sleep has a significant effect on our memory.", coll: "a significant effect", cue: "睡眠对我们的记忆有 ____ 影响（显著的）。" }
    ],
    out: { prompt: "用 significant 比较两个选择：哪个对你更重要？", starter: "____ is more significant to me than ____." },
    quiz: [{ q: "significant 的比较级是？", opts: ["more significant", "significanter", "most significant", "more significantly"], ans: 0 }]
  },

  "contribute": {
    analogy: "把 contribute to 想成「往募捐箱投一份」——你投一份，整体变多；to 是「投向」的方向。",
    sim: "相似点：都指「把自己那份加进去，促成结果」。",
    diff: "不同点：contribute 是「贡献 / 促成」；donate 更偏「捐钱捐物」。",
    coll: "contribute to / contribute ideas",
    ex: "Everyone can contribute to protecting the environment.",
    exzh: "人人都能为保护环境出一份力。",
    pitfall: "假朋友：contribute to 里的 to 是介词，后接名词 / 动名词，不是不定式 to do。",
    scenes: [
      { s: "校园 · 小组项目分工", en: "Each member should contribute ideas to the project.", coll: "contribute ideas", cue: "每位成员都应 ____ 想法（贡献）。" },
      { s: "求职 · 表达团队价值", en: "I want to contribute my skills to the company.", coll: "contribute my skills", cue: "我想把我的技能 ____ 给公司（贡献）。" },
      { s: "环保 · 垃圾分类", en: "Recycling contributes to a cleaner city.", coll: "contributes to", cue: "回收 ____ 更干净的城市（促成）。" }
    ],
    out: { prompt: "用 contribute to 造一句：你能为班级或社区贡献什么？", starter: "I can contribute to ____ by ____." },
    quiz: [{ q: "contribute ____ the project（为项目做贡献）", opts: ["to", "for", "on", "at"], ans: 0 }]
  },

  "manifest": {
    analogy: "把 manifest 想成「穿正装说『显而易见』」——意思和 clear 一样，但语气正式、书面。",
    sim: "相似点：和 clear 一样都表示「明显」。",
    diff: "不同点：manifest 更正式，适合书面语；clear 口语通用。",
    coll: "a manifest difference / manifest itself（显现）",
    ex: "Her talent became manifest in the final exam.",
    exzh: "她的才华在期末考试中显现出来。",
    pitfall: "假朋友：manifest 也可作动词「显现、表明」，不是只作形容词「明显的」。",
    scenes: [
      { s: "校园 · 论文写作", en: "The advantage of this method is manifest in the results.", coll: "is manifest in", cue: "这个方法的优势在结果中 ____（显而易见）。" },
      { s: "求职 · 面试表现", en: "Her ability became manifest during the interview.", coll: "became manifest", cue: "她的能力在面试中 ____ 出来（显现）。" },
      { s: "生活 · 正式表达", en: "The report shows a manifest improvement in sales.", coll: "a manifest improvement", cue: "报告显示销售有 ____ 的改善（明显的）。" }
    ],
    out: { prompt: "写一句正式的话，用 manifest 替换 clear。", starter: "The effect is manifest in ____." },
    quiz: [{ q: "下列哪个词比 clear 更正式、更适合书面语？", opts: ["manifest", "clear", "vague", "hidden"], ans: 0 }]
  },

  "comply": {
    analogy: "把 comply with 想成「对着规章制度点头照办」——不是喜欢，是按规矩执行。",
    sim: "相似点：和 obey / follow 都表示「照着做」。",
    diff: "不同点：comply 更正式，专指「遵守规则 / 法律 / 要求」，后接 with。",
    coll: "comply with the rules / regulations / requirements",
    ex: "All visitors must comply with the safety rules.",
    exzh: "所有访客必须遵守安全规定。",
    pitfall: "假朋友：是 comply with，不是 comply to；口语里说 follow the rules 更自然。",
    scenes: [
      { s: "校园 · 考场规则", en: "Students must comply with the exam regulations.", coll: "comply with", cue: "学生必须 ____ 考试规定（遵守）。" },
      { s: "求职 · 公司制度", en: "New employees are expected to comply with the dress code.", coll: "comply with", cue: "新员工应 ____ 着装规定（遵守）。" },
      { s: "旅行 · 海关规定", en: "Travelers must comply with the customs rules.", coll: "comply with", cue: "旅客必须 ____ 海关规定（遵守）。" }
    ],
    out: { prompt: "用 comply with 造一句：你在学校要遵守哪条规定？", starter: "We are required to comply with ____." },
    quiz: [{ q: "comply ____ the rules（遵守规则）", opts: ["with", "to", "on", "for"], ans: 0 }]
  },

  "apply": {
    analogy: "把 apply 想成「投简历」——把材料「贴」到某处：apply for（申请）还是 apply to（适用）看对象。",
    sim: "相似点：核心都是「把……用到 / 送到某处」。",
    diff: "不同点：apply for = 申请（职位 / 学校）；apply to = 适用于 / 向……申请。",
    coll: "apply for / apply to / apply ... to ...",
    ex: "She decided to apply for a job at the library.",
    exzh: "她决定申请图书馆的工作。",
    pitfall: "假朋友：apply for 后接「想要的东西」，apply to 后接「对象 / 适用范围」，别混。",
    scenes: [
      { s: "校园 · 申请奖学金", en: "He plans to apply for a scholarship next term.", coll: "apply for", cue: "他计划下学期 ____ 奖学金（申请）。" },
      { s: "求职 · 投实习", en: "I want to apply for an internship at a tech company.", coll: "apply for", cue: "我想 ____ 科技公司的实习（申请）。" },
      { s: "生活 · 规则适用范围", en: "This rule applies to all students.", coll: "applies to", cue: "这条规则 ____ 所有学生（适用于）。" }
    ],
    out: { prompt: "用 apply for 造一句：你最近想申请什么？", starter: "I am going to apply for ____." },
    quiz: [{ q: "apply ____ a job（申请工作）", opts: ["for", "to", "on", "at"], ans: 0 }]
  },

  "account": {
    analogy: "把 account 想成「财务对账」——平时是「账户」，account for 是把每一笔「讲清楚、说个明白」。",
    sim: "相似点：都围绕「记录 / 说明」。",
    diff: "不同点：名词 = 账户 / 叙述；动词 account for = 解释、占（比例）。",
    coll: "account for / take ... into account / bank account",
    ex: "How do you account for your absence yesterday?",
    exzh: "你如何解释昨天的缺席？",
    pitfall: "假朋友：account for 不是「为账户」，是「解释原因」或「（数量）占」。",
    scenes: [
      { s: "校园 · 解释迟到", en: "Can you account for being late again?", coll: "account for", cue: "你能 ____ 为什么又迟到吗（解释）。" },
      { s: "求职 · 数据说明", en: "Online sales account for half of our income.", coll: "account for", cue: "网络销售 ____ 我们收入的一半（占）。" },
      { s: "生活 · 做决定要权衡", en: "We must take the cost into account.", coll: "take the cost into account", cue: "我们必须把成本 ____ 进去（考虑）。" }
    ],
    out: { prompt: "用 account for 造一句：解释一个数据或原因。", starter: "The bad weather accounts for ____." },
    quiz: [{ q: "account for the delay 中 account 的意思是？", opts: ["解释、说明", "账户", "账目", "叙述"], ans: 0 }]
  },

  "depend": {
    analogy: "把 depend on 想成「靠在别人肩膀上」——你的稳定来自另一件事；It depends 是「看情况」。",
    sim: "相似点：都指「一方受另一方影响」。",
    diff: "不同点：depend on 是「取决于 / 依靠」；rely on 更偏「信任对方靠得住」。",
    coll: "depend on / It depends / depend heavily on",
    ex: "Whether we go for a picnic depends on the weather.",
    exzh: "是否去野餐取决于天气。",
    pitfall: "假朋友：depend on 后接名词 / 动名词；It depends 后面常补 on + 名词。",
    scenes: [
      { s: "校园 · 成绩靠平日", en: "Your final grade depends on your daily work.", coll: "depends on", cue: "你的期末成绩 ____ 你平日的努力（取决于）。" },
      { s: "求职 · 是否录用", en: "Getting the job depends on your interview performance.", coll: "depends on", cue: "拿到这份工作 ____ 你的面试表现（取决于）。" },
      { s: "旅行 · 行程看天气", en: "Our travel plan depends on the weather forecast.", coll: "depends on", cue: "我们的旅行计划 ____ 天气预报（取决于）。" }
    ],
    out: { prompt: "用 depend on 造一句：你的一个决定取决于什么？", starter: "Whether I ____ depends on ____." },
    quiz: [{ q: "It depends ____ the weather.", opts: ["on", "with", "to", "for"], ans: 0 }]
  },

  "focus": {
    analogy: "把 focus on 想成「相机对焦」——把镜头对准一个点，其他都虚掉。",
    sim: "相似点：都指「把注意力集中到一个目标」。",
    diff: "不同点：focus on 是集中注意力；concentrate on 更强调「排除干扰」。",
    coll: "focus on / focus attention on",
    ex: "Students should focus on the main ideas while reading.",
    exzh: "阅读时学生应聚焦于主旨。",
    pitfall: "假朋友：是 focus on，不说 focus at；它作名词还有「焦点」义。",
    scenes: [
      { s: "校园 · 考前复习", en: "I need to focus on my weak subjects before the exam.", coll: "focus on", cue: "考前我要 ____ 薄弱科目（专注）。" },
      { s: "求职 · 面试重点", en: "The interview will focus on your skills and experience.", coll: "focus on", cue: "面试将 ____ 你的技能和经验（聚焦）。" },
      { s: "生活 · 少分心", en: "Try to focus on one task at a time.", coll: "focus on", cue: "试着一次 ____ 一件事（专注）。" }
    ],
    out: { prompt: "用 focus on 造一句：你最近要专注什么？", starter: "This week I want to focus on ____." },
    quiz: [{ q: "focus ____ the main problem", opts: ["on", "with", "to", "for"], ans: 0 }]
  },

  "prevent": {
    analogy: "把 prevent 想成「提前关上漏水阀门」——在坏事发生前拦住它。",
    sim: "相似点：和 stop 都表示「不让发生」。",
    diff: "不同点：prevent 强调「预防、事先阻止」；stop 更中性，事后也能用。",
    coll: "prevent ... from / prevent sb (from) doing",
    ex: "Wearing a helmet can prevent serious injuries.",
    exzh: "戴头盔能防止严重受伤。",
    pitfall: "假朋友：prevent sb from doing 的 from 可省略，但 prevent 后不直接接 to do。",
    scenes: [
      { s: "校园 · 防作弊", en: "Strict rules prevent students from cheating in exams.", coll: "prevent students from", cue: "严格规则 ____ 学生考试作弊（阻止）。" },
      { s: "求职 · 避免失误", en: "Checking twice can prevent mistakes at work.", coll: "prevent mistakes", cue: "复查两遍能 ____ 工作失误（防止）。" },
      { s: "旅行 · 防晒", en: "Sunscreen helps prevent sunburn at the beach.", coll: "prevent sunburn", cue: "防晒霜有助 ____ 晒伤（防止）。" }
    ],
    out: { prompt: "用 prevent ... from 造一句：你能防止什么坏事发生？", starter: "Good habits prevent me from ____." },
    quiz: [{ q: "prevent him ____ leaving（阻止他离开）", opts: ["from", "to", "on", "with"], ans: 0 }]
  },

  "result": {
    analogy: "把 result 想成「一条因果链」——result in 往前推（因→果），result from 往后看（果←因），方向相反。",
    sim: "相似点：都讲「因果」。",
    diff: "不同点：result in = 导致（后面是结果）；result from = 由……引起（后面是原因）。",
    coll: "result in / result from / as a result",
    ex: "Careless driving often results in accidents.",
    exzh: "粗心驾驶常导致事故。",
    pitfall: "假朋友：result in 和 result from 方向相反，是高频易错点。",
    scenes: [
      { s: "校园 · 熬夜导致困", en: "Staying up late results in poor concentration.", coll: "results in", cue: "熬夜 ____ 注意力差（导致）。" },
      { s: "求职 · 努力带来机会", en: "Hard work usually results in better chances.", coll: "results in", cue: "努力通常 ____ 更好的机会（带来）。" },
      { s: "旅行 · 延误源于天气", en: "The delay resulted from the heavy snow.", coll: "resulted from", cue: "延误 ____ 大雪（由……引起）。" }
    ],
    out: { prompt: "用 result in 造一句：一个习惯带来了什么结果？", starter: "Eating too much sugar results in ____." },
    quiz: [{ q: "The accident resulted ____ careless driving.", opts: ["from", "in", "to", "with"], ans: 0 }]
  },

  "access": {
    analogy: "把 access to 想成「门禁卡」——有卡才能进楼、用设备；access 就是那张卡。",
    sim: "相似点：都指「获得进入 / 使用的资格」。",
    diff: "不同点：access 是不可数名词，要说 access to；动词短语是 have / get access to。",
    coll: "access to / have access to / gain access to",
    ex: "Students have free access to the online library.",
    exzh: "学生可免费使用在线图书馆。",
    pitfall: "假朋友：access 不可数，不说 an access；后面接 to，不是 of。",
    scenes: [
      { s: "校园 · 校园网", en: "All students have access to the campus Wi-Fi.", coll: "access to", cue: "所有学生都能 ____ 校园网（使用）。" },
      { s: "求职 · 平台资源", en: "The job site gives you access to thousands of openings.", coll: "access to", cue: "求职网站让你 ____ 数千个职位（接触）。" },
      { s: "旅行 · 景点门票", en: "This ticket gives you access to all three museums.", coll: "access to", cue: "这张票让你 ____ 全部三个博物馆（进入）。" }
    ],
    out: { prompt: "用 access to 造一句：你能免费使用什么资源？", starter: "I have free access to ____." },
    quiz: [{ q: "have access ____ the Internet", opts: ["to", "with", "for", "on"], ans: 0 }]
  },

  "require": {
    analogy: "把 require 想成「规定里的硬条款」——不是「想要」，是「必须」。",
    sim: "相似点：和 need 都表示「需要」。",
    diff: "不同点：require 更正式，常用于规则 / 规定；need 更口语。",
    coll: "be required to do / require sth / meet the requirements",
    ex: "The course requires students to attend at least 80% of classes.",
    exzh: "这门课要求学生出席至少 80% 的课时。",
    pitfall: "假朋友：require sb to do sth 接不定式；被动 be required to do 也很常见。",
    scenes: [
      { s: "校园 · 课程要求", en: "This course requires you to write two essays.", coll: "requires you to", cue: "这门课 ____ 你写两篇论文（要求）。" },
      { s: "求职 · 岗位要求", en: "The job requires good communication skills.", coll: "requires", cue: "这份工作 ____ 良好的沟通能力（要求）。" },
      { s: "旅行 · 签证材料", en: "Applying for a visa requires a valid passport.", coll: "requires", cue: "申请签证 ____ 有效护照（要求）。" }
    ],
    out: { prompt: "用 require 造一句：你的专业或工作有什么硬性要求？", starter: "My major requires me to ____." },
    quiz: [{ q: "比 need 更正式、多用于规定的是？", opts: ["require", "need", "want", "wish"], ans: 0 }]
  },

  "obtain": {
    analogy: "把 obtain 想成「走正式手续拿到批文」——比 get 正式，像「经手续获得」。",
    sim: "相似点：和 get 都表示「得到」。",
    diff: "不同点：obtain 正式、书面；get 口语。obtain 常见于 obtain permission / information。",
    coll: "obtain permission / obtain information / obtain a visa",
    ex: "You need to obtain permission before using the photos.",
    exzh: "使用这些照片前你需要获得许可。",
    pitfall: "假朋友：obtain 偏书面，日常口语用 get 更自然，别在聊天里硬塞。",
    scenes: [
      { s: "校园 · 开证明", en: "You can obtain a certificate from the office.", coll: "obtain", cue: "你可以从办公室 ____ 一份证明（获得）。" },
      { s: "求职 · 取得资格", en: "He obtained a teaching license last year.", coll: "obtained", cue: "他去年 ____ 了教师资格证（获得）。" },
      { s: "旅行 · 办签证", en: "We need to obtain a visa before the trip.", coll: "obtain", cue: "出行前我们要 ____ 签证（办理）。" }
    ],
    out: { prompt: "写一句正式的话，用 obtain 表达「获得」。", starter: "You must obtain ____ before ____." },
    quiz: [{ q: "比 get 更正式、更适合书面语的是？", opts: ["obtain", "get", "grab", "fetch"], ans: 0 }]
  },

  "purchase": {
    analogy: "把 purchase 想成「收银台小票 / 合同用语」——就是 buy，但穿上了正式外套。",
    sim: "相似点：和 buy 都表示「买」。",
    diff: "不同点：purchase 更正式，多用于账单、合同、报表；也可作名词。",
    coll: "purchase sth / make a purchase / purchase price",
    ex: "You can purchase tickets online in advance.",
    exzh: "你可以提前在网上购票。",
    pitfall: "假朋友：purchase 比 buy 正式，别在口语里每句都用；作名词要说 make a purchase。",
    scenes: [
      { s: "校园 · 买教材", en: "Students can purchase second-hand textbooks to save money.", coll: "purchase", cue: "学生可以 ____ 二手教材省钱（购买）。" },
      { s: "求职 · 公司采购", en: "The company decided to purchase new computers.", coll: "purchase", cue: "公司决定 ____ 新电脑（购买）。" },
      { s: "旅行 · 订火车票", en: "We purchased our train tickets a week ago.", coll: "purchased", cue: "我们一周前 ____ 了火车票（购买）。" }
    ],
    out: { prompt: "用 purchase 写一句正式的话（网购或门店场景）。", starter: "I'd like to purchase ____." },
    quiz: [{ q: "比 buy 更正式的是？", opts: ["purchase", "buy", "sell", "rent"], ans: 0 }]
  },

  "bear": {
    analogy: "把 bear 想成「扛着重物」——不是喜欢，是硬扛着、受着。",
    sim: "相似点：和 stand / endure 都表示「忍受」。",
    diff: "不同点：bear 作动词表「忍受 / 承担」，和名词「熊」完全无关。",
    coll: "can't bear / bear in mind / bear the cost",
    ex: "I can't bear the noise from the construction site.",
    exzh: "我受不了工地的噪音。",
    pitfall: "假朋友：bear 既是「熊」也是「忍受 / 承担」，看到 can't bear 别想成「不能熊」。",
    scenes: [
      { s: "校园 · 宿舍噪音", en: "I can't bear the loud music in the dorm at night.", coll: "can't bear", cue: "我 ____ 宿舍夜里的吵闹音乐（受不了）。" },
      { s: "求职 · 承受压力", en: "Good workers can bear pressure and still keep calm.", coll: "bear pressure", cue: "好员工能 ____ 压力并保持冷静（承受）。" },
      { s: "生活 · 记住提醒", en: "Please bear in mind that the shop closes at nine.", coll: "bear in mind", cue: "请 ____ 商店九点关门（记住）。" }
    ],
    out: { prompt: "用 can't bear 造一句：你最受不了什么？", starter: "I can't bear ____." },
    quiz: [{ q: "can't bear the pain 中 bear 的意思是？", opts: ["忍受", "熊", "生育", "承担"], ans: 0 }]
  },

  "issue": {
    analogy: "把 issue 想成「发通知 / 发证件」——平时是「问题」，作动词是「正式发布」。",
    sim: "相似点：作名词「问题」和 problem 相近。",
    diff: "不同点：作动词 issue = 发布、发行（声明 / 证件）；作名词 issue = 议题 / 问题。",
    coll: "issue a statement / issue a passport / at issue",
    ex: "The school will issue a notice about the new schedule.",
    exzh: "学校将发布关于新时间表的通知。",
    pitfall: "假朋友：issue 作动词读 /ˈɪʃuː/，不是「问题」；issue a statement = 发表声明。",
    scenes: [
      { s: "校园 · 发布通知", en: "The office will issue the exam timetable next week.", coll: "issue", cue: "办公室下周将 ____ 考试时间表（发布）。" },
      { s: "求职 · 发工资条", en: "The company issues payslips on the last day of each month.", coll: "issues", cue: "公司每月最后一天 ____ 工资条（发放）。" },
      { s: "旅行 · 发证件", en: "The embassy will issue your visa within a week.", coll: "issue", cue: "使馆将在一周内 ____ 你的签证（签发）。" }
    ],
    out: { prompt: "用 issue 造一句：学校或公司会「发布」什么？", starter: "The university will issue ____." },
    quiz: [{ q: "issue a statement 中 issue 的意思是？", opts: ["发布、发行", "问题", "议题", "流出"], ans: 0 }]
  },

  "cover": {
    analogy: "把 cover 想成「记者手里的话筒」——除了「盖住」，它还能「报道」「支付」「走完（路程）」。",
    sim: "相似点：都含「覆盖、涉及」的意思。",
    diff: "不同点：作动词 cover 有多个僻义：报道（新闻）、支付（费用）、涵盖。",
    coll: "cover the story / cover the cost / cover a distance",
    ex: "The reporter went to cover the opening ceremony.",
    exzh: "记者去报道开幕式。",
    pitfall: "假朋友：cover 不只是「盖住」；cover the story = 报道，cover the cost = 支付费用。",
    scenes: [
      { s: "校园 · 校报报道", en: "The school newspaper covered the sports meeting.", coll: "covered", cue: "校报 ____ 了运动会（报道）。" },
      { s: "求职 · 补贴路费", en: "The company will cover your travel costs for the interview.", coll: "cover", cue: "公司将 ____ 你的面试路费（支付）。" },
      { s: "旅行 · 保险覆盖", en: "This insurance covers medical costs during the trip.", coll: "covers", cue: "这份保险 ____ 旅行期间的医疗费用（覆盖）。" }
    ],
    out: { prompt: "用 cover 造一句（报道或支付）。", starter: "The news will cover ____." },
    quiz: [{ q: "cover the story 中 cover 的意思是？", opts: ["报道", "覆盖", "遮盖", "掩护"], ans: 0 }]
  },

  "charge": {
    analogy: "把 charge 想成「三头插座」——一头「收费」，一头「充电」，一头「指控」。",
    sim: "相似点：都含「把责任 / 能量 / 费用加到某处」。",
    diff: "不同点：charge 多义：收费、充电、指控，靠宾语区分。",
    coll: "charge sb for sth / charge the phone / in charge of / be charged with",
    ex: "The hotel will charge you extra for the breakfast.",
    exzh: "酒店会额外收取你的早餐费。",
    pitfall: "假朋友：charge 一词三义，看宾语：charge the phone（充电）、charge sb（收费 / 指控）。",
    scenes: [
      { s: "校园 · 给手机充电", en: "I need to charge my phone before class.", coll: "charge", cue: "上课前我要 ____ 手机（充电）。" },
      { s: "求职 · 负责项目", en: "She is in charge of the new project.", coll: "in charge of", cue: "她 ____ 这个新项目（负责）。" },
      { s: "旅行 · 餐厅收费", en: "This restaurant charges extra for drinks.", coll: "charges", cue: "这家餐厅对饮料额外 ____（收费）。" }
    ],
    out: { prompt: "用 charge 造一句（任选收费 / 充电 / 负责一个意思）。", starter: "The hotel charges ____ for ____." },
    quiz: [{ q: "charge the phone 中 charge 的意思是？", opts: ["充电", "收费", "指控", "负责"], ans: 0 }]
  },

  "figure": {
    analogy: "把 figure 想成「算账的人」——名词是「数字 / 身材」，figure out 是「把账算明白、想通」。",
    sim: "相似点：都围绕「数字 / 形状」。",
    diff: "不同点：figure out = 想出、弄明白；作名词 = 数字、身材。",
    coll: "figure out / public figure / a key figure",
    ex: "I can't figure out how to solve this math problem.",
    exzh: "我想不出怎么解这道数学题。",
    pitfall: "假朋友：figure out 是「弄明白」，别按字面翻成「算出数字」。",
    scenes: [
      { s: "校园 · 一起解题", en: "We finally figured out the answer together.", coll: "figured out", cue: "我们终于一起 ____ 了答案（想出来）。" },
      { s: "求职 · 想明白方向", en: "I need to figure out what job suits me.", coll: "figure out", cue: "我要 ____ 什么工作适合我（想明白）。" },
      { s: "旅行 · 规划路线", en: "Let's figure out the best route to the station.", coll: "figure out", cue: "我们来 ____ 去车站的最佳路线（弄明白）。" }
    ],
    out: { prompt: "用 figure out 造一句：你最近想明白 / 正在想的一件事。", starter: "I'm trying to figure out ____." },
    quiz: [{ q: "figure out 中 figure 的意思是？", opts: ["想出、弄明白", "数字", "身材", "认为"], ans: 0 }]
  }

};

/* 深度加工链补充层：情景定位 + 作文小段（人工精写，只覆盖手写词） */
window.__COACH_EXTRA = {
  "address": { scene: "社会现象 · 问题解决型作文", essay: "Air pollution is a serious problem in many cities. To solve it, the government should address the causes of pollution and encourage clean energy." },
  "significant": { scene: "图表 / 社会现象", essay: "The chart shows a significant increase in online learners. This trend plays a significant part in modern education." },
  "contribute": { scene: "环保 / 社会现象", essay: "Everyone can contribute to protecting the environment. Small actions like recycling contribute to a greener city." },
  "manifest": { scene: "书面语 · 议论文", essay: "The value of reading is manifest in many ways. It improves our writing, and its effect on thinking is equally manifest." },
  "comply": { scene: "规则 / 校园", essay: "All students must comply with the school rules. Those who comply with the regulations help create a safe and orderly campus." },
  "apply": { scene: "就业 / 校园申请", essay: "When you apply for a job, prepare your resume carefully. You can also apply for a scholarship to support your study." },
  "account": { scene: "图表 / 原因分析", essay: "Online shopping accounts for a large part of today's sales. We should also take its effect on small shops into account." },
  "depend": { scene: "社会现象 / 观点论证", essay: "Whether we succeed depends on our daily effort. Good habits depend on self-control rather than luck." },
  "focus": { scene: "校园 / 学习建议", essay: "Students should focus on their weak subjects. Focusing on one task at a time also improves efficiency." },
  "prevent": { scene: "健康 / 环保", essay: "Wearing masks helps prevent the spread of disease. Good habits can prevent many health problems." },
  "result": { scene: "原因分析 / 图表", essay: "Careless driving often results in accidents, and these accidents usually result from bad habits and impatience." },
  "access": { scene: "科技 / 教育", essay: "Students now have easy access to online courses. Access to information has changed the way we learn." },
  "require": { scene: "规则 / 校园", essay: "This course requires students to finish a project. The job requires both skills and patience." },
  "obtain": { scene: "就业 / 申请", essay: "To obtain a visa, you need a valid passport. You can obtain more information from the official website." },
  "purchase": { scene: "消费 / 图表", essay: "More people purchase goods online than before. Before you make a purchase, compare prices carefully." },
  "bear": { scene: "压力 / 社会现象", essay: "Many students cannot bear the pressure of exams. Learning to bear pressure is a useful skill." },
  "issue": { scene: "校园 / 通知", essay: "The school will issue a notice about the holiday. Please read the notice carefully before you leave." },
  "cover": { scene: "媒体 / 校园", essay: "The school newspaper covered the sports meeting, and the report covered all the main events." },
  "charge": { scene: "生活 / 消费", essay: "The hotel charges extra for breakfast. Remember to charge your phone before you leave." },
  "figure": { scene: "校园 / 问题解决", essay: "I finally figured out how to solve the problem. First, figure out what you really need." }
};
