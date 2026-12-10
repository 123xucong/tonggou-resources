/* ===========================================================
   同构四六级 · 语法陪练台
   数据：五模块题库 + 一次一题的交互（先答后反馈）。
   反馈顺序：判断依据 → 错在哪 → 同类场景句 → 下一题。
   =========================================================== */

(function () {
  "use strict";

  var esc = function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };

  /* 题型 */
  var TYPES = {
    choice: "选择",
    correct: "改错",
    combine: "合并句子",
    rewrite: "翻译/改写",
    invert: "倒装/强调改写"
  };

  /* 模块 */
  var MODULES = [
    { id: "m1", k: "1", name: "三大从句" },
    { id: "m2", k: "2", name: "非谓语动词" },
    { id: "m3", k: "3", name: "虚拟语气" },
    { id: "m4", k: "4", name: "时态语态·主谓一致" },
    { id: "m5", k: "5", name: "倒装与强调" }
  ];

  /* 题库。choice/correct 用 opts + ans；combine/rewrite/invert 用 ref（参考答案）。 */
  var BANK = [
    /* ============ 模块1 三大从句 ============ */
    { m: "m1", type: "choice", q: "选出正确的引导词：", stem: "The book ____ cover is blue belongs to me.", zh: "封面是蓝色的那本书是我的。",
      opts: ["that", "whose", "which"], ans: 1,
      basis: "先行词 the book 是物，但空格后是名词 cover，缺一个「谁的」定语。关系代词作定语只能用 whose（= the book's）。",
      wrong: ["that 不作定语，无法修饰 cover", "which 在从句里作主语/宾语，不能表「书的」所有关系"],
      sim: "The student ____ bag was lost is looking for it.（whose）" },
    { m: "m1", type: "correct", q: "指出错误并改正：", stem: "I like my hometown, that has a long history.", zh: "我喜欢我的家乡，它历史悠久。",
      opts: ["that → which", "has → have", "history → histories"], ans: 0,
      basis: "逗号后的从句是非限制性定语从句，关系词不能用 that，只能用 which（指物）。",
      wrong: ["hometown 是单数，has 正确", "history 作「历史」不可数，用原形正确"],
      sim: "She bought a car, which cost her a lot." },
    { m: "m1", type: "choice", q: "选出正确的引导词：", stem: "____ he said is true.", zh: "他说的话是真的。",
      opts: ["That", "What", "Which"], ans: 1,
      basis: "主句缺主语，由从句充当；从句里 said 缺宾语，需要一个能作宾语的连接词，what 正合适。",
      wrong: ["that 只连接不作成分，said 后缺宾语讲不通", "which 是定语从句的关系词，这里没有先行词"],
      sim: "____ you need is more practice.（What）" },
    { m: "m1", type: "combine", q: "用定语从句把两句合并成一句：", stem: "The girl is my sister. / She is singing on the stage.", zh: "那个女孩是我妹妹。/ 她正在台上唱歌。",
      ref: "The girl who is singing on the stage is my sister.",
      basis: "先行词 the girl 是人，关系词 who 作从句主语；用 who/that 都行，who 更常见。",
      wrong: "常见错：把 who 漏掉、或语序写成 She is singing who is my sister（关系词要跟在先行词后面）。",
      sim: "The man who helped me is my teacher." },
    { m: "m1", type: "choice", q: "选出正确的引导词：", stem: "____ he was tired, he kept working.", zh: "尽管他很累，他还是继续工作。",
      opts: ["Because", "Although", "So"], ans: 1,
      basis: "前后是「让步」关系（累，却还继续），用 although；because 是因果，逻辑正好反了。",
      wrong: ["because 表示原因，「因为累所以继续」逻辑矛盾", "so 表结果，不能引导让步状语从句"],
      sim: "Although it rained, they went out." },

    /* ============ 模块2 非谓语 ============ */
    { m: "m2", type: "choice", q: "选出正确的非谓语形式：", stem: "She stopped ____ a rest because she was tired.", zh: "因为累了，她停下来休息。",
      opts: ["take", "to take", "taking"], ans: 1,
      basis: "stop to do = 停下来去做另一件事（目的）；stop doing = 停止正在做的事。这里是「停下来去休息」，用 to take。",
      wrong: ["不定式不能省 to", "stop taking = 停止休息，逻辑相反"],
      sim: "He stopped to buy some water." },
    { m: "m2", type: "choice", q: "选出正确的非谓语形式：", stem: "The house ____ last year is very big.", zh: "去年建的那栋房子很大。",
      opts: ["built", "building", "to build"], ans: 0,
      basis: "house 和 build 是被动关系（房子被建），且 last year 表示已完成，用过去分词 built 作后置定语。",
      wrong: ["building 表主动，房子不能自己建自己", "to build 表将来，与 last year 已发生矛盾"],
      sim: "The bridge built in 2000 is still in use." },
    { m: "m2", type: "correct", q: "指出错误并改正：", stem: "Walk in the park, she met an old friend.", zh: "在公园散步时，她遇到一位老朋友。",
      opts: ["Walk → Walking", "met → meet", "park → parks"], ans: 0,
      basis: "句子已有谓语 met，Walk 应降级为现在分词 Walking 作状语，逻辑主语 she，主动关系。",
      wrong: ["met 是主句谓语，过去时正确", "park 单数正确"],
      sim: "Waiting for the bus, he read a book." },
    { m: "m2", type: "rewrite", q: "把中文翻译成英文（用非谓语）：", stem: "为了省钱，他每天骑自行车上班。",
      ref: "To save money, he rides a bike to work every day.",
      basis: "to save 表目的，逻辑主语 he，主动；「省钱」是目的，用不定式作状语。",
      wrong: "常见错：写成 For save money（中式英语）或用 saving（无目的含义）。",
      sim: "To improve her English, she reads aloud every day." },
    { m: "m2", type: "choice", q: "选出正确的非谓语形式：", stem: "I remember ____ the door before I left.", zh: "我记得离开前锁了门。",
      opts: ["lock", "to lock", "locking"], ans: 2,
      basis: "remember doing = 记得做过（已做）；remember to do = 记得去做（未做）。「离开前」是过去已完成动作，用 locking。",
      wrong: ["缺不定式标志", "to lock 是「记得要去锁」，但已经离开，时间矛盾"],
      sim: "I remember meeting him before." },

    /* ============ 模块3 虚拟语气 ============ */
    { m: "m3", type: "choice", q: "选出正确的形式：", stem: "If I ____ you, I would accept the offer.", zh: "如果我是你，我会接受这个邀请。",
      opts: ["am", "were", "will be"], ans: 1,
      basis: "对现在的虚拟，if 从句用过去时，be 动词一律用 were（不管主语第几人称）。",
      wrong: ["am 是真实条件，但「我是你」不可能，是虚拟", "if 从句不用将来时"],
      sim: "If I had more time, I would help you." },
    { m: "m3", type: "choice", q: "选出正确的形式：", stem: "The doctor suggested that he ____ more exercise.", zh: "医生建议他多锻炼。",
      opts: ["does", "do", "did"], ans: 1,
      basis: "suggest 等建议命令动词后的宾语从句用 (should) + 动词原形，should 可省略，所以用 do。",
      wrong: ["第三人称加 s 是真实语气，虚拟要原形", "did 是过去式，虚拟从句用原形"],
      sim: "The teacher insisted that we hand in the homework on time." },
    { m: "m3", type: "correct", q: "指出错误并改正：", stem: "It's high time that we go to bed.", zh: "是我们该睡觉的时候了。",
      opts: ["go → went", "that → which", "bed → the bed"], ans: 0,
      basis: "It's high time that... 从句用一般过去时表虚拟，go 应改为 went。",
      wrong: ["high time 后接 that 从句正确", "go to bed 是固定搭配，不加 the"],
      sim: "It's high time that he left." },
    { m: "m3", type: "choice", q: "选出正确的形式：", stem: "If I had known the truth, I ____ you.", zh: "如果我当时知道真相，我就会告诉你了。",
      opts: ["would tell", "would have told", "will tell"], ans: 1,
      basis: "对过去的虚拟：从句 had known（过去完成），主句用 would have done。",
      wrong: ["would tell 是对现在的虚拟，与 had known 不匹配", "will tell 不是虚拟结构"],
      sim: "If he had studied harder, he would have passed." },
    { m: "m3", type: "rewrite", q: "把中文翻译成英文（用虚拟语气）：", stem: "要是我早点出发，就不会迟到了。",
      ref: "If I had left earlier, I wouldn't have been late.",
      basis: "对过去虚拟：从句 had done，主句 would (not) have done。",
      wrong: "常见错：用一般过去或将来时，漏掉 would have done 结构。",
      sim: "If she had come, she would have seen it." },

    /* ============ 模块4 时态语态·主谓一致 ============ */
    { m: "m4", type: "choice", q: "选出正确的时态：", stem: "By the end of last year, they ____ 1000 books.", zh: "到去年年底，他们已经读了 1000 本书。",
      opts: ["read", "have read", "had read"], ans: 2,
      basis: "by the end of + 过去时间，表示「过去的过去」，用过去完成时 had read。",
      wrong: ["一般过去不能表达「到某时已累计」", "现在完成的参照点是现在，不是去年"],
      sim: "By the time I arrived, the film had begun." },
    { m: "m4", type: "choice", q: "选出正确的形式（主谓一致）：", stem: "Not only the students but also the teacher ____ the meeting.", zh: "不仅学生，老师也参加了会议。",
      opts: ["attend", "attends", "attending"], ans: 1,
      basis: "not only...but also 连接并列主语时，谓语遵循「就近原则」，靠近 teacher（单数），用 attends。",
      wrong: ["attend 是复数，但就近 teacher 是单数", "attending 是非谓语，不能作谓语"],
      sim: "Neither he nor I am wrong." },
    { m: "m4", type: "correct", q: "指出错误并改正：", stem: "All the information are useful.", zh: "所有信息都有用。",
      opts: ["All → The", "are → is", "useful → use"], ans: 1,
      basis: "information 是不可数名词，谓语用单数 is。",
      wrong: ["All the information 正确", "useful 是形容词作表语，正确"],
      sim: "The news is exciting." },
    { m: "m4", type: "choice", q: "选出正确的时态：", stem: "The meeting ____ when I got there.", zh: "我到那里时，会议已经开始了。",
      opts: ["started", "had started", "starts"], ans: 1,
      basis: "主句动作 started 发生在 got there（过去）之前，用过去完成 had started。",
      wrong: ["started 与 got 几乎同时，不能表达「已开始」", "starts 是现在时，时间错误"],
      sim: "She had left before I arrived." },
    { m: "m4", type: "choice", q: "选出正确的语态：", stem: "This novel ____ by many students last year.", zh: "这本小说去年被很多学生读过。",
      opts: ["read", "was read", "has read"], ans: 1,
      basis: "novel 和 read 是被动关系（小说被读），且 last year 是过去，用 was read。",
      wrong: ["read 主动，小说不能自己读自己", "has read 是主动完成，不是被动"],
      sim: "The bridge was built in 1990." },

    /* ============ 模块5 倒装与强调 ============ */
    { m: "m5", type: "invert", q: "把普通句改写成倒装句：", stem: "I have never seen such a beautiful place.", zh: "我从未见过这么美的地方。",
      ref: "Never have I seen such a beautiful place.",
      basis: "否定词 never 置于句首，句子要部分倒装：把助动词 have 提到主语 I 之前。",
      wrong: "常见错：不倒装、或忘记把助动词提前（写成 Never I have seen）。",
      sim: "Never has he been to Beijing." },
    { m: "m5", type: "invert", q: "把普通句改写成倒装句：", stem: "He not only sings well but also dances well.", zh: "他不仅唱歌好，跳舞也好。",
      ref: "Not only does he sing well, but he also dances well.",
      basis: "not only 置于句首，前半句部分倒装（加助动词 does 提前），but 后半句保持正常语序。",
      wrong: "常见错：只倒装前半句、但忘了加助动词 does；或把后半句也倒装。",
      sim: "Not only did she win, but she also broke the record." },
    { m: "m5", type: "rewrite", q: "用强调句强调划线部分（in the library）：", stem: "I met him in the library.", zh: "我在图书馆遇到了他。",
      ref: "It was in the library that I met him.",
      basis: "强调句结构：It is/was + 被强调部分 + that/who + 其余部分。强调地点状语 in the library 时用 that，不用 where。",
      wrong: "常见错：用 where 代替 that（强调状语用 that）；或语序还原错。",
      sim: "It was yesterday that she arrived." },
    { m: "m5", type: "choice", q: "选出正确的倒装结构：", stem: "Only when he returned ____ realize the truth.", zh: "只有当他回来时，他才意识到真相。",
      opts: ["did he", "he did", "he was"], ans: 0,
      basis: "only + 状语从句置于句首，主句要部分倒装，加助动词 did 并提前。",
      wrong: ["he did 未倒装", "he was 助动词用错，这里应用 did"],
      sim: "Only then did I understand." },
    { m: "m5", type: "correct", q: "指出错误并改正：", stem: "It was him who won the prize.", zh: "是他赢得了奖品。",
      opts: ["him → he", "was → is", "who → whom"], ans: 0,
      basis: "强调句中，被强调的人作主语时用主格 he，不用宾格 him。",
      wrong: ["was 是过去时，可保留", "who 作主语正确，不用 whom"],
      sim: "It was she who solved the problem." }
  ];

  /* 存储 */
  var KEY = "drill_stats_v1";
  var S = { total: 0, right: 0 };
  function load() { try { var r = localStorage.getItem(KEY); if (r) S = JSON.parse(r) || S; } catch (e) {} }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* 状态 */
  var state = { mode: "auto", mod: "m1", qi: {}, answered: false, current: null };
  MODULES.forEach(function (m) { state.qi[m.id] = 0; });

  function nextQuestion() {
    var q;
    if (state.mode === "auto") {
      // 五模块循环
      var order = MODULES.map(function (m) { return m.id; });
      var list = BANK.filter(function (b) { return b.m === state.mod; });
      q = list[state.qi[state.mod] % list.length];
      // 推进：下一个模块
      var idx = order.indexOf(state.mod);
      state.mod = order[(idx + 1) % order.length];
    } else {
      var list2 = BANK.filter(function (b) { return b.m === state.mod; });
      q = list2[state.qi[state.mod] % list2.length];
      state.qi[state.mod]++;
    }
    state.current = q;
    state.answered = false;
    renderQuestion(q);
  }

  function renderQuestion(q) {
    var mod = null;
    MODULES.forEach(function (m) { if (m.id === q.m) mod = m; });
    document.getElementById("drModTag").textContent = "模块" + mod.k + " · " + mod.name;
    document.getElementById("drTypeTag").textContent = TYPES[q.type];

    document.getElementById("drQuestion").innerHTML =
      '<p style="margin:0 0 4px">' + esc(q.q) + "</p>" +
      '<span class="stem">' + esc(q.stem) + "</span>" +
      (q.zh ? '<span class="zh">' + esc(q.zh) + "</span>" : "");

    var optsBox = document.getElementById("drOptions");
    var freeBox = document.getElementById("drFree");
    var fbBox = document.getElementById("drFeedback");
    var actBox = document.getElementById("drActions");

    fbBox.hidden = true;
    fbBox.innerHTML = "";
    actBox.innerHTML = "";

    if (q.type === "choice" || q.type === "correct") {
      optsBox.hidden = false;
      freeBox.hidden = true;
      optsBox.innerHTML = q.opts.map(function (o, i) {
        return '<button class="dr-opt" type="button" data-i="' + i + '"><span class="k">' + "ABCD".charAt(i) + "</span><span class='v'>" + esc(o) + "</span></button>";
      }).join("");
    } else {
      optsBox.hidden = true;
      optsBox.innerHTML = "";
      freeBox.hidden = false;
      freeBox.innerHTML = '<textarea id="drText" placeholder="先在这里写下你的答案（合并句 / 翻译 / 改写），再点下方按钮看反馈……"></textarea>' +
        '<div class="dr-actions"><button class="btn" id="drReveal" type="button">我答完了，看反馈</button></div>';
    }

    document.getElementById("drStage").hidden = false;
    document.getElementById("drCount").textContent = "本模块第 " + ((state.qi[q.m] % Math.max(1, BANK.filter(function (b) { return b.m === q.m; }).length)) + 1) + " 题";
  }

  function reveal(q, chosenIdx, ok) {
    var fbBox = document.getElementById("drFeedback");
    fbBox.hidden = false;

    var verdict = ok ? '<span class="ok">✓ 答对了</span>' : '<span class="no">✗ 答错了</span>';
    var wrongNote = "";
    if (chosenIdx != null && q.wrong && chosenIdx !== q.ans) {
      wrongNote = q.wrong[chosenIdx] || "再想想这条判断依据。";
    }

    var fb =
      '<div class="dr-fb-row"><b>你的作答</b>' + verdict + "</div>" +
      '<div class="dr-fb-row"><b>判断依据</b>' + esc(q.basis) + "</div>";

    if (q.type === "choice" || q.type === "correct") {
      fb += '<div class="dr-fb-row"><b>正确答案</b><span class="en">' + esc(q.opts[q.ans]) + "</span></div>";
    } else {
      fb += '<div class="dr-fb-row"><b>参考答案</b><span class="en">' + esc(q.ref) + "</span></div>";
    }
    if (wrongNote) fb += '<div class="dr-fb-row"><b>你错在哪</b>' + esc(wrongNote) + "</div>";
    fb += '<div class="dr-fb-row"><b>同类场景句</b><span class="en">' + esc(q.sim) + "</span></div>";

    fbBox.innerHTML = fb;

    var actBox = document.getElementById("drActions");
    actBox.innerHTML = '<button class="btn" id="drNext" type="button">下一题 <span class="arr">→</span></button>' +
      '<button class="btn ghost" id="drAgain" type="button">再出一题同类</button>';
  }

  function bind() {
    document.getElementById("drModules").addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-mod]");
      if (!btn) return;
      var modId = btn.dataset.mod;
      if (modId === "auto") { state.mode = "auto"; }
      else { state.mode = "fixed"; state.mod = modId; }
      highlightModules();
      nextQuestion();
    });

    document.getElementById("drOptions").addEventListener("click", function (e) {
      var opt = e.target.closest(".dr-opt");
      if (!opt || state.answered) return;
      var i = parseInt(opt.dataset.i, 10);
      var q = state.current;
      var ok = i === q.ans;
      state.answered = true;

      var opts = document.querySelectorAll(".dr-opt");
      for (var k = 0; k < opts.length; k++) {
        opts[k].classList.add("disabled");
        var ki = parseInt(opts[k].dataset.i, 10);
        if (ki === q.ans) opts[k].classList.add("right");
        else if (ki === i) opts[k].classList.add("wrong");
      }
      S.total++; if (ok) S.right++; save(); renderStats();
      reveal(q, i, ok);
    });

    document.getElementById("drStage").addEventListener("click", function (e) {
      if (e.target.closest("#drReveal")) {
        if (state.answered) return;
        state.answered = true;
        var q = state.current;
        S.total++; S.right++; save(); renderStats();
        // 翻译/改写题：视为「已完成」，反馈不判对错，只给依据与参考
        revealFree(q);
      } else if (e.target.closest("#drNext")) {
        nextQuestion();
      } else if (e.target.closest("#drAgain")) {
        // 同类：当前模块再出下一题
        state.mode = "fixed";
        state.qi[state.current.m]++;
        highlightModules();
        nextQuestion();
      }
    });
  }

  function revealFree(q) {
    var fbBox = document.getElementById("drFeedback");
    fbBox.hidden = false;
    var fb =
      '<div class="dr-fb-row"><b>判断依据</b>' + esc(q.basis) + "</div>" +
      '<div class="dr-fb-row"><b>参考答案</b><span class="en">' + esc(q.ref) + "</span></div>" +
      '<div class="dr-fb-row"><b>常见错在哪</b>' + esc(q.wrong) + "</div>" +
      '<div class="dr-fb-row"><b>同类场景句</b><span class="en">' + esc(q.sim) + "</span></div>";
    fbBox.innerHTML = fb;
    var actBox = document.getElementById("drActions");
    actBox.innerHTML = '<button class="btn" id="drNext" type="button">下一题 <span class="arr">→</span></button>';
  }

  function highlightModules() {
    var btns = document.querySelectorAll("#drModules button");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var on = b.dataset.mod === "auto" ? (state.mode === "auto") : (state.mode === "fixed" && state.mod === b.dataset.mod);
      b.classList.toggle("on", on);
    }
  }

  function renderModules() {
    var box = document.getElementById("drModules");
    var auto = '<button type="button" data-mod="auto" class="on">🔁 循环（默认）</button>';
    var mods = MODULES.map(function (m) {
      return '<button type="button" data-mod="' + m.id + '"><span class="k">模块' + m.k + "</span>" + esc(m.name) + "</button>";
    }).join("");
    box.innerHTML = auto + mods;
  }

  function renderStats() {
    document.getElementById("stTotal").textContent = S.total;
    document.getElementById("stRight").textContent = S.right;
    document.getElementById("stAcc").textContent = S.total ? Math.round((S.right / S.total) * 100) + "%" : "—";
  }

  function init() {
    load();
    renderModules();
    renderStats();
    bind();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
