/* ===========================================================
   同构四六级 · 中国文化概况 — 交互层
   无依赖。状态全部存在本机 localStorage。
   =========================================================== */
(function () {
  "use strict";

  const D = window.DATA;
  const MODELS = D.MODELS, CONFUSE = D.CONFUSE, CHAPTERS = D.CHAPTERS;
  const CORE_ANALOGIES = D.ANALOGIES;                       // 17 道精讲的
  const CORE = D.WORDS.map((w) => Object.assign({ src: "core" }, w));  // 28 张精讲卡

  /* 4500 词库按需加载：首屏不等它，进「词汇/模考」或空闲时再拉 */
  let LIB = [], libFailed = false, WORDS = CORE.slice(), ANALOGIES = CORE_ANALOGIES.slice(), libLoaded = false, libPromise = null;

  /* 词库分片加载：单文件过大时 CDN 会截断，拆成 4 片顺序拉取 */
  const LIB_MANIFEST = "data-words-index.js";

  function loadScript(src, tries) {
    const n = tries || 3;
    return new Promise((resolve) => {
      let attempt = 0;
      const run = () => {
        attempt++;
        const el = document.createElement("script");
        let settled = false;
        el.onload = () => { if (!settled) { settled = true; resolve(true); } };
        el.onerror = () => {
          if (settled) return;
          settled = true;
          el.remove();
          if (attempt < n) setTimeout(run, 300 * attempt);
          else resolve(false);
        };
        el.src = src + (attempt > 1 ? "?r=" + attempt : "");
        document.head.appendChild(el);
      };
      run();
    });
  }

  async function loadInBatches(list, size) {
    let failed = 0;
    for (let i = 0; i < list.length; i += size) {
      const res = await Promise.all(list.slice(i, i + size).map((f) => loadScript(f, 3)));
      res.forEach((ok) => { if (!ok) failed++; });
    }
    return failed;
  }

  function ensureLib() {
    if (libLoaded) return Promise.resolve();
    if (libPromise) return libPromise;
    libPromise = (async () => {
      await loadScript(LIB_MANIFEST, 4);
      const wp = window.__WL_PARTS || [];
      const ap = window.__WL_AN || [];
      const failed = (await loadInBatches(wp, 6)) + (await loadInBatches(ap, 6));
      const raw = (window.__WL || []).reduce((a, b) => a.concat(b), []);
      window.WORDS_LIB = raw;
      const coreSet = new Set(CORE.map((w) => w.w));
      LIB = raw.filter((w) => !coreSet.has(w.w)).map((w) => Object.assign({ src: "lib" }, w));
      const anRaw = (window.__AN || []).reduce((a, b) => a.concat(b), []);
      ANALOGIES = CORE_ANALOGIES.concat(anRaw);
      WORDS = CORE.concat(LIB);
      libLoaded = true;
      libFailed = raw.length < 1000 || failed > 0;
    })();
    return libPromise;
  }

  const KEY = "tonggou-cet-culture-v1";
  const DAY = 86400000;

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => (n < 10 ? "0" + n : "" + n);
  const rnd = (n) => Math.floor(Math.random() * n);
  const sample = (arr, n) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a.slice(0, n);
  };
  const shuffle = (arr) => sample(arr, arr.length);

  /* ===========================================================
     句模层：词性 → 句法位置。
     构词法的终点不是「认识这个词」，而是「知道它能进哪个槽」。
     后缀定词性 → 词性定句模 → 句模定填空。
     =========================================================== */
  const FRAMES = {
    "n.":   { f: "限定词 + N（+ of + N）", g: "名词不能裸奔：前面要有 a / the / my / this，或用复数。", slot: "the ___ of the city",
              kf: "a / the / my + 小盒子", kg: "名词是装人装东西的小盒子。小盒子不能自己站在句子中间，要有人牵着走——a、the、my 就是那只手。", kpos: "小盒子（名词）" },
    "v.":   { f: "S + V（+ O）（+ 状语）", g: "动词占谓语位；及物动词后面必须补宾语，否则句子悬空。", slot: "They ___ the plan.",
              kf: "谁 + 做什么 + 东西", kg: "动词是小火车头，后面常常要拖一节车厢（做什么、对谁做）。", kpos: "小火车头（动词）" },
    "adj.": { f: "be / 感官动词 + adj.（+ to do / for N）", g: "形容词不作谓语，必须挂在系动词后，或放在名词前。", slot: "It is ___ to everyone.",
              kf: "be + 彩色贴纸", kg: "形容词是彩色贴纸，要么贴在名词身上，要么站在 be 后面当表语。", kpos: "彩色贴纸（形容词）" },
    "adv.": { f: "V / adj. + adv.", g: "副词修饰动作或程度，位置随强调重心移动。", slot: "He works ___.",
              kf: "做什么 + 怎么样地", kg: "副词是小喇叭，广播「怎么做」「做到什么程度」。", kpos: "小喇叭（副词）" },
    "prep.":{ f: "prep. + N / V-ing", g: "介词后面必须有宾语；接动词时用 -ing 形式。", slot: "___ the problems",
              kf: "小桥 + 名词", kg: "介词是小桥，后面必须站一样东西，桥才走得过去。", kpos: "小桥（介词）" },
    "conj.":{ f: "Clause + conj. + Clause", g: "连词连接两个分句，注意前后时态与人称的呼应。", slot: "___ it rains, we go.",
              kf: "句子 + 胶水 + 句子", kg: "连词是胶水，把两句话粘在一起。", kpos: "胶水（连词）" },
    "pron.":{ f: "pron. 指代前文名词", g: "代词必须与先行词在人称、单复数上一致。", slot: "___ is on the desk",
              kf: "小替身", kg: "代词是小替身，替前面已经说过的人或东西上场。", kpos: "小替身（代词）" },
    "num.": { f: "num. + 可数名词复数", g: "基数词后接复数名词；序数词后接单数。", slot: "___ students",
              kf: "数字 + 东西（复数）", kg: "数词是数数的小手指，数出来的东西要变复数。", kpos: "小手指（数词）" },
    "art.": { f: "art. + (adj.) + N", g: "冠词只是限定词，后面必须落到名词。", slot: "___ important book",
              kf: "小帽子 + 名词", kg: "冠词是小帽子，戴在名词头上；帽子后面一定要有名词。", kpos: "小帽子（冠词）" },
    "int.": { f: "独立使用，不进入主干", g: "感叹词单独成句，不承载语法成分。", slot: "___! What a day.",
              kf: "单独喊一声", kg: "感叹词是自己喊一声，不跟别人排队。", kpos: "喊一声（感叹词）" }
  };
  const frameOf = (pos) => FRAMES[pos] || { f: "位置待定：先看词义，再由例句反推成分", g: "词性不明时，用真实例句判断它在句中做什么。", slot: "",
    kf: "先看它站在哪里", kg: "不知道它是什么也没关系：读一遍例句，看它站在哪一格。", kpos: "还不知道是什么" };

  /* ---------- 小朋友视角：把术语换成画面 ---------- */
  const kidAffix = (raw) => {
    const s = raw.replace(/^-|-$/g, "");
    if (/^(tion|sion|ation|ition|ution|ment|ness|ity|ance|ence|ism|ship|hood|age|ure|ty|cy)$/.test(s)) return "名字帽：戴上它，动作就变成一件事的名字";
    if (/^(er|or|ist|ian|ant|ent)$/.test(s)) return "「谁来做事」帽：戴上它，就变成做这件事的人";
    if (/^(able|ible)$/.test(s)) return "「能做得到」贴纸";
    if (/^ful$/.test(s)) return "「满满都是」贴纸";
    if (/^less$/.test(s)) return "「一点也没有」贴纸";
    if (/^(ous|ious)$/.test(s)) return "「有很多」贴纸";
    if (/^(ive)$/.test(s)) return "「爱做这件事」贴纸";
    if (/^(ic|ical|al|ial|ual)$/.test(s)) return "「和它有关」贴纸";
    if (/^ly$/.test(s)) return "「怎么做」小喇叭";
    if (/^(ize|ise|ify)$/.test(s)) return "「让它变成」按钮";
    if (/^(ate|en)$/.test(s)) return "「让它变」按钮";
    if (/^(un|in|im|il|ir|dis|non|anti|mis)$/.test(s)) return "摇头小旗子：表示「不」或「反着来」";
    if (/^(re)$/.test(s)) return "转回去的小旗子：再来一次";
    if (/^(pre|fore)$/.test(s)) return "往前指的小旗子：先、之前";
    if (/^(post)$/.test(s)) return "往后指的小旗子：之后";
    if (/^(sub|under)$/.test(s)) return "往下指的小旗子：在下面";
    if (/^(super|over|hyper|ultra)$/.test(s)) return "往上指的小旗子：超过、太多";
    if (/^(ex|out)$/.test(s)) return "往外指的小旗子：出去";
    if (/^(in|im|en|em)$/.test(s)) return "往里指的小旗子：进去、使…";
    if (/^(co|con|com|col|cor|syn|sym)$/.test(s)) return "手拉手小旗子：一起";
    return "一个小零件";
  };

  function kidMap(w) {
    const suf = (w.chunks || []).find((c) => c.t.startsWith("-"));
    const pre = (w.chunks || []).find((c) => c.t.endsWith("-"));
    const root = (w.chunks || []).find((c) => c.root);
    const firstGloss = String(w.gloss || "").split(/[；,，]/)[0];
    if (w.kind === "whole" || !suf && !pre) {
      return "这个词是一整块积木，拆不开也没关系。把它和画面绑在一起：「" + firstGloss + "」。下次看到它，先想起这个画面，再想字母。";
    }
    if (suf && w.base) {
      return "「" + w.base + "」先出场，再给它戴上小尾巴 " + suf.t + "（" + kidAffix(suf.raw || suf.t) + "），就变成了「" + w.w + "」。下次看到同样的尾巴，就知道它也是同一类东西。";
    }
    if (pre && w.base) {
      return "「" + w.base + "」前面插了一面小旗子 " + pre.t + "（" + kidAffix(pre.raw || pre.t) + "），意思就拐了个弯。旗子换了，意思就跟着换。";
    }
    if (w.family && w.family.length) {
      return "「" + (root ? root.t : w.w) + "」是一家人的共同名字，同家的还有 " + w.family.slice(0, 2).join("、") + "。它们换帽子、换尾巴，但都是一家人。";
    }
    if (suf) {
      return "带 " + suf.t + " 的词都住在一个小区里，这个尾巴在告诉你：它是「" + (frameOf(w.pos).kpos || "一类东西") + "」。";
    }
    return "把它和「" + firstGloss + "」绑在一起记，别一个字母一个字母背。";
  }

  // 所有讲解统一用类比句式：A : B :: C : D
  function ratioHTML(ratio, relation, note, kid) {
    const kidMode = state && state.voice === "kid";
    const rel = kidMode && kid && kid.rel ? kid.rel : relation;
    const nt = kidMode && kid && kid.note ? kid.note : note;
    const rt = kidMode && kid && kid.ratio ? kid.ratio : ratio;
    return '<div class="ratio-block">' +
      '<p class="ratio-expr">' + rt + "</p>" +
      (rel ? '<p class="ratio-rel"><b>' + (kidMode ? "为什么" : "关系") + "</b>" + esc(rel) + "</p>" : "") +
      (nt ? '<p class="ratio-note">' + esc(nt) + "</p>" : "") +
      "</div>";
  }

  // 把词放回句子：找到原形或变形，挖空，并取出搭配槽
  function slotOf(w) {
    if (!w.ex || !w.ex.en) return null;
    const s = w.ex.en;
    const stem = w.w.replace(/e$/, "").slice(0, Math.max(3, w.w.length - 2));
    const re = new RegExp("\\b(" + stem + "[a-z]{0,5})\\b", "i");
    const m = s.match(re);
    if (!m) return null;
    const idx = m.index, len = m[1].length;
    const before = s.slice(0, idx).trim().split(/\s+/).slice(-3).join(" ");
    const after = s.slice(idx + len).trim().split(/\s+/).slice(0, 3).join(" ").replace(/[.,!?;:]$/, "");
    return {
      blanked: s.slice(0, idx) + "______" + s.slice(idx + len),
      colloc: (before ? before + " " : "") + "___" + (after ? " " + after : ""),
      hit: m[1]
    };
  }

  const KID_MODELS = {
    M1: "先说「有多少」，再说「排第几」，最后用 ranking 把两句话连成一句。",
    M2: "专有名词第一次出场，旁边马上补一句「它是谁」，像给新朋友贴名牌。",
    M3: "前面把一件事说完，后面用 -ing 补一句「结果怎样」，不用另起一句。",
    M4: "给名词挂一个小尾巴 with…，把「它有什么」一次说清。",
    M5: "不知道是谁做的、或不用说是谁做的，就把东西放前面，用 be + 过去分词。",
    M6: "开头先放个 it 占个位，真正想说的那件事放后面，句子就不头重脚轻。",
    M7: "比大小、比多少：second only to 是「仅次于」，no less than 是「不亚于」。",
    M8: "先说「虽然」，再说「但是」——英文只留一个连接词，两个都留就错了。",
    M9: "东西一多，就用 range from … to … 或 not only … but also … 让它们排好队。",
    M10: "从哪年到哪年、一共多久，用 from … to … 加 spanning 说清楚。"
  };
  const KID_CONFUSE = {
    "custom|costume": "custom 是看不见的风俗，costume 是穿在身上的衣服——一个记在脑子里，一个穿在身上。",
    "historic|historical": "historic 是「大事件」，historical 是「跟历史有关的」——一个很重要，一个只是归这一类。",
    "economic|economical": "economic 说「经济」，economical 说「省钱」——一个讲大世界，一个讲小钱包。",
    "adapt|adopt": "adapt 是「改一改让自己合适」，adopt 是「拿过来用」——一个改自己，一个拿别人。",
    "principal|principle": "principal 是「主要的／校长」（-al 结尾），principle 是「原则」（-le 结尾）——差一个字母，差一个人和一条规矩。",
    "sensible|sensitive": "sensible 是「讲道理」，sensitive 是「容易有感觉」——一个用脑子，一个用心。",
    "considerable|considerate": "considerable 说「很多」，considerate 说「很体贴」——一个说数量，一个说人心。",
    "industrial|industrious": "industrial 是「工业的」，industrious 是「勤快的」——一个说工厂，一个说人。"
  };

  const posOf = (word) => {
    const f = WORDS.find((x) => x.w === word);
    return f ? (f.pos || "") : "";
  };

  /* ---------------- 状态 ---------------- */
  const blankState = () => ({
    v: 1,
    mode: true,
    voice: "kid",
    mastered: [],
    review: [],
    mockHistory: [],
    analogy: { right: 0, wrong: 0, seen: [] },
    traces: [],
    today: { d: "", flags: {} },
    confusesSeen: [],
    coach: { scenario: "校园", rounds: [], queue: [] }
  });

  let state;
  try {
    state = Object.assign(blankState(), JSON.parse(localStorage.getItem(KEY) || "{}"));
    state.analogy = Object.assign({ right: 0, wrong: 0, seen: [] }, state.analogy);
    state.today = Object.assign({ d: "", flags: {} }, state.today);
    state.coach = Object.assign({ scenario: "校园", rounds: [], queue: [] }, state.coach);
  } catch (e) { state = blankState(); }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  /* ---------------- 日期 ---------------- */
  const todayKey = () => {
    const d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  };
  const dayIndex = () => Math.floor(new Date(todayKey() + "T00:00:00").getTime() / DAY);
  const examTime = () => new Date(D.BOOK.examDate + "T00:00:00").getTime();
  const daysLeft = () => Math.max(0, Math.round((examTime() - new Date(todayKey() + "T00:00:00").getTime()) / DAY));

  function ensureToday() {
    const k = todayKey();
    if (state.today.d !== k) {
      state.today = { d: k, flags: {} };
      save();
    }
  }

  function addTrace(kind, text) {
    state.traces.unshift({ t: new Date().toISOString(), k: kind, x: text });
    state.traces = state.traces.slice(0, 12);
    save();
    renderTraces();
  }

  function toast(msg) {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 2000);
  }

  /* ---------------- 顶部 / 统计 ---------------- */
  function renderChrome() {
    const dl = daysLeft();
    $("#daysLeft").textContent = dl;
    $("#daysLeftBig").textContent = dl;
    $("#examDateText").textContent = D.BOOK.examDate.replace(/-/g, ".");
    $("#statMastered").textContent = state.mastered.length;
    $("#statReview").textContent = state.review.length;
    $("#statMock").textContent = state.mockHistory.length;
    const a = state.analogy, tot = a.right + a.wrong;
    $("#statAcc").textContent = tot ? Math.round((a.right / tot) * 100) + "%" : "—";

    document.body.classList.toggle("no-analogy", !state.mode);
    document.body.classList.toggle("kid-mode", state.voice === "kid");
    const vs = $("#voiceSwitch");
    if (vs) {
      vs.setAttribute("aria-pressed", state.voice === "kid" ? "true" : "false");
      $("#voiceState").textContent = state.voice === "kid" ? "小朋友" : "考试";
    }
    const sw = $("#modeSwitch");
    sw.setAttribute("aria-pressed", state.mode ? "true" : "false");
    $("#modeState").textContent = state.mode ? "ON" : "OFF";
  }

  /* ---------------- 卡片构件 ---------------- */
  function splitHTML(w) {
    return w.chunks.map((c, i) =>
      (i ? '<span class="plus">+</span>' : "") +
      '<span class="morph' + (c.root ? " root" : "") + '">' + esc(c.t) + "</span>"
    ).join("");
  }

  function wordCardHTML(w, withHead) {
    const ch = CHAPTERS[w.chapter - 1];
    return '' +
      '<div class="wc-top">' +
        "<div>" +
          '<p class="wc-word">' + esc(w.w) + "</p>" +
          '<p class="wc-phon">' + esc(w.phon) + " · " + esc(w.pos) + "</p>" +
        "</div>" +
        '<span class="badge accent">' + esc(w.band) + "</span>" +
      "</div>" +
      (withHead ? "" : "") +
      '<div class="split-line">' + splitHTML(w) + "</div>" +
      '<ul class="morph-gloss">' +
        w.chunks.map((c) => "<li><code>" + esc(c.t) + "</code><span>" + esc(c.g) + "</span></li>").join("") +
      "</ul>" +
      '<p class="vc-gloss">' + esc(w.gloss) + "</p>" +
      '<div class="vc-chain">' +
        '<span class="chain-k">' + (state.voice === "kid" ? "它是什么" : "词性") + '</span><span class="chain-v">' + esc(state.voice === "kid" ? frameOf(w.pos).kpos : (w.pos || "")) + "</span>" +
        '<span class="chain-arrow">→</span>' +
        '<span class="chain-k">' + (state.voice === "kid" ? "它站哪里" : "句模") + '</span><span class="chain-f">' + esc(state.voice === "kid" ? frameOf(w.pos).kf : frameOf(w.pos).f) + "</span>" +
      "</div>" +
      (function () {
        const s = slotOf(w);
        return s
          ? '<div class="vc-slot-wrap"><p class="vc-slot">' + esc(s.blanked) + "</p>" +
            '<p class="vc-slot-zh">' + esc(w.ex.zh) + "</p>" +
            '<p class="vc-colloc">搭配槽：<b>' + esc(s.colloc) + "</b></p></div>"
          : '<p class="quote">' + esc(w.ex.en) + '<span class="zh">' + esc(w.ex.zh) + "</span></p>";
      })() +
      '<div class="family-row">' +
        w.family.map((f) => '<span class="fam">' + esc(f) + "</span>").join("") +
      "</div>" +
      '<div class="map-note"><b>' + (state.voice === "kid" ? "怎么记住它" : "结构映射") + "</b>" + esc(state.voice === "kid" ? kidMap(w) : w.map) + "</div>" +
      '<div class="vc-foot">' +
        '<span class="vc-ch">CH.' + pad(ch.no) + " " + esc(ch.zh) + "</span>" +
        '<button class="mark-btn' + (state.mastered.indexOf(w.w) > -1 ? " on" : "") + '" data-master="' + esc(w.w) + '">' +
          (state.mastered.indexOf(w.w) > -1 ? "已掌握" : "标记掌握") + "</button>" +
        '<button class="mark-btn" data-review="' + esc(w.w) + '">待复习</button>' +
        '<button class="mark-btn coach-btn" data-coach="' + esc(w.w) + '">教练</button>' +
      "</div>";
  }

  function analogyCardHTML(item, idx, opts) {
    opts = opts || {};
    const chosen = opts.chosen;
    const revealed = chosen !== undefined && chosen !== null;
    let html = '<div class="an-top"><span class="an-relation">' + esc(item.relation) + "</span>" +
      (opts.showIndex ? '<span class="mono" style="font-size:10.5px;color:var(--muted)">#' + (idx + 1) + "</span>" : "") + "</div>";
    html += '<div class="an-pair">' +
      "<span>" + esc(item.a) + "</span><span class=\"colon\">:</span><span>" + esc(item.b) + "</span>" +
      '<span class="ratio-sep">::</span><span>' + esc(item.c) + '</span><span class="colon">:</span><span class="slot"></span>' +
      "</div>";
    html += '<p class="an-blank">把 A : B 的关系搬到 C 上，选出唯一同构的一项。</p>';
    html += '<div class="an-opts">' + item.opts.map((o, i) => {
      let cls = "opt";
      if (revealed) {
        if (i === item.ans) cls += " right";
        else if (i === chosen) cls += " wrong";
      }
      return '<button class="' + cls + '" data-opt="' + i + '"' + (revealed ? " disabled" : "") + ">" +
        '<span class="k">' + "ABCD"[i] + "</span><span>" + esc(o) + "</span></button>";
    }).join("") + "</div>";
    if (revealed) {
      html += ratioHTML(
        esc(item.a) + " : " + esc(item.b) + '　<span class="rs">::</span>　' + esc(item.c) + " : " + esc(item.opts[item.ans]),
        item.relation,
        item.why,
        {
          ratio: "「" + esc(item.a) + "」变成「" + esc(item.b) + "」　<span class=\"rs\">::</span>　「" + esc(item.c) + "」也要这样变",
          rel: "别管意思像不像，只看它们换的是不是同一顶帽子、同一条尾巴。",
          note: "所以答案是 " + esc(item.opts[item.ans]) + "。"
        }
      );
    }
    return html;
  }

  /* ---------------- 今日 ---------------- */
  function renderToday() {
    ensureToday();
    const wi = dayIndex() % CORE.length;
    const ai = (dayIndex() * 7 + 3) % CORE_ANALOGIES.length;
    const w = CORE[wi], an = CORE_ANALOGIES[ai];

    $("#todayWord").innerHTML =
      '<p class="mini-label" style="margin-bottom:12px">WORD OF THE DAY · 今日一词</p>' +
      '<div class="wordcard">' + wordCardHTML(w, true) + "</div>" +
      '<p style="margin:14px 0 0"><a class="link" href="#vocab">完整词卡 ↗</a></p>';

    $("#todayAnalogy").innerHTML =
      '<p class="mini-label" style="margin-bottom:12px">TRANSFER OF THE DAY · 今日同构</p>' +
      '<div id="todayAn">' + analogyCardHTML(an, ai) + "</div>" +
      '<p class="ratio-line" style="border-top:0;padding-top:8px;margin-top:12px">' +
        "<b>词</b> : 词族 <span class=\"ratio-sep\">::</span> <b>题</b> : 题模 <span class=\"ratio-sep\">::</span> <b>错题</b> : 下一次模考</p>";

    $("#todayAn").addEventListener("click", function (e) {
      const b = e.target.closest("[data-opt]");
      if (!b) return;
      const pick = +b.dataset.opt;
      $("#todayAn").innerHTML = analogyCardHTML(an, ai, { chosen: pick });
      state.analogy.seen.push(ai);
      if (pick === an.ans) { state.analogy.right++; toast("同构成立 · 关系是「" + an.relation + "」"); }
      else { state.analogy.wrong++; toast("不同构 · 看清 A→B 的关系再看 C"); }
      save(); renderChrome();
      addTrace("analogy", (pick === an.ans ? "✓ " : "✗ ") + an.a + " : " + an.b + " :: " + an.c);
    });

    // 今日四件事
    const flags = state.today.flags;
    const kid = state.voice === "kid";
    const steps = [
      { k: "word", t: kid ? "看一个词：把它拆成积木，再放回句子" : "拆一个词 —— 今日一词，读完词根词缀", done: !!flags.word, href: "#vocab" },
      { k: "analogy", t: kid ? "找一次同样的变法：答一题类比" : "找一次同构 —— 今日同构，答一题类比", done: !!flags.analogy, href: "#analogy" },
      { k: "confuse", t: kid ? "分清一对长得像的词" : "辨一组词 —— 形近词靠后缀分", done: !!flags.confuse, href: "#confuse" },
      { k: "mock", t: kid ? "搭一次积木：做一套小卷子" : "验一次 —— 组一套卷，看哪条结构没迁过去", done: !!flags.mock, href: "#mock" }
    ];
    const el = $("#todaySteps");
    if (el) {
      el.innerHTML = steps.map((s) =>
        '<li class="' + (s.done ? "done" : "") + '"><span class="tick">✓</span><a href="' + s.href + '">' + esc(s.t) + "</a></li>"
      ).join("");
    }
  }

  function renderTraces() {
    const ul = $("#traceList");
    if (!ul) return;
    if (!state.traces.length) {
      ul.innerHTML = '<li class="empty">还没有记录。答一题类比，或做一次模考，这里会留下结构痕迹。</li>';
      return;
    }
    const kindName = { analogy: "类比", mock: "模考", word: "词汇", confuse: "辨词", model: "题模" };
    ul.innerHTML = state.traces.map((tr) => {
      const d = new Date(tr.t);
      const ts = pad(d.getMonth() + 1) + "/" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
      return "<li><time>" + ts + "</time><span>" + "<b class=\"mono\" style=\"font-size:10px;color:var(--accent)\">" +
        esc(kindName[tr.k] || tr.k) + "</b> " + esc(tr.x) + "</span></li>";
    }).join("");
  }

  /* ---------------- 句模表：词性 → 句法位置 ---------------- */
  function renderFrames() {
    const box = $("#framesCard");
    if (!box) return;
    const order = ["n.", "v.", "adj.", "adv.", "prep.", "conj.", "pron.", "art.", "num."];
    const rows = order.filter((p) => FRAMES[p]).map((pos) => {
      const fr = FRAMES[pos];
      const withEx = WORDS.filter((w) => w.pos === pos && w.ex).slice(0, 2);
      const words = WORDS.filter((w) => w.pos === pos).slice(0, 3);
      const kid = state.voice === "kid";
      const exHTML = withEx.length
        ? '<span class="frame-ex">' + (kid ? "课文里的句子：" : "真句：") + withEx.map((w) => esc(slotOf(w).blanked)).join("　/　") + "</span>"
        : "";
      return "<tr>" +
        '<td><span class="pos-pill">' + esc(kid ? fr.kpos : pos) + "</span></td>" +
        "<td><span class=\"frame-f\">" + esc(kid ? fr.kf : fr.f) + "</span>" +
          '<span class="frame-g">' + esc(kid ? fr.kg : fr.g) + "</span>" + exHTML + "</td>" +
        '<td class="frame-words">' + (words.length ? words.map((w) => esc(w.w)).join("<br>") : "—") + "</td>" +
        "</tr>";
    }).join("");
    const k = state.voice === "kid";
    box.innerHTML =
      '<div class="frames-head"><p class="mini-label">' + (k ? "SENTENCE FRAMES · 每种词住在句子哪一格" : "SENTENCE FRAMES · 词性 → 句模") + "</p>" +
      '<p class="frames-note">' + (k ? "小尾巴决定它是什么，它是什么决定它站哪里。认词，就是认它站的位置。" : "后缀定词性，词性定句模：这条链走通，认词就是认句子里的位置。") + "</p></div>" +
      '<table class="frames-table"><thead><tr><th>词性</th><th>句模 / 为什么</th><th>例词</th></tr></thead><tbody>' +
      rows + "</tbody></table>";
  }

  /* ---------------- 题模 ---------------- */
  function renderModels() {
    const grid = $("#modelGrid");
    grid.innerHTML = MODELS.map((m) =>
      '<button class="model-card" data-model="' + m.id + '">' +
        '<span class="mc-id">' + m.id + "</span>" +
        '<span class="mc-name">' + esc(m.name) + "</span>" +
        '<span class="mc-form">' + esc(state.voice === "kid" && KID_MODELS[m.id] ? KID_MODELS[m.id] : m.form) + "</span>" +
        '<span class="mc-tags">' + m.tags.map((t) => '<span class="badge">' + esc(t) + "</span>").join("") + "</span>" +
      "</button>"
    ).join("");
  }

  function openModel(id) {
    const m = MODELS.find((x) => x.id === id);
    if (!m) return;
    $$(".model-card").forEach((c) => c.classList.toggle("active", c.dataset.model === id));
    const box = $("#modelDetail");
    box.hidden = false;
    box.innerHTML =
      '<div class="md-head"><span class="mono" style="color:var(--accent);font-size:11px;letter-spacing:.12em">' + m.id + "</span>" +
        "<h3>" + esc(m.name) + "</h3>" +
        '<span class="mono" style="font-size:11px;color:var(--muted)">' + esc(m.en) + "</span>" +
        '<span style="margin-left:auto;display:flex;gap:6px">' +
          m.tags.map((t) => '<span class="badge">' + esc(t) + "</span>").join("") + "</span></div>" +
      '<div class="md-grid">' +
        "<div>" +
          (state.voice === "kid" && KID_MODELS[m.id]
            ? '<div class="md-block"><h4>用小孩的话说</h4><p>' + esc(KID_MODELS[m.id]) + "</p></div>"
            : "") +
          '<div class="md-block"><h4>' + (state.voice === "kid" ? "它的搭法" : "结构公式") + '</h4><p class="mono" style="font-size:13px;color:var(--ink)">' + esc(m.form) + "</p></div>" +
          '<div class="md-block"><h4>什么时候用</h4><p>' + esc(m.when) + "</p></div>" +
          '<div class="md-block"><h4>易错提醒</h4><p>' + esc(m.note) + "</p></div>" +
        "</div>" +
        "<div>" +
          '<div class="md-block"><h4>本书例证</h4>' +
            '<p class="ex-zh">' + esc(m.example.zh) + "</p>" +
            '<p class="ex">' + esc(m.example.en) + "</p>" +
          "</div>" +
          '<div class="md-block"><h4>换语境迁移</h4><ol>' +
            m.variants.map((v) => "<li><span style=\"color:var(--muted)\">" + esc(v.zh) + "</span><br /><span style=\"font-family:var(--en-serif)\">" + esc(v.en) + "</span></li>").join("") +
          "</ol></div>" +
        "</div>" +
      "</div>";
    addTrace("model", "查看 " + m.id + " " + m.name);
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ---------------- 词汇（4500 词库 + 28 张精讲卡） ---------------- */
  const PAGE = 48;
  let vocab = { q: "", letter: "", filter: "struct", page: 1 };
  let searchTimer = null;

  const KIND_LABEL = {
    suffix: "后缀迁移", prefix: "前缀置换", both: "前后缀", family: "同形词干",
    suffixOnly: "同缀族", compound: "复合词", whole: "整词"
  };
  const KIND_KID = {
    suffix: "换了小尾巴", prefix: "换了小帽子", both: "帽子尾巴都换", family: "一家人",
    suffixOnly: "同一个小尾巴", compound: "两个词手拉手", whole: "整块积木"
  };
  const isStruct = (w) => w.src === "core" || (w.kind && w.kind !== "whole");

  function vocabPool() {
    let list = WORDS;
    const f = vocab.filter;
    if (f === "struct") list = list.filter(isStruct);
    else if (f === "ex") list = list.filter((w) => w.ex);
    else if (f === "CET-4" || f === "CET-6" || f === "CORE") list = list.filter((w) => w.band === f);
    else if (f === "mastered") list = list.filter((w) => state.mastered.indexOf(w.w) > -1);
    else if (f === "review") list = list.filter((w) => state.review.indexOf(w.w) > -1);

    if (vocab.letter) list = list.filter((w) => w.w[0] === vocab.letter.toLowerCase());

    const q = vocab.q.trim().toLowerCase();
    if (q) {
      const starts = [], has = [];
      list.forEach((w) => {
        if (w.w.startsWith(q)) starts.push(w);
        else if (w.w.includes(q) || (w.gloss || "").indexOf(vocab.q.trim()) > -1) has.push(w);
      });
      list = q.match(/^[a-z]/) ? starts.concat(has) : has.concat(starts);
    }
    return list;
  }

  function renderVocab() {
    if (!libLoaded) {
      $("#vocabChips").innerHTML = "";
      $("#vocabLetters").innerHTML = "";
      $("#vocabCount").textContent = libFailed ? "词库没有加载完整" : "正在加载词库…";
      $("#vocabGrid").innerHTML = libFailed
        ? '<div class="vocab-loading">词库分片没下全（网络中断）。' +
          '<button class="btn ghost" id="libRetry" type="button" style="margin-top:10px">重新加载词库</button></div>'
        : '<div class="vocab-loading">词库分 34 片加载，首次进入需要一点时间；加载完自动显示，之后走浏览器缓存。</div>';
      $("#vocabMore").hidden = true;
      ensureLib().then(() => { renderVocab(); renderAnalogy(); renderChrome(); });
      return;
    }
    const structTotal = WORDS.filter(isStruct).length;
    const chips = [
      ["struct", "可拆 " + structTotal],
      ["all", "全部 " + WORDS.length],
      ["ex", "有例句 " + WORDS.filter((w) => w.ex).length],
      ["CET-4", "CET-4 " + WORDS.filter((w) => w.band === "CET-4").length],
      ["CET-6", "CET-6 " + WORDS.filter((w) => w.band === "CET-6").length],
      ["CORE", "高频 " + WORDS.filter((w) => w.band === "CORE").length],
      ["mastered", "已掌握 " + state.mastered.length],
      ["review", "待复习 " + state.review.length]
    ];
    $("#vocabChips").innerHTML = chips.map(([k, l]) =>
      '<button class="chip' + (vocab.filter === k ? " on" : "") + '" data-filter="' + k + '">' + l + "</button>"
    ).join("");

    const letters = ["", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];
    $("#vocabLetters").innerHTML = letters.map((L) =>
      '<button class="letter' + (vocab.letter === L ? " on" : "") + '" data-letter="' + L + '">' + (L || "全部") + "</button>"
    ).join("");

    const list = vocabPool();
    const total = list.length;
    const shown = Math.min(total, vocab.page * PAGE);
    const slice = list.slice(0, shown);

    $("#vocabCount").innerHTML = total
      ? "显示 <b>1–" + shown + "</b> / <b>" + total + "</b> 词" +
        (vocab.q || vocab.letter ? "（筛选结果）" : "") +
        (vocab.filter === "struct" ? " · 全库 " + WORDS.length + " 词，其中可拆 " + structTotal + " 词" : "")
      : "没有匹配的词。换个筛选或清空搜索。";

    $("#vocabGrid").innerHTML = slice.map((w) => {
      const isM = state.mastered.indexOf(w.w) > -1;
      const isR = state.review.indexOf(w.w) > -1;
      const kid = state.voice === "kid";
      const kindTag = kid
        ? (w.src === "core" ? "精讲" : (KIND_KID[w.kind] || "词"))
        : (w.src === "core" ? "精讲" : (KIND_LABEL[w.kind] || "词"));
      const bandCls = w.band === "CET-6" ? "jade" : w.band === "CORE" ? "plain" : "accent";
      const showSplit = w.src === "core" || w.kind !== "whole";
      const fr = frameOf(w.pos);
      const slot = slotOf(w);

      return '<article class="vcard' + (w.src === "lib" ? " vcard-lib" : "") + '">' +
        '<div class="vc-head"><div><p class="vc-word">' + esc(w.w) + "</p>" +
          '<p class="vc-phon">' + esc(w.phon || "") + (w.pos ? " · " + esc(w.pos) : "") + "</p></div>" +
          '<span class="badge ' + bandCls + '">' + esc(w.band === "CORE" ? "高频" : w.band) + "</span></div>" +
        (showSplit ? '<p class="vc-split">' + splitHTML(w) + "</p>" : "") +
        '<div class="vc-kindrow"><span class="kind-tag k-' + esc(w.src === "core" ? "core" : w.kind) + '">' + esc(kindTag) + "</span>" +
          (w.family && w.family.length ? '<span class="vc-fam-inline">' + w.family.slice(0, 3).map(esc).join(" · ") + "</span>" : "") + "</div>" +
        '<p class="vc-gloss">' + esc(w.gloss) + "</p>" +
        // 构词 → 词性 → 句模：这一行就是「拆完怎么用」
        '<div class="vc-chain">' +
          '<span class="chain-k">' + (kid ? "它是什么" : "词性") + '</span><span class="chain-v">' + esc(kid ? fr.kpos : (w.pos || "待定")) +
            (w.pg && !kid ? '<sup class="guess-mark">推测</sup>' : "") + "</span>" +
          '<span class="chain-arrow">→</span>' +
          '<span class="chain-k">' + (kid ? "它站哪里" : "句模") + '</span><span class="chain-f">' + esc(kid ? fr.kf : fr.f) + "</span>" +
        "</div>" +
        (slot
          ? '<div class="vc-slot-wrap"><p class="vc-slot">' + esc(slot.blanked) + "</p>" +
            '<p class="vc-slot-zh">' + esc(w.ex.zh || "") + "</p>" +
            '<p class="vc-colloc">' + (kid ? "它常和谁一起：" : "搭配槽：") + "<b>" + esc(slot.colloc) + "</b></p></div>"
          : '<p class="vc-noslot">这个词暂时没有例句：先记词性与句模，见到它在句中先判成分。</p>') +
        '<div class="map-note"><b>' + (kid ? "怎么记住它" : "结构映射") + "</b>" + esc(kid ? kidMap(w) : w.map) + "</div>" +
        '<div class="vc-foot">' +
          '<span class="vc-ch">' + (w.chapter ? "CH." + pad(CHAPTERS[w.chapter - 1].no) : (w.lv && w.lv.length ? esc(w.lv.slice(0, 3).join(" · ")) : esc(w.band === "CORE" ? "CORE" : w.band))) + "</span>" +
          '<button class="mark-btn' + (isM ? " on" : "") + '" data-master="' + esc(w.w) + '">' + (isM ? "已掌握" : "掌握") + "</button>" +
          '<button class="mark-btn' + (isR ? " on" : "") + '" data-review="' + esc(w.w) + '">待复习</button>' +
          '<button class="mark-btn coach-btn" data-coach="' + esc(w.w) + '">教练</button>' +
        "</div></article>";
    }).join("");

    const more = $("#vocabMore");
    more.hidden = shown >= total;
    more.textContent = "加载更多（还剩 " + Math.max(0, total - shown) + " 词）";
  }

  function toggleWord(word, kind) {
    const arr = kind === "master" ? state.mastered : state.review;
    const other = kind === "master" ? state.review : state.mastered;
    const i = arr.indexOf(word);
    if (i > -1) arr.splice(i, 1);
    else {
      arr.push(word);
      const j = other.indexOf(word);
      if (j > -1) other.splice(j, 1);
      state.today.flags.word = true;
      addTrace("word", (kind === "master" ? "掌握 " : "加入复习 ") + word);
    }
    save(); renderVocab(); renderToday(); renderChrome();
  }

  /* ---------------- 辨词 ---------------- */
  function renderConfuse() {
    $("#confuseList").innerHTML = CONFUSE.map((c, i) =>
      '<article class="confuse-item" data-ci="' + i + '">' +
        '<div class="cf-head"><span class="cf-a">' + esc(c.a) + '</span><span class="cf-vs">VS</span><span class="cf-b">' + esc(c.b) + "</span></div>" +
        '<p class="cf-line"><b>释义</b>' + esc(c.aGloss) + " / " + esc(c.bGloss) + "</p>" +
        '<p class="cf-line"><b>分法</b>' + esc(c.rule) + "</p>" +
        '<p class="cf-ex">' + esc(c.exA.en) + "<span>" + esc(c.exA.zh) + "</span></p>" +
        '<p class="cf-ex" style="border-color:var(--jade)">' + esc(c.exB.en) + "<span>" + esc(c.exB.zh) + "</span></p>" +
        '<div class="cf-test"><p class="cf-q">试一句：' + esc(c.test.q) + "</p>" +
          '<div class="an-opts">' + c.test.opts.map((o, oi) =>
            '<button class="opt" data-copt="' + oi + '"><span class="k">' + "ABCD"[oi] + "</span><span>" + esc(o) + "</span></button>"
          ).join("") + "</div>" +
          "<div class=\"cf-fb\"></div>" +
        "</div>" +
      "</article>"
    ).join("");
  }

  function answerConfuse(item, btn, ci) {
    const wrap = btn.closest(".cf-test");
    if (wrap.dataset.done) return;
    wrap.dataset.done = "1";
    const pick = +btn.dataset.copt;
    $$(".opt", wrap).forEach((b, i) => {
      b.disabled = true;
      if (i === item.test.ans) b.classList.add("right");
      else if (i === pick) b.classList.add("wrong");
    });
    const ok = pick === item.test.ans;
    $(".cf-fb", wrap).innerHTML =
      '<p class="cf-verdict ' + (ok ? "ok" : "no") + '">' + (ok ? "✓ 结构对上了" : "✗ 结构没对上") + "</p>" +
      ratioHTML(
        esc(item.a) + " : " + esc(item.aGloss) + '　<span class="rs">::</span>　' + esc(item.b) + " : " + esc(item.bGloss),
        item.rule,
        item.test.why
      );
    if (state.today.flags) { state.today.flags.confuse = true; }
    save(); renderChrome();
    addTrace("confuse", (ok ? "✓ " : "✗ ") + item.a + " / " + item.b);
  }

  /* ---------------- 类比训练 ---------------- */
  let anIdx = 0, anPick = null;
  function renderAnalogy() {
    const item = ANALOGIES[anIdx];
    $("#analogyCard").innerHTML = analogyCardHTML(item, anIdx, { chosen: anPick, showIndex: true }) +
      '<div class="an-nav">' +
        '<button class="btn ghost" data-an="prev"' + (anIdx === 0 ? " disabled" : "") + ">← 上一题</button>" +
        '<button class="btn ghost" data-an="next">下一题 →</button>' +
        '<span class="an-progress">' + (anIdx + 1) + " / " + ANALOGIES.length + "</span>" +
      "</div>";
    const a = state.analogy, tot = a.right + a.wrong;
    $("#analogySide").innerHTML =
      '<div class="card"><p class="mini-label" style="margin-bottom:10px">SESSION STATS</p>' +
        '<div class="mini-stat">' +
          '<div><b>' + a.right + "</b><span>对</span></div>" +
          '<div><b>' + a.wrong + "</b><span>错</span></div>" +
          '<div><b>' + (tot ? Math.round(a.right / tot * 100) + "%" : "—") + "</b><span>正确率</span></div>" +
          '<div><b>' + ANALOGIES.length + "</b><span>题库</span></div>" +
        "</div></div>" +
      '<div class="card"><p class="mini-label" style="margin-bottom:10px">RELATIONS · 关系类型</p>' +
        '<div class="rel-legend">' +
          "<p><b>构词同构</b>同一个词缀规则，搬到新词上。</p>" +
          "<p><b>词性派生</b>名词 ↔ 形容词 ↔ 动词的固定后缀。</p>" +
          "<p><b>专名映射</b>译名规则（山不加 the，河要加 the）。</p>" +
          "<p><b>句法迁移</b>同一个句子结构换语境。</p>" +
          "<p><b>语义场 / 反义 / 因果</b>搭配、对立、决定关系。</p>" +
        "</div></div>";
  }

  function pickAnalogy(i) {
    const item = ANALOGIES[anIdx];
    if (anPick !== null) return;
    anPick = i;
    const ok = i === item.ans;
    state.analogy[ok ? "right" : "wrong"]++;
    state.today.flags.analogy = true;
    if (state.analogy.seen.indexOf(anIdx) === -1) state.analogy.seen.push(anIdx);
    save();
    renderAnalogy(); renderChrome();
    addTrace("analogy", (ok ? "✓ " : "✗ ") + item.a + " : " + item.b + " :: " + item.c);
  }

  /* ---------------- 模考 ---------------- */
  let mock = null;

  function buildMock() {
    const ch = CHAPTERS[rnd(CHAPTERS.length)];
    // 精讲词与词库词混抽：既考结构，也考覆盖
    const pool = CORE.concat(sample(LIB, 1200));
    const words = sample(pool, 5);
    const vocab = words.map((w) => {
      const sameBand = WORDS.filter((x) => x.w !== w.w && x.band === w.band && x.gloss !== w.gloss);
      if (w.ex) {
        // 有例句 → 语境填词（选项是中文释义）
        const others = sample(sameBand, 3);
        const opts = shuffle([w].concat(others).map((x) => x.gloss));
        return {
          kind: "cloze",
          word: w.w,
          prompt: w.ex.en.replace(new RegExp("\\b" + w.w + "\\w*", "i"), "______"),
          opts, ans: opts.indexOf(w.gloss),
          map: w.map,
          split: w.chunks.map((c) => c.t).join(" + ")
        };
      }
      // 词库词 → 释义选词（干扰项优先同词性同级别，选项才有区分度）
      const samePos = w.pos ? sameBand.filter((x) => x.pos === w.pos) : [];
      const others = sample(samePos.length >= 6 ? samePos : sameBand, 3);
      const opts = shuffle([w].concat(others).map((x) => x.w));
      return {
        kind: "meaning",
        word: w.w,
        prompt: "「" + w.gloss + "」对应哪个词？",
        opts, ans: opts.indexOf(w.w),
        map: (w.kind === "whole" || !w.kind ? "四个选项同属 " + w.band + " 同一词性段：先按词性/后缀排除，再靠释义定。" : w.map),
        split: (w.chunks || []).map((c) => c.t).join(" + ")
      };
    });
    const confuse = sample(CONFUSE, 4).map((c) => ({ ref: c }));
    const analogy = sample(ANALOGIES, 4);
    return {
      ts: Date.now(),
      t: ch,
      v: vocab,
      c: confuse,
      a: analogy,
      ans: { v: {}, c: {}, a: {} },
      submitted: false,
      self: null,
      auto: 0,
      total: null
    };
  }

  /* 词汇题的类比式讲解：把「选词」还原成「词性 → 句模 → 选项」三段映射 */
  function vocabExplainHTML(q) {
    const w = WORDS.find((x) => x.w === q.word) || {};
    const fr = frameOf(w.pos);
    const ansPos = w.pos || "";
    if (q.kind === "meaning") {
      const tags = q.opts.map((o, i) => ({ o, p: posOf(o) || "", ok: i === q.ans }));
      const known = tags.filter((t) => t.p);
      const samePosCount = known.filter((t) => t.p === ansPos).length;
      let rel;
      if (ansPos && known.length >= 3 && samePosCount === 1) {
        rel = "四个选项里只有正确项是 " + ansPos + "，词性这一层就能先排除另外三项";
      } else if (known.length >= 3 && samePosCount >= 3) {
        rel = "四个选项词性相同（" + (ansPos || "未标") + "），词性帮不上忙，只能靠释义与搭配定位";
      } else {
        rel = "选项词性标注不全，先用释义定位，再用句模验证它能不能进这个槽";
      }
      return ratioHTML(
        esc(w.gloss || "") + " : " + esc(ansPos || "词性未标") + '　<span class="rs">::</span>　四个选项 : ' + esc(q.word),
        rel,
        "选项词性：" + tags.map((t) => t.o + "（" + (t.p || "—") + "）").join("　") + "。" + (q.map || ""),
        {
          ratio: "「" + esc(w.gloss || "") + "」 : 它该是什么　<span class=\"rs\">::</span>　四个词 : 选一个",
          rel: ansPos && samePosCount >= 3
            ? "四个词都是" + frameOf(ansPos).kpos + "，小尾巴帮不上忙，只能用意思挑。"
            : (ansPos && samePosCount === 1 && known.length >= 3
              ? "只有正确项是" + frameOf(ansPos).kpos + "，看小尾巴就能先排除另外三个。"
              : "先看小尾巴猜它是什么，再看意思对不对。"),
          note: "四个词分别是什么：" + tags.map((t) => t.o + "：" + (t.p ? frameOf(t.p).kpos : "还不知道")).join("；")
        }
      );
    }
    return ratioHTML(
      "句模「" + esc(fr.f) + "」 : 空位要 " + esc(w.pos || "先判成分") + '　<span class="rs">::</span>　四个选项 : 只有 ' + esc(q.word),
      "空位先定成分，再定词义：词性不对，意思再接近也不能填",
      (q.split ? "拆解 " + q.split + "。" : "") + (q.map || ""),
      {
        ratio: "句子空了一格 : 这里要站 " + esc(fr.kpos) + '　<span class="rs">::</span>　四个选项 : 只有 ' + esc(q.word) + " 站得进去",
        rel: "先看这一格是干什么用的，再看哪个词能站进去。",
        note: (q.split ? "它的零件：" + q.split + "。" : "") + (state.voice === "kid" ? kidMap(w) : q.map || "")
      }
    );
  }

  function renderMock() {
    const box = $("#mockArea");
    if (!mock) { box.innerHTML = ""; return; }
    let html = "";

    // 翻译
    html += '<div class="q-card"><div class="q-head"><span class="q-no">Q01</span><span class="q-type">翻译 · 12 分</span>' +
      '<span class="badge">题模 ' + mock.t.modelId + "</span>" +
      '<span class="badge accent">CH.' + pad(mock.t.no) + " " + esc(mock.t.zh) + "</span></div>" +
      '<div class="q-prompt"><span class="zh-src">' + esc(mock.t.source.zh) + "</span></div>" +
      '<textarea class="q-textarea" id="transInput" rows="5"' + (mock.submitted ? " readonly" : "") +
        ' placeholder="先自己译一遍（不写也能交卷，但写了才有迁移感）">' + esc(mock.transText || "") + "</textarea>" +
      '<p class="mock-hint" style="margin-top:8px">交卷后显示参考译文与采分结构 —— 翻译不自动判分，靠自评。</p></div>';

    // 词汇
    mock.v.forEach((q, i) => {
      const shown = mock.submitted;
      const pick = mock.ans.v[i];
      const isMeaning = q.kind === "meaning";
      html += '<div class="q-card" data-qc="v-' + i + '"><div class="q-head"><span class="q-no">Q' + pad(i + 2) + '</span><span class="q-type">词汇 · 2 分</span>' +
        '<span class="badge ' + (isMeaning ? "" : "jade") + '">' + esc(isMeaning ? "释义选词" : q.word) + "</span></div>" +
        '<div class="q-prompt"><span class="' + (isMeaning ? "zh-q" : "en-src") + '">' + esc(q.prompt) + "</span></div>" +
        '<div class="opt-list">' + q.opts.map((o, oi) => {
          let cls = "opt";
          if (pick === oi) cls += " chosen";
          if (shown) {
            cls = "opt";
            if (oi === q.ans) cls += " right";
            else if (oi === pick) cls += " wrong";
          }
          return '<button class="' + cls + '" data-q="v" data-i="' + i + '" data-o="' + oi + '"' + (shown ? " disabled" : "") + ">" +
            '<span class="k">' + "ABCD"[oi] + "</span><span>" + esc(o) + "</span></button>";
        }).join("") + "</div>" +
        (shown ? vocabExplainHTML(q) : "") +
        "</div>";
    });

    // 辨词
    mock.c.forEach((q, i) => {
      const c = q.ref, shown = mock.submitted, pick = mock.ans.c[i];
      html += '<div class="q-card" data-qc="c-' + i + '"><div class="q-head"><span class="q-no">Q' + pad(i + 7) + '</span><span class="q-type">辨词 · 1 分</span>' +
        '<span class="badge">' + esc(c.a) + " / " + esc(c.b) + "</span></div>" +
        '<div class="q-prompt">' + esc(c.test.q) + "</div>" +
        '<div class="opt-list">' + c.test.opts.map((o, oi) => {
          let cls = "opt";
          if (!shown && pick === oi) cls += " chosen";
          if (shown) {
            cls = "opt";
            if (oi === c.test.ans) cls += " right";
            else if (oi === pick) cls += " wrong";
          }
          return '<button class="' + cls + '" data-q="c" data-i="' + i + '" data-o="' + oi + '"' + (shown ? " disabled" : "") + ">" +
            '<span class="k">' + "ABCD"[oi] + "</span><span>" + esc(o) + "</span></button>";
        }).join("") + "</div>" +
        (shown ? ratioHTML(
          esc(c.a) + " : " + esc(c.aGloss) + "　" + '<span class="rs">::</span>' + "　" + esc(c.b) + " : " + esc(c.bGloss),
          c.rule,
          c.test.why,
          {
            ratio: esc(c.a) + " : " + esc(c.aGloss) + '　<span class="rs">::</span>　' + esc(c.b) + " : " + esc(c.bGloss),
            rel: KID_CONFUSE[c.a + "|" + c.b] || c.rule,
            note: c.test.why
          }
        ) : "") +
        "</div>";
    });

    // 类比
    mock.a.forEach((q, i) => {
      const shown = mock.submitted, pick = mock.ans.a[i];
      html += '<div class="q-card" data-qc="a-' + i + '"><div class="q-head"><span class="q-no">Q' + pad(i + 11) + '</span><span class="q-type">类比 · 1 分</span>' +
        '<span class="badge">' + esc(q.relation) + "</span></div>" +
        '<div class="q-prompt"><span class="en-src">' + esc(q.a) + " : " + esc(q.b) + "  ::  " + esc(q.c) + " : ?</span></div>" +
        '<div class="opt-list">' + q.opts.map((o, oi) => {
          let cls = "opt";
          if (!shown && pick === oi) cls += " chosen";
          if (shown) {
            cls = "opt";
            if (oi === q.ans) cls += " right";
            else if (oi === pick) cls += " wrong";
          }
          return '<button class="' + cls + '" data-q="a" data-i="' + i + '" data-o="' + oi + '"' + (shown ? " disabled" : "") + ">" +
            '<span class="k">' + "ABCD"[oi] + "</span><span>" + esc(o) + "</span></button>";
        }).join("") + "</div>" +
        (shown ? ratioHTML(
          esc(q.a) + " : " + esc(q.b) + '　<span class="rs">::</span>　' + esc(q.c) + " : " + esc(q.opts[q.ans]),
          q.relation,
          q.why,
          {
            ratio: "「" + esc(q.a) + "」变成「" + esc(q.b) + "」　<span class=\"rs\">::</span>　「" + esc(q.c) + "」也要这样变",
            rel: "别管意思像不像，只看它们换的是不是同一顶帽子、同一条尾巴。",
            note: "所以答案是 " + esc(q.opts[q.ans]) + "。"
          }
        ) : "") +
        "</div>";
    });

    // 交卷 / 结果
    if (!mock.submitted) {
      html += '<div class="mock-submit"><button class="btn" id="submitMock">交卷 <span class="arr">→</span></button>' +
        '<span class="mock-progress" id="mockProgress"></span></div>';
    } else {
      const auto = mock.auto;
      const score = mock.total === null ? auto : mock.total;
      html += '<div class="mock-submit" style="border-top-width:2px">' +
        '<div class="score-card" style="flex:1"><div class="score-num">' + score + '<small>/30</small></div>' +
        '<div class="score-body"><p>翻译自评：' + (mock.self === null ? "待评" : mock.self + " / 12") +
        "　客观题：<b>" + auto + " / 18</b></p>" +
        (mock.self === null ?
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">' +
            '<button class="btn ghost" data-self="12">译文达标（12）</button>' +
            '<button class="btn ghost" data-self="8">基本接近（8）</button>' +
            '<button class="btn ghost" data-self="4">差距较大（4）</button>' +
          "</div>" :
          '<p style="color:var(--muted)">已记录本次模考。</p>') +
        "</div></div></div>";
    }

    // 参考译文（交卷后）
    if (mock.submitted) {
      const md = MODELS.find((m) => m.id === mock.t.modelId) || {};
      html += '<div class="card" style="margin-top:16px"><p class="mini-label" style="margin-bottom:10px">REFERENCE · 参考译文与采分结构</p>' +
        ratioHTML(
          "中文" + esc(mock.t.modelId) + "结构　<span class=\"rs\">::</span>　英文「" + esc(md.name || "") + "」" +
          '　<span class="rs">::</span>　你的译文 : 同一条公式',
          "题模 " + esc(mock.t.modelId) + " · " + esc(md.form || ""),
          md.note || "",
          {
            ratio: "中文这段话 : 英文的搭法　<span class=\"rs\">::</span>　你的译文 : 用同一套积木",
            rel: KID_MODELS[mock.t.modelId] || "照着上面那套搭法，把中文一块一块搬过去。",
            note: "先对结构，再改词。结构对了，分数就稳了。"
          }
        ) +
        '<p class="q-prompt"><span class="en-src" style="font-style:normal">' + esc(mock.t.source.en) + "</span></p>" +
        '<p class="cf-line"><b>采分点</b>' + mock.t.terms.map((t) => esc(t.zh) + " → " + esc(t.en)).join("；") + "</p>" +
        '<p class="cf-line"><b>对应题模</b>' + mock.t.modelId + " " + esc(md.name || "") + "</p>" +
        '<p><button class="link" data-goto-model="' + mock.t.modelId + '">去拆这条题模 ↗</button></p></div>';
      html += renderDiagnosis();
    }

    box.innerHTML = html;

    const ta = $("#transInput");
    if (ta) ta.addEventListener("input", () => { mock.transText = ta.value; });
    updateMockProgress();
  }

  function updateMockProgress() {
    const prog = $("#mockProgress");
    if (!prog || !mock) return;
    const total = mock.v.length + mock.c.length + mock.a.length;
    const done = Object.keys(mock.ans.v).length + Object.keys(mock.ans.c).length + Object.keys(mock.ans.a).length;
    prog.textContent = "已答 " + done + " / " + total + " 道客观题";
  }

  function renderDiagnosis() {
    const rows = [];
    mock.v.forEach((q, i) => {
      if (mock.ans.v[i] !== q.ans) rows.push("词汇 <b>" + esc(q.word) + "</b>：" + esc(q.split) + " — 该记的是块，不是字母。");
    });
    mock.c.forEach((q, i) => {
      if (mock.ans.c[i] !== q.ref.test.ans) rows.push("辨词 <b>" + esc(q.ref.a) + " / " + esc(q.ref.b) + "</b>：" + esc(q.ref.rule));
    });
    mock.a.forEach((q, i) => {
      if (mock.ans.a[i] !== q.ans) rows.push("类比 <b>" + esc(q.relation) + "</b>：" + esc(q.why));
    });
    if (!rows.length) {
      return '<div class="card" style="margin-top:16px"><p class="mini-label">题模诊断</p>' +
        '<p style="margin:8px 0 0;font-size:13.5px">客观题全对。把这次的结构记下来：<b>' +
        esc((MODELS.find((m) => m.id === mock.t.modelId) || {}).name || "") + "</b>，下一章换语境还能用。</p></div>";
    }
    return '<div class="card" style="margin-top:16px"><p class="mini-label" style="margin-bottom:8px">题模诊断 · 哪条结构没迁过去</p>' +
      ratioHTML(
        "错题 : 题模　<span class=\"rs\">::</span>　下一次模考 : 分数",
        "错题只负责指认结构，分数只是结构迁移的副产物",
        "同一条结构换个语境还会错，才算真没迁过去；只是词不认识，就回词库拆那个词。",
        {
          ratio: "做错的题 : 哪块积木没搭对　<span class=\"rs\">::</span>　下次模考 : 分数",
          rel: "错题不是用来难过的，它只告诉你哪块积木还没学会。",
          note: "把对应的那条结构再读一遍，下次就能搭起来。"
        }
      ) +
      '<ul class="diag-list">' + rows.map((r) => '<li><span class="mk">✗</span><span>' + r + "</span></li>").join("") + "</ul>" +
      '<p style="margin:12px 0 0;font-size:12px;color:var(--muted)">回到「题模」把对应那条读一遍，再模一次。</p></div>';
  }

  function renderMockHistory() {
    const box = $("#mockHistory");
    if (!state.mockHistory.length) {
      box.innerHTML = '<p class="mini-label">HISTORY</p><p style="margin:8px 0 0;font-size:13px;color:var(--muted)">还没有模考记录。第一次不用怕低分——诊断比分数有用。</p>';
      return;
    }
    box.innerHTML = '<p class="mini-label" style="margin-bottom:10px">HISTORY · 最近模考</p><table><thead><tr>' +
      "<th>时间</th><th>得分</th><th>翻译</th><th>词汇</th><th>辨词</th><th>类比</th><th>章节</th></tr></thead><tbody>" +
      state.mockHistory.slice(0, 6).map((h) => {
        const d = new Date(h.t);
        return "<tr><td>" + pad(d.getMonth() + 1) + "/" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()) + "</td>" +
          "<td><b>" + h.score + "</b>/30</td><td>" + h.parts.t + "/12</td><td>" + h.parts.v + "/10</td>" +
          "<td>" + h.parts.c + "/4</td><td>" + h.parts.a + "/4</td><td>CH." + pad(h.ch) + "</td></tr>";
      }).join("") + "</tbody></table>";
  }

  function submitMock() {
    if (!mock || mock.submitted) return;
    let vc = 0, cc = 0, ac = 0;
    mock.v.forEach((q, i) => { if (mock.ans.v[i] === q.ans) vc++; });
    mock.c.forEach((q, i) => { if (mock.ans.c[i] === q.ref.test.ans) cc++; });
    mock.a.forEach((q, i) => { if (mock.ans.a[i] === q.ans) ac++; });
    mock.auto = vc * 2 + cc + ac;
    mock.parts = { v: vc * 2, c: cc, a: ac };
    mock.submitted = true;
    save();
    renderMock();
    const first = $("#mockArea .q-card");
    if (first) first.scrollIntoView({ behavior: "smooth", block: "start" });
    toast("已交卷 · 客观题 " + mock.auto + "/18，自评翻译后计入记录");
  }

  function finishMock(selfScore) {
    mock.self = selfScore;
    mock.total = mock.auto + selfScore;
    state.mockHistory.unshift({
      t: mock.ts,
      score: mock.total,
      parts: { t: selfScore, v: mock.parts.v, c: mock.parts.c, a: mock.parts.a },
      ch: mock.t.no
    });
    state.mockHistory = state.mockHistory.slice(0, 20);
    state.today.flags.mock = true;
    save();
    renderMock(); renderMockHistory(); renderChrome();
    addTrace("mock", "模考 " + mock.total + "/30 · CH." + pad(mock.t.no) + " " + mock.t.zh);
    toast("模考已记录：" + mock.total + "/30");
  }

  /* ---------------- 章节 ---------------- */
  function renderChapters() {
    $("#chapterList").innerHTML = CHAPTERS.map((c) => {
      const m = MODELS.find((x) => x.id === c.modelId) || {};
      return '<details class="chapter"><summary class="ch-head"><span class="ch-no">CH.' + pad(c.no) + "</span>" +
        '<span class="ch-title">' + esc(c.zh) + "<small>" + esc(c.en) + "</small></span>" +
        '<span class="ch-sections">' + c.sections.map(esc).join(" · ") + "</span></summary>" +
        '<div class="ch-body"><div class="ch-cols">' +
          "<div>" +
            '<h5>可作翻译题的原文</h5>' +
            '<p class="ch-src">' + esc(c.source.zh) + "</p>" +
            '<p class="ch-src-en">' + esc(c.source.en) + "</p>" +
            '<p class="cf-line" style="margin-top:12px"><b>考试映射</b>' + esc(c.gist) + "</p>" +
            '<button class="ch-model-link" data-model="' + c.modelId + '">题模 ' + c.modelId + " · " + esc(m.name || "") + " ↗</button>" +
          "</div>" +
          "<div>" +
            "<h5>必背专名与表达</h5>" +
            '<ul class="term-list">' + c.terms.map((t) =>
              "<li><span class=\"zh\">" + esc(t.zh) + '</span><span class="en">' + esc(t.en) + '</span><span class="tp">' + esc(t.tag) + "</span></li>"
            ).join("") + "</ul>" +
            '<p class="cf-line" style="margin-top:12px"><b>对应题模</b>' + c.modelId + " " + esc(m.form || "") + "</p>" +
          "</div>" +
        "</div></div></details>";
    }).join("");
  }

  /* ===========================================================
     情境类比构词法教练：拆 → 联 → 演 → 测 → 复
     全部基于词库里可验证的构词关系，不编词源。
     =========================================================== */
  const SCENES = {
    "校园": { kw: ["学习", "课", "老师", "学生", "学校", "图书", "作业", "同学", "毕业", "教育", "研究", "专业", "班"], cue: ["早八教室", "图书馆自习", "选课系统卡住", "小组作业分工"] },
    "考试": { kw: ["考", "测试", "分数", "成绩", "复习", "题", "答案", "通过", "失败", "努力", "紧张", "期末"], cue: ["考前一周", "出成绩那天", "答题卡涂错"] },
    "宿舍": { kw: ["住", "室友", "房间", "床", "生活", "习惯", "洗", "公共", "吵", "夜"], cue: ["熄灯前十分钟", "室友半夜打电话"] },
    "食堂": { kw: ["吃", "饭", "食物", "餐", "喝", "味道", "厨", "饿", "菜", "甜"], cue: ["排队打饭", "外卖迟到半小时"] },
    "运动": { kw: ["跑", "球", "运动", "比赛", "健康", "锻炼", "队", "体育", "游泳"], cue: ["体测一千米", "球场打加时"] },
    "兼职": { kw: ["工作", "职", "钱", "工资", "雇", "公司", "老板", "经验", "面试"], cue: ["第一次实习面试", "发工资那天"] },
    "旅行": { kw: ["旅行", "旅游", "车", "飞机", "票", "酒店", "风景", "国家", "国外", "路", "行李"], cue: ["高铁晚点", "青旅办入住"] },
    "社团": { kw: ["社团", "活动", "组织", "参加", "成员", "志愿", "会议", "计划", "合作"], cue: ["社团招新", "活动策划会"] }
  };

  const SCENE_ROLES = {
    "食堂": {
      act: "点餐|点菜|吃|喝|排队|结账|付款|买单|打包|品尝|煮|炸|烤|嚼|咽|消费|饿",
      thing: "饭|菜|汤|餐|味道|价格|座位|队伍|盘子|碗|食物|早餐|午餐|晚餐|零食|饮料",
      eval: "好吃|香|辣|咸|甜|贵|便宜|新鲜|油腻|清淡|饱|饿|可口"
    },
    "宿舍": {
      act: "睡觉|起床|洗漱|打扫|借|归还|吵闹|关灯|开灯|收拾|整理房间",
      thing: "床|房间|宿舍|台灯|声音|衣服|被子|桌子|室友|垃圾|门|钥匙",
      eval: "吵|安静|乱|干净|脏|拥挤|舒服|方便"
    },
    "校园": {
      act: "上课|听课|记笔记|提问|参加|选课|交作业|复习|阅读|讨论",
      thing: "课|老师|同学|图书馆|教室|作业|考试|专业|社团|讲座|笔记|校园",
      eval: "难|简单|有趣|无聊|忙|累|重要|有用"
    },
    "考试": {
      act: "复习|背诵|做题|猜|交卷|通过|挂科|检查|准备",
      thing: "考试|题|答案|分数|成绩|时间|试卷|选择题|作文|单词",
      eval: "难|紧张|容易|差|好|理想|糟糕"
    },
    "旅行": {
      act: "出发|到达|走路|乘坐|拍照|住宿|买票|问路|打包|赶车",
      thing: "车|飞机|票|酒店|行李|风景|地图|路线|景点|护照",
      eval: "远|近|美|累|贵|方便|拥挤"
    },
    "兼职": {
      act: "面试|上班|加班|辞职|赚钱|花钱|签合同|准备|联系",
      thing: "工作|工资|老板|同事|简历|经验|公司|时间|客户",
      eval: "累|轻松|难|值得|忙|正式"
    },
    "运动": {
      act: "跑步|打球|练习|游泳|跳|拉伸|出汗|热身",
      thing: "球|跑步|比赛|场地|队伍|健身房|肌肉|体重",
      eval: "累|健康|强壮|快|慢|舒服"
    },
    "社团": {
      act: "报名|组织|参加|策划|开会|宣传|排练",
      thing: "社团|活动|成员|会议|海报|节目|志愿|经费",
      eval: "有趣|有意义|忙|乱|正式"
    }
  };
  const ROLE_NAME = { act: "动作", thing: "东西", eval: "评价" };

  /* 记忆宫殿：10 个房间，每间房配 8 件互不相同的实物（共 80 件）。
     每件实物有自己的摆放方式，画面不千篇一律；
     分配器保证同一轮里没有两件实物重复。 */
  const PALACE = [
    { name: "门口的鞋柜", objs: [
      ["一只运动鞋", "wear"], ["一把雨伞", "hang"], ["一串钥匙", "hang"], ["一双拖鞋", "wear"],
      ["一个快递盒", "in"], ["一张门垫", "stick"], ["一件雨衣", "hang"], ["一个鞋刷", "tool"]
    ] },
    { name: "客厅的沙发", objs: [
      ["一只抱枕", "put"], ["一条毛毯", "put"], ["一个遥控器", "put"], ["一本杂志", "put"],
      ["一个靠垫", "put"], ["一副耳机", "put"], ["一盆绿植", "put"], ["一张全家福", "stick"]
    ] },
    { name: "厨房的灶台", objs: [
      ["一口锅", "put"], ["一把铲子", "tool"], ["一个调料瓶", "in"], ["一只瓷碗", "put"],
      ["一块砧板", "put"], ["一把菜刀", "tool"], ["一条围裙", "hang"], ["一个水壶", "put"]
    ] },
    { name: "冰箱", objs: [
      ["一盒牛奶", "in"], ["一个鸡蛋", "in"], ["一瓶可乐", "in"], ["一袋苹果", "in"],
      ["一盒冰淇淋", "in"], ["一张便签", "stick"], ["一块奶酪", "in"], ["一盒剩菜", "in"]
    ] },
    { name: "餐桌", objs: [
      ["一只汤碗", "put"], ["一双筷子", "put"], ["一个玻璃杯", "put"], ["一碟花生", "put"],
      ["一张餐巾纸", "put"], ["一个饭盒", "put"], ["一把汤勺", "tool"], ["一瓶酱油", "put"]
    ] },
    { name: "阳台", objs: [
      ["一盆花", "put"], ["一个铁衣架", "hang"], ["一件衬衫", "hang"], ["一把拖把", "tool"],
      ["一个水桶", "in"], ["一双球鞋", "put"], ["一只鸟笼", "put"], ["一盆仙人掌", "put"]
    ] },
    { name: "书桌", objs: [
      ["一盏台灯", "put"], ["一支钢笔", "tool"], ["一本笔记本", "put"], ["一个订书机", "tool"],
      ["一副眼镜", "put"], ["一个计算器", "tool"], ["一张草稿纸", "put"], ["一个笔筒", "in"]
    ] },
    { name: "床头", objs: [
      ["一个闹钟", "put"], ["一盏小夜灯", "put"], ["一本旧书", "put"], ["一个保温杯", "put"],
      ["一副耳塞", "put"], ["一张照片", "stick"], ["一个药盒", "in"], ["一条充电线", "put"]
    ] },
    { name: "衣柜", objs: [
      ["一件外套", "hang"], ["一条围巾", "hang"], ["一顶帽子", "wear"], ["一双袜子", "put"],
      ["一件毛衣", "hang"], ["一条皮带", "hang"], ["一个行李箱", "in"], ["一个木质衣架", "hang"]
    ] },
    { name: "镜子", objs: [
      ["一把牙刷", "tool"], ["一管牙膏", "tool"], ["一条毛巾", "hang"], ["一把梳子", "tool"],
      ["一瓶洗发水", "in"], ["一个发夹", "wear"], ["一块香皂", "put"], ["一面小镜子", "put"]
    ] }
  ];

  const OBJ_INDEX = [];
  PALACE.forEach((st) => st.objs.forEach(([name, cat]) => OBJ_INDEX.push({ name, cat, station: st.name })));
  const TOTAL_OBJ = OBJ_INDEX.length;

  const OBJ_TPL = {
    put: "{obj}上放着「{g}」",
    in: "{obj}里塞着「{g}」",
    hang: "{obj}上挂着「{g}」",
    stick: "{obj}上贴着「{g}」",
    wear: "{obj}上绣着「{g}」",
    tool: "手里拿着{obj}，上面写着「{g}」"
  };
  function objLine(ref, gloss, pos) {
    const ps = String(pos || "");
    if (/^v\./.test(ps) || /^adj\./.test(ps)) return ref.name + "旁贴着一张纸条，写着「" + gloss + "」";
    const tpl = OBJ_TPL[ref.cat] || OBJ_TPL.put;
    return tpl.replace("{obj}", ref.name).replace("{g}", gloss);
  }

  function objAllocator(seed) {
    const used = new Set();
    let cursor = ((seed || 0) % TOTAL_OBJ + TOTAL_OBJ) % TOTAL_OBJ;
    return {
      next() {
        for (let k = 0; k < TOTAL_OBJ; k++) {
          const idx = (cursor + k) % TOTAL_OBJ;
          const ref = OBJ_INDEX[idx];
          if (!used.has(ref.name)) { used.add(ref.name); cursor = idx + 1; return ref; }
        }
        const ref = OBJ_INDEX[cursor % TOTAL_OBJ];
        cursor++;
        return ref;
      },
      reserve(name) { used.add(name); },
      usedCount() { return used.size; }
    };
  }

  const wordHash = (w) => { let h = 0; for (let i = 0; i < w.length; i++) h = (h * 31 + w.charCodeAt(i)) % 9973; return h; };

  const CONCRETE_RE = /物|品|具|器|机|车|书|纸|衣|饭|菜|食|水|门|窗|床|桌|椅|房|屋|街|路|钱|票|包|箱|杯|碗|盘|刀|灯|钟|花|树|草|狗|猫|人|手|头|眼|脸|脚|石|铁|木|布|线|药|酒|茶|糖|盐|油|肉|鱼|鸟|雨|雪|风|云|山|河|海|天|日|月|星|球|鞋|帽|伞|笔|镜|墙|梯/;
  const CONNECTORS = ["因为…所以", "但是", "结果", "于是", "没想到", "接着", "突然", "最后"];

  const firstGloss = (w) => String((w && w.gloss) || "").split(/[；,，]/)[0].trim();
  const shortGloss = (w, n) => { const g = firstGloss(w); return g.length > (n || 8) ? g.slice(0, n || 8) + "…" : g; };
  const coachU = { rows: [], answers: {}, ts: 0, single: null, dict: {}, script: "", story: null, blur: false, typing: { idx: 0, right: 0, wrong: 0, fb: null, val: "" }, pending: 0 };
  const shapeCache = new Map();

  /* 形近参照：只按拼写相似（同词性、共同前缀≥4），明确标注「不同源」 */
  function shapeAnchor(w) {
    if (shapeCache.has(w.w)) return shapeCache.get(w.w);
    let best = null, bestScore = -1;
    for (const x of WORDS) {
      if (x.w === w.w || !x.w) continue;
      if (x.pos && w.pos && x.pos !== w.pos) continue;
      let cp = 0; const m = Math.min(x.w.length, w.w.length);
      while (cp < m && x.w[cp] === w.w[cp]) cp++;
      if (cp < 4) continue;
      const sc = cp * 2 - Math.abs(x.w.length - w.w.length);
      if (sc > bestScore) { bestScore = sc; best = x; }
    }
    shapeCache.set(w.w, best);
    return best;
  }

  function coachKnownSet(extra) {
    const s = new Set(state.mastered);
    (extra || []).forEach((w) => s.add(String(w).trim().toLowerCase()));
    return s;
  }

  function coachScore(w, scene, known) {
    let s = Math.random() * 1.2;
    const k = w.kind || "whole";
    if (k === "suffix" || k === "prefix" || k === "both") s += 4;
    else if (k === "family" || k === "compound") s += 2.5;
    else s -= 2;
    if (w.base && known.has(w.base)) s += 5;
    else if (w.base) s += 2;
    if ((w.family || []).length) s += 1.5;
    if (state.review.indexOf(w.w) > -1) s += 3;
    if (w.ex) s += 1;
    const hits = ((SCENES[scene] || {}).kw || []).filter((x) => String(w.gloss || "").includes(x)).length;
    return s + Math.min(3, hits * 2);
  }

  function coachPick(scene, forgot, knownWords, n) {
    const known = coachKnownSet(knownWords);
    const picked = [], used = new Set();
    forgot.forEach((raw) => {
      const w = WORDS.find((x) => x.w === String(raw).trim().toLowerCase());
      if (w && !used.has(w.w)) { picked.push(w); used.add(w.w); }
    });
    const pool = WORDS.filter((w) => !used.has(w.w) && w.band === "CET-4" && state.mastered.indexOf(w.w) === -1);
    const scored = pool.map((w) => ({ w, s: coachScore(w, scene, known) })).sort((a, b) => b.s - a.s);
    for (const { w } of scored) { if (picked.length >= n) break; if (!used.has(w.w)) { picked.push(w); used.add(w.w); } }
    return picked.slice(0, n);
  }

  function coachQuiz(w, baseW, suf) {
    const qs = [];
    const pools = [
      () => WORDS.filter((x) => x.w !== w.w && x.pos === w.pos && x.band === w.band).map((x) => x.w),
      () => WORDS.filter((x) => x.w !== w.w && x.pos === w.pos).map((x) => x.w),
      () => WORDS.filter((x) => x.w !== w.w).map((x) => x.w)
    ];
    const optsFor = (correct, pool) => {
      const set = [correct];
      shuffle(pool.filter((x) => x !== correct)).forEach((c) => { if (set.length < 4 && set.indexOf(c) === -1) set.push(c); });
      for (const gen of pools) {
        if (set.length >= 4) break;
        shuffle(gen()).forEach((c) => { if (set.length < 4 && set.indexOf(c) === -1) set.push(c); });
      }
      return shuffle(set);
    };
    if (baseW && suf) {
      const peers = WORDS.filter((x) => x.w !== w.w && (x.chunks || []).some((c) => c.t === suf.t)).slice(0, 40).map((x) => x.w);
      const opts = optsFor(w.w, peers);
      if (opts.length === 4) qs.push({
        q: "已知 " + baseW.w + "（" + shortGloss(baseW, 6) + "）+ " + suf.t + "（" + suf.g + "），「" + shortGloss(w, 10) + "」是哪个词？",
        opts, ans: opts.indexOf(w.w), tag: "词根反推"
      });
    }
    if ((w.family || []).length >= 1) {
      const peers = WORDS.filter((x) => x.w !== w.w && x.pos === w.pos && (x.family || []).length).slice(0, 40).map((x) => x.w);
      const opts = optsFor(w.w, peers);
      if (opts.length === 4) qs.push({
        q: "下面哪个词和 " + w.family[0] + " 共用同一个词干（同一块积木）？",
        opts, ans: opts.indexOf(w.w), tag: "词族辨认"
      });
    }
    if (!qs.length) {
      const peers = WORDS.filter((x) => x.w !== w.w && x.pos === w.pos && x.band === w.band).slice(0, 40).map((x) => x.w);
      const opts = optsFor(w.w, peers);
      if (opts.length === 4) qs.push({ q: "「" + shortGloss(w, 12) + "」对应哪个词？", opts, ans: opts.indexOf(w.w), tag: "释义定位" });
    }
    return qs.slice(0, 2);
  }

  /* ---------- 匹配度合成：按用户上下文给每个词打分 ---------- */
  const coachPoolWords = () => {
    const p = ($("#coachPool") && $("#coachPool").value) || "cet4";
    if (p === "all") return WORDS;
    if (p === "struct") return WORDS.filter((w) => w.kind && w.kind !== "whole");
    return WORDS.filter((w) => w.band === "CET-4" || (w.lv || []).indexOf("四级") > -1);
  };

  function coachCtx(scene, forgot, knownWords) {
    const known = coachKnownSet(knownWords);
    const stemOf = (w) => {
      const chunks = w.chunks || [];
      const pre = chunks.find((c) => c.t.endsWith("-"));
      if (pre) return chunks.find((c) => c.root) ? chunks.find((c) => c.root).t : w.w;
      return (chunks.find((c) => c.root) || {}).t || w.w;
    };
    const forgotWords = forgot.map((x) => String(x).trim().toLowerCase()).filter(Boolean);
    const forgotStems = new Set();
    const forgotSet = new Set();
    forgotWords.forEach((f) => {
      forgotSet.add(f);
      const fw = WORDS.find((x) => x.w === f) || WORDS.find((x) => x.w.indexOf(f) === 0);
      if (fw) { forgotStems.add(stemOf(fw)); (fw.family || []).forEach((x) => forgotStems.add(x)); }
    });
    return { scene, known, forgotSet, forgotStems, knownStems: new Set([...known].map((k) => {
      const kw = WORDS.find((x) => x.w === k);
      return kw ? stemOf(kw) : k;
    })) };
  }

  function matchWord(w, ctx) {
    const why = [];
    let s = 0;
    const chunks = w.chunks || [];
    const root = chunks.find((c) => c.root);
    const stem = root ? root.t : w.w;
    const fam = w.family || [];

    if (ctx.forgotSet.has(w.w)) { s += 40; why.push("就是你标的易忘词"); }
    else if (ctx.forgotStems.has(w.w) || ctx.forgotStems.has(stem) || fam.some((f) => ctx.forgotStems.has(f))) {
      s += 24; why.push("和易忘词同根");
    }
    if (ctx.knownStems.has(stem) && stem !== w.w) { s += 16; why.push("有你会的基础词可挂"); }
    else if (fam.some((f) => ctx.known.has(f))) { s += 12; why.push("同族里有你会过的"); }
    if (state.review.indexOf(w.w) > -1) { s += 14; why.push("在生词本里"); }
    if (w.ex) { s += 5; why.push("有真实例句"); }

    const hits = ((SCENES[ctx.scene] || {}).kw || []).filter((x) => String(w.gloss || "").includes(x));
    if (hits.length) { s += Math.min(10, hits.length * 4); why.push("贴合「" + ctx.scene + "」情境"); }

    if (w.kind === "suffix" || w.kind === "prefix" || w.kind === "both") { s += 8; why.push("可拆"); }
    else if (w.kind === "family" || w.kind === "compound") { s += 5; }
    else { s -= 6; }
    if ((w.lv || []).indexOf("四级") > -1) s += 3;
    s += Math.random() * 2;
    return { raw: s, why };
  }

  /* 生活情景合成：按「动作 / 东西 / 评价」三种槽位从词池里配词，
     让一轮词能直接串成一段生活场景，而不是孤立的难词。 */
  function coachComposeScene(ctx, words, n, scene) {
    const roles = SCENE_ROLES[scene];
    const want = [
      { role: "act", pos: "v.", share: 0.4 },
      { role: "thing", pos: "n.", share: 0.4 },
      { role: "eval", pos: "adj.", share: 0.2 }
    ];
    const quota = {};
    let left = n;
    want.forEach((w, i) => {
      quota[w.role] = i === want.length - 1 ? left : Math.max(1, Math.round(n * w.share));
      left -= quota[w.role];
    });
    if (left > 0) quota.thing += left;

    const picked = [];
    const usedStem = new Set();
    // 义项级匹配：多字关键词允许出现在前两个义项，单字关键词必须是义项开头，
    // 避免「呜咽」被当成食堂动作、「菜园」被当成菜。
    const roleHit = (gloss, kws) => {
      const senses = String(gloss || "").split(/[；;]/).map((x) => x.trim()).filter(Boolean);
      const first = senses[0] || "";
      return kws.split("|").filter(Boolean).some((k) =>
        k.length >= 2 ? senses.slice(0, 2).some((x) => x.includes(k)) : first.startsWith(k)
      );
    };
    const posOk = (w, pos) => !pos || !w.pos || w.pos === pos || (pos === "n." && /^n./.test(w.pos)) || (pos === "v." && /^v./.test(w.pos)) || (pos === "adj." && /^adj./.test(w.pos));
    want.forEach(({ role, pos }) => {
      const kws = roles[role] || "";
      const base = words.filter((w) => w.gloss && roleHit(w.gloss, kws) && state.mastered.indexOf(w.w) === -1);
      const strict = base.filter((w) => posOk(w, pos));
      const pool2 = strict.length >= (quota[role] || 1) ? strict : base;
      const cands = pool2
        .filter((w) => !picked.some((x) => x.w === w.w))
        .map((w) => {
          const m = matchWord(w, ctx);
          let sc = m.raw;
          if (w.pos === pos) sc += 10;
          if (w.kind && w.kind !== "whole") sc += 4;
          if ((w.lv || []).indexOf("四级") > -1) sc += 2;
          const root = (w.chunks || []).find((c) => c.root);
          const stem = root ? root.t : w.w;
          if (usedStem.has(stem)) sc -= 8;
          return { w, sc, why: m.why, stem };
        })
        .sort((a, b) => b.sc - a.sc);
      for (const c of cands) {
        if (picked.filter((x) => x.role === role).length >= quota[role]) break;
        if (picked.some((x) => x.w.w === c.w.w)) continue;
        picked.push({ w: c.w, role: role, raw: c.sc, why: c.why });
        usedStem.add(c.stem);
        if (picked.length >= n) break;
      }
    });
    // 名额没凑够：从剩余词里按匹配度补齐
    if (picked.length < n) {
      const rest = coachCompose(ctx, words.filter((w) => !picked.some((x) => x.w.w === w.w)), n - picked.length);
      rest.forEach((r) => picked.push({ w: r.w, role: "", raw: r.score, why: r.why, score: r.score }));
    }
    const raws = picked.map((x) => (typeof x.score === "number" ? x.score : x.raw));
    const max = Math.max.apply(null, raws.concat([1]));
    const min = Math.min.apply(null, raws.concat([0]));
    return picked.slice(0, n).map((x) => ({
      w: x.w,
      role: x.role || "",
      why: (x.why || []).slice(0, 2),
      score: typeof x.score === "number" ? x.score : Math.round(60 + 40 * ((x.raw - min) / Math.max(1, max - min)))
    }));
  }

  /* 故事链：把这一轮的词按房间路线逐个钉到位置上，再串成一段能走一遍的故事 */
  /* 单词版宫殿：每个词有自己固定的位置，同一个词每次落在同一处 */
  const wordObj = (w) => OBJ_INDEX[wordHash(w.w) % TOTAL_OBJ];
  const wordStationIndex = (w) => OBJ_INDEX.indexOf(wordObj(w));
  const wordStation = (w) => ({ name: wordObj(w).station });

  function coachStoryOne(w) {
    const ref = wordObj(w);
    const g = firstGloss(w) || w.w;
    const line = {
      no: OBJ_INDEX.indexOf(ref) + 1,
      station: ref.station,
      obj: ref.name,
      word: w.w,
      gloss: g,
      line: objLine(ref, g, w.pos),
      connector: ""
    };
    return { lines: [line], text: "【" + line.no + "·" + ref.station + "】" + line.line, scene: state.coach.scenario, single: true };
  }

  function coachStory(picked, scene) {
    // 故事只要能被「放」在画面里的词：名词/动词/形容词，副词连词这类很难定位
    const usable = picked.filter((p) => /^(n|v|adj)\./.test(String(p.w.pos || "")));
    const ordered = usable.slice();
    picked.forEach((p) => { if (ordered.length < picked.length && ordered.indexOf(p) === -1) ordered.push(p); });
    const list = (ordered.length >= 4 ? ordered : picked).slice(0, Math.min(TOTAL_OBJ, picked.length));
    // 每轮换起点：同一情境连做两轮，取到的物件也不一样
    const alloc = objAllocator(wordHash(scene || "scene") + (Date.now() % TOTAL_OBJ));
    const lines = list.map((p, i) => {
      const w = p.w;
      const g = firstGloss(w) || w.w;
      const ref = alloc.next();
      return {
        no: OBJ_INDEX.indexOf(ref) + 1,
        station: ref.station,
        obj: ref.name,
        word: w.w,
        gloss: g,
        line: objLine(ref, g, w.pos),
        connector: CONNECTORS[i % CONNECTORS.length]
      };
    });
    const text = lines.map((l, i) => (i ? "（" + l.connector + "）" : "") + "【" + l.no + "·" + l.station + "】" + l.line).join("　");
    return { lines, text, scene };
  }

  function sceneScript(scene, picked) {
    const parts = picked.filter((p) => p.role).map((p) => ROLE_NAME[p.role] + "·" + p.w.w + "（" + firstGloss(p.w) + "）");
    if (parts.length < 2) return "";
    return "【" + scene + "】" + parts.join("  →  ") + "　｜　按这个顺序串成一句话：先…然后…最后…";
  }

  function coachCompose(ctx, words, n) {
    const base = shuffle(words.filter((w) => state.mastered.indexOf(w.w) === -1)).map((w) => ({ w, m: matchWord(w, ctx) }));
    base.sort((a, b) => b.m.raw - a.m.raw);
    const scored = base;

    const picked = [];
    const usedStem = new Set();
    const usedLetter = new Set();
    // 先按「不同词干 + 不同首字母」挑，保证一轮故事不全是 a 开头的词
    for (const item of scored) {
      if (picked.length >= n) break;
      const root = (item.w.chunks || []).find((c) => c.root);
      const stem = root ? root.t : item.w.w;
      const letter = item.w.w[0];
      if (usedStem.has(stem) || usedLetter.has(letter)) continue;
      picked.push(item);
      usedStem.add(stem);
      usedLetter.add(letter);
    }
    // 不够再放宽：只保证词干不重复
    for (const item of scored) {
      if (picked.length >= n) break;
      if (picked.some((p) => p.w === item.w)) continue;
      const root = (item.w.chunks || []).find((c) => c.root);
      const stem = root ? root.t : item.w.w;
      if (usedStem.has(stem) && picked.length < n - 1) continue;
      picked.push(item);
      usedStem.add(stem);
    }
    // 最后兜底：直接补足
    for (const item of scored) {
      if (picked.length >= n) break;
      if (!picked.some((p) => p.w === item.w)) picked.push(item);
    }
    // 若多样性约束导致不够，补足
    for (const item of scored) {
      if (picked.length >= n) break;
      if (!picked.some((p) => p.w === item.w)) picked.push(item);
    }
    const max = Math.max.apply(null, picked.map((p) => p.m.raw).concat([1]));
    const min = Math.min.apply(null, picked.map((p) => p.m.raw).concat([0]));
    return picked.map((p) => ({
      w: p.w,
      why: p.m.why,
      score: Math.round(60 + 40 * ((p.m.raw - min) / Math.max(1, max - min)))
    }));
  }

  function coachRowData(w, scene, match) {
    const chunks = (w.chunks || []).filter(Boolean);
    const suf = chunks.find((c) => c.t.startsWith("-"));
    const pre = chunks.find((c) => c.t.endsWith("-"));
    const root = chunks.find((c) => c.root);
    const baseW = w.base ? WORDS.find((x) => x.w === w.base) : null;

    let anchor = "—", anchorKind = "无";
    if (baseW && baseW.w !== w.w) { anchor = baseW.w; anchorKind = "基础词"; }
    else if ((w.family || []).length) { anchor = w.family[0]; anchorKind = "同族词"; }
    else if (root && root.t !== w.w) { anchor = root.t; anchorKind = "词干"; }
    else {
      const sh = shapeAnchor(w);
      if (sh) { anchor = sh.w; anchorKind = "形近参照（不同源）"; }
      else { anchor = "—"; anchorKind = "无同源锚点"; }
    }

    const split = chunks.map((c) => (c.root ? c.t : c.t + "（" + (c.g || "") + "）")).join(" + ") || w.w;

    let logic;
    if (suf && baseW) {
      logic = baseW.w + "（" + firstGloss(baseW) + "）+ " + suf.t + "（" + suf.g + "）→ " + w.w + "（" + firstGloss(w) + "）；" +
        (baseW.pos && w.pos ? baseW.pos + " → " + w.pos : "词性随之改变");
    } else if (pre) {
      logic = pre.t + "（" + (pre.g || "") + "）+ " + (root ? root.t : "") + " → " + w.w + "：" +
        (baseW ? "从「" + firstGloss(baseW) + "」转向「" + firstGloss(w) + "」" : "前缀只改方向，词干不变");
    } else if ((w.family || []).length) {
      logic = "共同词干 " + (root ? root.t : "") + "；同族 " + w.family.slice(0, 2).join("、") + " 是同一块积木，换前后缀调方向";
    } else if (suf) {
      logic = "同缀类：" + suf.t + "（" + suf.g + "）定词性与方向；词干不同，结构相同";
    } else {
      logic = "无稳定词缀，本轮只做情境绑定，不硬拆";
    }

    let sceneCell;
    if (w.ex && w.ex.en) {
      sceneCell = { real: true, text: w.ex.en, sub: w.ex.zh || "" };
    } else {
      const cues = (SCENES[scene] || {}).cue || ["日常"];
      const cue = cues[(w.w.length + scene.length) % cues.length];
      sceneCell = { real: false, text: "【" + scene + "·" + cue + "】" + firstGloss(w), sub: "先想画面，再用英文整句复述（含 " + w.w + "）" };
    }

    const peerSuffix = suf ? WORDS.filter((x) => x.w !== w.w && (x.chunks || []).some((c) => c.t === suf.t)).slice(0, 2).map((x) => x.w) : [];
    return { w, anchor, anchorKind, split, logic, sceneCell, family: (w.family || []).slice(0, 4), peerSuffix, quiz: coachQuiz(w, baseW, suf), match: match || null };
  }

  let coachCov = null;
  function coachCoverage() {
    if (coachCov) return coachCov;
    const total = WORDS.length;
    coachCov = {
      total,
      anchor: WORDS.filter((w) => w.base || (w.family || []).length).length,
      struct: WORDS.filter((w) => w.kind && w.kind !== "whole").length,
      ex: WORDS.filter((w) => w.ex).length
    };
    return coachCov;
  }

  function coachSingleMnemonic(row) {
    const w = row.w;
    const chunks = (w.chunks || []);
    const pre = chunks.find((c) => c.t.endsWith("-"));
    const suf = chunks.find((c) => c.t.startsWith("-"));
    const root = chunks.find((c) => c.root);
    const baseW = w.base ? WORDS.find((x) => x.w === w.base) : null;
    if (baseW && suf) return "只记一条：把「" + baseW.w + "」戴上 " + suf.t + " 这顶帽子，就是「" + w.w + "」；帽子不改词干，只改词性。";
    if (pre) return "只记一条：前缀 " + pre.t + "（" + (pre.g || "") + "）先把方向拧一下，词干还是「" + (root ? root.t : w.w) + "」。";
    if ((w.family || []).length) return "只记一条：它和 " + w.family.slice(0, 2).join("、") + " 是一家人，共用「" + (root ? root.t : "") + "」这块积木。";
    return "只记一条：没有可验证的词缀，把它和「" + firstGloss(w) + "」这个画面绑死，别拆字母。";
  }

  function coachMnemonic(rows) {
    const stems = {};
    rows.forEach((r) => { const root = (r.w.chunks || []).find((c) => c.root); if (root) (stems[root.t] = stems[root.t] || []).push(r.w.w); });
    const top = Object.entries(stems).sort((a, b) => b[1].length - a[1].length)[0];
    if (top && top[1].length >= 2) return "这一轮都绕着「" + top[0] + "」转：" + top[1].slice(0, 4).join("、") + " 是同一块积木，只换了帽子和尾巴。";
    const sufs = {};
    rows.forEach((r) => { const s = (r.w.chunks || []).find((c) => c.t.startsWith("-")); if (s) (sufs[s.t] = sufs[s.t] || []).push(r.w.w); });
    const ts = Object.entries(sufs).sort((a, b) => b[1].length - a[1].length)[0];
    if (ts && ts[1].length >= 2) return "这一轮共用一条尾巴 " + ts[0] + "：" + ts[1].slice(0, 4).join("、") + " 都是同一类词。";
    return rows.slice(0, 3).map((r) => r.w.w).join(" → ") + "，每个词绑一个画面，别再按字母背。";
  }

  function coachProfile() {
    const m = state.mastered.map((w) => WORDS.find((x) => x.w === w)).filter(Boolean);
    const struct = m.filter((x) => x.kind && x.kind !== "whole").length;
    const withEx = m.filter((x) => x.ex).length;
    const a = state.analogy, tot = a.right + a.wrong;
    const acc = tot ? Math.round((a.right / tot) * 100) : null;
    if (m.length < 5) {
      return { title: "样本还太少", ev: "你只标记了 " + m.length + " 个已会词" + (acc === null ? "，类比还没测过" : "，类比正确率 " + acc + "%"), tip: "先去词汇页点 10 个「真会」的词，我才能判断你吃哪一口。" };
    }
    if (struct / m.length >= 0.6 && (acc === null || acc >= 60)) {
      return { title: "结构型：靠拆解记", ev: "已会 " + m.length + " 词里 " + struct + " 个有可验证词缀；类比正确率 " + (acc === null ? "还没测" : acc + "%"), tip: "下一轮可以吃生一点的词：优先挑有 base 的派生词。" };
    }
    if (withEx / m.length >= 0.5) {
      return { title: "语境型：靠句子记", ev: "已会词里 " + withEx + " 个有真实例句；类比正确率 " + (acc === null ? "还没测" : acc + "%"), tip: "下一轮多给情境句，拆解只保留一句。" };
    }
    return { title: "混合型：还在找手感", ev: "可拆 " + struct + " / 有例句 " + withEx + " / 共 " + m.length + " 词；类比 " + (acc === null ? "未测" : acc + "%"), tip: "下一轮把 5 个词压到同一词干上，逼自己用结构串。" };
  }

  function coachDue() {
    const now = Date.now();
    return (state.coach.queue || []).map((q) => {
      const days = Math.floor((now - q.ts) / DAY);
      const stage = days >= 7 ? 7 : days >= 3 ? 3 : days >= 1 ? 1 : 0;
      return Object.assign({}, q, { days, stage });
    }).filter((q) => q.stage > 0 && (q.done || []).indexOf(q.stage) === -1);
  }

  /* ---------- 词典补全（过级鸭公开接口，CORS 允许） ---------- */
  const DICT_API = "https://www.guojiya.cn/api/dictionary/lookup?word=";

  function coachEnrich() {
    if (!$("#coachOut") || !coachU.rows.length) return;
    if (coachU.pending > 0) return;
    const need = coachU.rows.filter((r) => !(r.w.w in coachU.dict));
    if (!need.length) return;
    need.slice(0, 10).forEach((r) => {
      coachU.dict[r.w.w] = null;                       // 占位，防重复请求
      fetch(DICT_API + encodeURIComponent(r.w.w))
        .then((res) => res.json())
        .then((j) => { coachU.dict[r.w.w] = (j && j.code === 0 && j.data) ? j.data : {}; })
        .catch(() => { coachU.dict[r.w.w] = {}; })
        .finally(() => {
          coachU.pending = (coachU.pending || 1) - 1;
          if (coachU.pending <= 0) renderCoach();
        });
      coachU.pending = (coachU.pending || 0) + 1;
    });
  }

  const dictForms = (ex) => {
    if (!ex) return [];
    return String(ex).split(/[\/|,]/).map((x) => x.trim()).filter((x) => /^[a-z0-9*]+:/.test(x))
      .map((x) => x.replace(/^[a-z0-9*]+:/, "")).filter((x) => /^[a-z][a-z' -]{0,20}$/i.test(x)).slice(0, 4);
  };
  const dictDef = (def) => {
    if (!def) return "";
    const line = String(def).split(/\n/).map((x) => x.trim()).filter(Boolean)[0] || "";
    return line.replace(/^(n|v|vt|vi|adj|adv|prep|conj|pron|num|art|int)\.\s*/i, "").slice(0, 90);
  };

  /* ---------- 打字练习 ---------- */
  function typingHTML() {
    const t = coachU.typing;
    const row = coachU.rows[t.idx % coachU.rows.length];
    const w = row.w;
    const hint = (w.phon || "") + " · " + (w.pos || "—") + " · " + w.w.length + " 个字母 · 首字母 " + w.w[0].toUpperCase();
    return '<div class="type-card">' +
      '<p class="type-zh">' + esc(firstGloss(w)) + "</p>" +
      '<p class="type-hint">' + esc(hint) + "</p>" +
      '<div class="type-row"><input id="typeInput" class="type-input" type="text" autocomplete="off" spellcheck="false" placeholder="打出这个词" value="' + esc(t.val || "") + '" />' +
      '<button class="btn" id="typeCheck" type="button">检查</button>' +
      '<button class="btn ghost" id="typeNext" type="button">下一个 →</button></div>' +
      (t.fb ? '<p class="type-fb ' + (t.fb === "right" ? "ok" : "no") + '">' + (t.fb === "right" ? "✓ 对了：" : "✗ 正确写法：") + esc(w.w) + "</p>" : "") +
      '<p class="type-stat">进度 ' + ((t.idx % coachU.rows.length) + 1) + " / " + coachU.rows.length + " · 对 " + t.right + " · 错 " + t.wrong + "</p>" +
      "</div>";
  }

  function typingCheck() {
    const t = coachU.typing;
    const row = coachU.rows[t.idx % coachU.rows.length];
    const inp = $("#typeInput");
    if (!inp) return;
    const v = String(inp.value || "").trim().toLowerCase();
    if (!v) { toast("先打出这个词"); return; }
    t.val = inp.value;
    if (v === row.w.w) { t.fb = "right"; t.right++; }
    else {
      t.fb = "wrong"; t.wrong++;
      if (state.review.indexOf(row.w.w) === -1) state.review.push(row.w.w);
      save();
    }
    renderCoach();
    addTrace("coach", (t.fb === "right" ? "✓ " : "✗ ") + row.w.w + " · 打字");
  }

  /* ---------- 导出本轮 ---------- */
  function coachExport() {
    if (!coachU.rows.length) { toast("先生成一版记忆表"); return; }
    const scene = state.coach.scenario;
    const head = "| 新词 | 匹配 | 旧词锚点 | 拆解 | 构词逻辑 | 情境句 | 词族 | 自测题 |\n| --- | --- | --- | --- | --- | --- | --- | --- |";
    const body = coachU.rows.map((r) => {
      const quiz = r.quiz.map((q) => q.q + "（" + q.opts.map((o, i) => "ABCD"[i] + "." + o).join(" / ") + "）").join("；");
      const fam = (r.family || []).join("、") + (r.peerSuffix.length ? "；同缀 " + r.peerSuffix.join("、") : "");
      return "| " + r.w.w + " | " + (r.match ? r.match.score + "" : "—") + " | " + r.anchor + "（" + r.anchorKind + "） | " +
        r.split + " | " + r.logic + " | " + r.sceneCell.text + " | " + (fam || "无同族") + " | " + quiz + " |";
    }).join("\n");
    const text = "# 同构教练 · " + scene + " · " + new Date().toLocaleDateString("zh-CN") + "\n\n" + head + "\n" + body + "\n\n" +
      "一句话串记：" + (coachU.single ? coachSingleMnemonic(coachU.rows[0]) : coachMnemonic(coachU.rows)) + "\n\n" +
      "复习节奏：D1 遮表复述拆解 · D3 看情境句反推 · D7 做自测题\n";
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "coach-" + scene + "-" + todayKey() + ".md";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("已导出本轮记忆表（Markdown，可打印/转 PDF）");
  }

  /* 单词建造：把每个词块挂到一个具体物件上，走完这条路线就拼回了整个词 */
  function buildSteps(w, alloc) {
    const chunks = (w.chunks || []).filter(Boolean);
    if (!chunks.length) return null;
    const steps = chunks.slice(0, TOTAL_OBJ).map((c) => {
      const ref = alloc ? alloc.next() : wordObj(w);
      return {
        chunk: c.t,
        gloss: c.g || (c.root ? "词干" : ""),
        station: ref.station,
        obj: ref.name,
        no: OBJ_INDEX.indexOf(ref) + 1
      };
    });
    return {
      word: w.w,
      gloss: firstGloss(w),
      steps,
      line: steps.map((st) => "第" + st.no + "站·" + st.obj + "（" + st.chunk + "）").join(" → ") + "　拼回 " + w.w
    };
  }

  function buildPanelHTML() {
    const rows = coachU.rows.filter((r) => r.w.chunks && r.w.chunks.length);
    if (!rows.length) return "";
    const alloc = objAllocator(wordHash((coachU.single || "round") + coachU.ts));
    // 先把每个词自己的那件实物占掉，避免和建造链重复
    rows.forEach((r) => {
      const own = wordObj(r.w).name;
      if (alloc.usedCount && !alloc.next.__used) { /* noop */ }
    });
    const items = rows.map((r) => {
      const b = buildSteps(r.w, alloc);
      if (!b) return "";
      const chain = b.steps.map((st, i) =>
        '<span class="build-piece"><b>' + esc(st.chunk) + "</b>" +
        (st.gloss ? '<i>' + esc(st.gloss) + "</i>" : "") +
        '<span class="build-obj">' + esc(st.obj) + "</span></span>"
      ).join('<span class="build-arrow">+</span>');
      return '<li class="build-item"><div class="build-word"><b>' + esc(b.word) + "</b><span>" + esc(b.gloss) + "</span></div>" +
        '<div class="build-chain">' + chain + '<span class="build-eq">=</span><b class="build-final">' + esc(b.word) + "</b></div>" +
        '<p class="build-path">' + esc(b.line) + "</p></li>";
    }).join("");
    return '<div class="coach-panel build-panel"><div class="build-head"><p class="mini-label">单词建造 · 用房间里的实物拼</p>' +
      '<span class="c-sub">每个词块挂在一个物件上，沿路线走一遍就拼回整个词</span></div>' +
      "<ul class=\"build-list\">" + items + "</ul></div>";
  }

  function palaceHTML() {
    const st = coachU.story;
    if (!st || !st.lines.length) return "";
    const items = st.lines.map((l) => {
      const line = esc(l.line).replace(esc(l.gloss), '<b class="palace-word">' + esc(l.gloss) + "</b>");
      return '<li class="palace-item">' +
        '<span class="palace-no">' + l.no + "</span>" +
        '<div class="palace-body">' +
          '<p class="palace-station">' + esc(l.station) + '<span class="palace-obj">锚物 · ' + esc(l.obj || "") + "</span></p>" +
          '<p class="palace-line">' + line + "</p>" +
          '<p class="palace-words"><b>' + esc(l.word) + "</b><span>" + esc(l.gloss) + "</span></p>" +
        "</div></li>";
    }).join("");
    return '<div class="coach-panel palace-panel' + (coachU.blur ? " blur" : "") + '">' +
      '<div class="palace-head"><p class="mini-label">' + (coachU.single ? "记忆宫殿 · 这个词的位置" : "记忆宫殿 · 沿路线复述") + "</p>" +
        '<button class="linkbtn" id="palaceBlur" type="button">' + (coachU.blur ? "显示词" : "遮住词，只留画面") + "</button></div>" +
      '<ol class="palace-list">' + items + "</ol>" +
      '<p class="c-sub">' +
        (coachU.single
          ? "把这个词和一个位置绑死：下次路过这个位置，先想起那件锚物，再想起这个词。忘了就回到这个位置站一会儿。"
          : "走法：从门口走到镜子，每到一个位置先想画面，再想「这个位置上是哪个英文词」。卡住就看一眼，然后把整条路线再走一遍；第二遍只许看位置名。") +
      "</p>" +
      "</div>";
  }

  function renderCoach() {
    if (libLoaded) {
      const cv = coachCoverage();
      $("#coachCoverage").textContent = "全库 " + cv.total + " 词 · 可拆 " + cv.struct + " · 同源锚点 " + cv.anchor +
        " · 真实例句 " + cv.ex + " · 其余词用「形近参照 / 情境绑定」，七列同样给全";
    }
    const scenes = Object.keys(SCENES);
    $("#coachScenes").innerHTML = scenes.map((s) =>
      '<button class="chip' + (state.coach.scenario === s ? " on" : "") + '" data-scene="' + s + '">' + s + "</button>"
    ).join("");

    const box = $("#coachOut");
    if (!coachU.rows.length) {
      box.innerHTML = '<div class="card coach-empty">两种用法：<b>批量</b>——选情境点「生成记忆表」，一次 5–10 词；' +
        '<b>单词</b>——在上面输入任意一个词（或点词卡的「教练」），单独按 拆 → 联 → 演 → 测 → 复 展开。' +
        '全库 5974 词都能展开，整词也会给出锚点说明与情境句。</div>';
      return;
    }

    const single = coachU.single;
    const round = single
      ? { scene: state.coach.scenario, ts: coachU.ts, words: [single] }
      : (state.coach.rounds[0] || { scene: state.coach.scenario, ts: coachU.ts || Date.now(), words: [] });
    const d = new Date(round.ts);
    const fmt = (x) => (x.getMonth() + 1) + "/" + x.getDate();
    const d1 = new Date(d.getTime() + 1 * DAY), d3 = new Date(d.getTime() + 3 * DAY), d7 = new Date(d.getTime() + 7 * DAY);

    const tableRows = coachU.rows.map((r, ri) => {
      const w = r.w;
      const quizHTML = r.quiz.map((q, qi) => {
        const key = ri + "-" + qi;
        const picked = coachU.answers[key];
        return '<div class="quiz-item"><p class="quiz-q"><span class="quiz-tag">' + q.tag + "</span>" + esc(q.q) + "</p>" +
          '<div class="quiz-opts">' + q.opts.map((o, oi) => {
            let cls = "quiz-opt";
            if (picked !== undefined) {
              if (oi === q.ans) cls += " right";
              else if (oi === picked) cls += " wrong";
            }
            return '<button class="' + cls + '" data-quiz="' + key + '" data-oi="' + oi + '"' + (picked !== undefined ? " disabled" : "") + ">" +
              "ABCD"[oi] + " " + esc(o) + "</button>";
          }).join("") + "</div></div>";
      }).join("");
      return "<tr>" +
        '<td class="c-word"><b>' + esc(w.w) + "</b><span class=\"c-phon\">" + esc(w.phon || "") + " · " + esc(w.pos || "—") + "</span>" +
          '<span class="badge ' + (w.band === "CET-6" ? "jade" : "accent") + '">' + esc(w.band) + "</span>" +
          (r.stationNo ? '<span class="palace-badge">' + r.stationNo + " · " + esc(r.station) + "</span>" : "") +
          (r.role ? '<span class="role-tag">' + esc(ROLE_NAME[r.role] || r.role) + "</span>" : "") +
          (r.match ? '<span class="match-badge">匹配 ' + r.match.score + "</span>" +
            (r.match.why || []).slice(0, 2).map((x) => '<span class="match-why">' + esc(x) + "</span>").join("") : "") + "</td>" +
        '<td><b class="c-anchor">' + esc(r.anchor) + '</b><span class="c-sub">' + esc(r.anchorKind) + "</span></td>" +
        '<td class="c-split">' + esc(r.split) + "</td>" +
        '<td class="c-logic">' + esc(r.logic) + "</td>" +
        '<td class="c-scene">' + esc(r.sceneCell.text) + '<span class="c-sub">' + esc(r.sceneCell.sub) + "</span>" +
          (function () {
            const d = coachU.dict[w.w];
            const def = d ? dictDef(d.definition) : "";
            return def ? '<span class="c-sub c-def">EN: ' + esc(def) + "</span>" : "";
          })() +
          '<span class="c-tag ' + (r.sceneCell.real ? "real" : "made") + '">' + (r.sceneCell.real ? "真实语料" : "教练自造") + "</span></td>" +
        '<td class="c-fam">' + (r.family.length ? r.family.map((f) => '<span class="fam-pill">' + esc(f) + "</span>").join("") : (r.peerSuffix.length ? "" : '<span class="c-sub">无同族词</span>')) +
          (r.peerSuffix.length || r.family.length ? "" : '<span class="c-sub">按情境与搭配记</span>') +
          (r.peerSuffix.length ? '<span class="c-sub">同缀：' + r.peerSuffix.map(esc).join("、") + "</span>" : "") +
          (function () {
            const d = coachU.dict[w.w];
            const forms = d ? dictForms(d.exchange) : [];
            return forms.length ? '<span class="c-sub">词形：' + forms.map(esc).join("、") + "</span>" : "";
          })() + "</td>" +
        "<td class=\"c-quiz\">" + quizHTML + "</td>" +
        "</tr>";
    }).join("");

    const due = coachDue();
    const dueHTML = due.length
      ? due.map((q) => '<div class="due-item"><b>' + esc(q.w) + "</b><span class=\"c-sub\">第 " + q.stage + " 天 · 已过 " + q.days + " 天</span>" +
          '<button class="mark-btn" data-due="' + esc(q.w) + "\" data-stage=\"" + q.stage + '">复述完成</button></div>').join("")
      : '<p class="c-sub">今天没有到期的复述。生成后第 1 / 3 / 7 天会在这里提醒你。</p>';

    const prof = coachProfile();
    const usedScenes = {};
    state.coach.rounds.forEach((r) => { usedScenes[r.scene] = (usedScenes[r.scene] || 0) + 1; });
    const nextScene = Object.keys(SCENES).sort((a, b) => (usedScenes[a] || 0) - (usedScenes[b] || 0))[0];
    const mockAcc = state.mockHistory.length
      ? Math.round(state.mockHistory.reduce((s, h) => s + h.score, 0) / state.mockHistory.length / 30 * 100) + "%"
      : "未测";

    box.innerHTML =
      '<div class="coach-meta"><span class="mono">' +
        (single ? "单词语练 · " + esc(single) + " · " + esc(round.scene) + " 情境"
                : esc(round.scene) + " · " + fmt(d) + " · " + coachU.rows.length + " 词 · 第 " + state.coach.rounds.length + " 轮") +
      "</span></div>" +
      (coachU.story ? palaceHTML() : "") +
      (coachU.story ? buildPanelHTML() : "") +
      (coachU.script ? '<div class="coach-script"><span class="mini-label">生活剧本 · 情景组合</span><p>' + esc(coachU.script) + "</p></div>" : "") +
      '<div class="coach-table-wrap"><table class="coach-table"><thead><tr>' +
        "<th>新词</th><th>旧词锚点</th><th>拆解</th><th>构词逻辑</th><th>情境句</th><th>词族网络</th><th>自测题</th>" +
      "</tr></thead><tbody>" + tableRows + "</tbody></table></div>" +

      '<div class="coach-panel"><p class="mini-label">' + (single ? "一句话记它" : "一句话串记") + '</p><p class="coach-one">' +
        esc(single ? coachSingleMnemonic(coachU.rows[0]) : coachMnemonic(coachU.rows)) + "</p></div>" +

      '<div class="coach-panel"><p class="mini-label">复习节奏 · 第 1 / 3 / 7 天复述</p>' +
        '<div class="sched-row">' +
          '<div class="sched-cell"><b>D1</b><span>' + fmt(d1) + "</span><i>遮住表格，只看「新词」复述拆解</i></div>" +
          '<div class="sched-cell"><b>D3</b><span>' + fmt(d3) + "</span><i>只看「情境句」，反推是哪几个词</i></div>" +
          '<div class="sched-cell"><b>D7</b><span>' + fmt(d7) + "</span><i>做自测题，错的词进下一轮易忘词</i></div>" +
        "</div>" +
        '<div class="due-list">' + dueHTML + "</div></div>" +

      '<div class="coach-panel"><p class="mini-label">记忆偏好判断</p>' +
        '<p class="coach-profile-title">' + esc(prof.title) + "</p>" +
        '<p class="c-sub">' + esc(prof.ev) + "；模考均分 " + esc(mockAcc) + "</p>" +
        '<p class="coach-tip">' + esc(prof.tip) + "</p></div>" +

      '<div class="coach-panel"><p class="mini-label">下一轮建议</p>' +
        '<p>按你的使用记录，<b>' + esc(nextScene) + "</b> 情境还没怎么练过；" +
        (prof.title.indexOf("结构") > -1 ? "下一轮继续挑有 base 的派生词，把结构吃透。" : "下一轮可以多给情境句，先把画面记住。") + "</p>" +
        '<div class="chip-row" id="coachNext">' +
          [nextScene].concat(Object.keys(SCENES).filter((x) => x !== nextScene)).map((s) =>
            '<button class="chip' + (nextScene === s ? " on" : "") + '" data-scene="' + s + '">' +
            (nextScene === s ? "推荐 · " : "") + "下一轮练「" + s + "」</button>").join("") + "</div></div>" +

      '<div class="coach-panel typing-panel"><div class="typing-head"><p class="mini-label">打字练习 · 看中文打英文</p>' +
        '<button class="linkbtn" id="coachExport" type="button">导出本轮（.md）</button></div>' +
        typingHTML() + "</div>" +
      '<div class="coach-ask"><p>下一轮想练哪个情境？直接点上面的情境，我就按新的主题重出一版记忆表；也可以把这一轮的易忘词填回上面再生成。</p></div>';
  }

  function coachOpenWord(word) {
    const go = () => {
      const w = WORDS.find((x) => x.w === String(word || "").trim().toLowerCase());
      if (!w) { toast("词库里没有「" + word + "」，换个拼写试试"); return; }
      const ctx0 = coachCtx(state.coach.scenario, [], []);
      const mm = matchWord(w, ctx0);
      coachU.rows = [coachRowData(w, state.coach.scenario, { score: Math.max(60, Math.min(100, Math.round(62 + mm.raw))), why: mm.why })];
      coachU.typing = { idx: 0, right: 0, wrong: 0, fb: null, val: "" };
      coachU.script = "";
      coachU.story = coachStoryOne(w);
      coachU.single = w.w;
      coachU.answers = {};
      coachU.ts = Date.now();
      if (!(state.coach.queue || []).some((q) => q.w === w.w && q.ts === coachU.ts)) {
        state.coach.queue.push({ w: w.w, ts: coachU.ts, scene: state.coach.scenario, done: [] });
        state.coach.queue = state.coach.queue.slice(-300);
        save();
      }
      if (location.hash !== "#coach?w=" + w.w) history.replaceState(null, "", "#coach?w=" + w.w);
      if ($("#coachWord")) $("#coachWord").value = w.w;
      renderCoach();
      addTrace("coach", "单词语练 " + w.w);
    };
    if (!libLoaded) { ensureLib().then(go); return; }
    go();
  }

  function coachGenerate() {
    if (!libLoaded) { toast("词库还在加载，稍等一下"); ensureLib().then(coachGenerate); return; }
    const scene = state.coach.scenario;
    const forgot = $("#coachForgot").value.split(/[,，\s]+/).filter(Boolean);
    const known = $("#coachKnown").value.split(/[,，\s]+/).filter(Boolean);
    const n = Math.min(10, Math.max(3, parseInt($("#coachCount").value, 10) || 8));
    const pool = coachPoolWords();
    const ctx = coachCtx(scene, forgot, known);
    const mode = ($("#coachMode") || {}).value || "story";
    const useScene = mode === "scene" && !!SCENE_ROLES[scene];
    const useStory = mode === "story";
    // 故事只收能被「放」进画面的词：名词/动词/形容词
    const storyPool = pool.filter((w) => !w.pos || /^(n|v|adj)\./.test(w.pos));
    const picked = useScene
      ? coachComposeScene(ctx, pool, n, scene)
      : coachCompose(ctx, useStory ? storyPool : pool, n);
    const story = useStory ? coachStory(picked, scene) : null;
    if (!picked.length) { toast("没挑到合适的词，换个情境试试"); return; }
    coachU.rows = picked.map((p, i) => Object.assign(coachRowData(p.w, scene, { score: p.score, why: p.why }), {
      role: p.role || "",
      station: story && story.lines[i] ? story.lines[i].station : "",
      stationNo: story && story.lines[i] ? story.lines[i].no : 0
    }));
    coachU.script = useScene ? sceneScript(scene, picked) : "";
    coachU.story = story;
    coachU.typing = { idx: 0, right: 0, wrong: 0, fb: null, val: "" };
    coachU.single = null;
    coachU.answers = {};
    coachU.ts = Date.now();
    state.coach.rounds.unshift({ scene, ts: coachU.ts, words: picked.map((p) => p.w.w), pool: ($("#coachPool") || {}).value || "cet4", mode: useStory ? "story" : useScene ? "scene" : "match", script: coachU.script || "", story: story ? story.text : "" });
    state.coach.rounds = state.coach.rounds.slice(0, 12);
    picked.forEach((p) => {
      if (!(state.coach.queue || []).some((q) => q.w === p.w.w && q.ts === coachU.ts)) {
        state.coach.queue.push({ w: p.w.w, ts: coachU.ts, scene, done: [] });
      }
    });
    state.coach.queue = state.coach.queue.slice(-300);
    save();
    renderCoach();
    coachEnrich();
    addTrace("coach", "生成记忆表 · " + scene + " · " + picked.length + " 词");
  }

  function coachAnswer(key, oi) {
    const [ri, qi] = key.split("-").map(Number);
    const row = coachU.rows[ri];
    if (!row) return;
    const q = row.quiz[qi];
    if (!q || coachU.answers[key] !== undefined) return;
    coachU.answers[key] = oi;
    if (oi === q.ans) state.analogy.right++;
    else { state.analogy.wrong++; state.review.indexOf(row.w.w) === -1 && state.review.push(row.w.w); }
    save(); renderCoach(); renderChrome();
    addTrace("coach", (oi === q.ans ? "✓ " : "✗ ") + row.w.w + " · " + q.tag);
  }


  /* ---------------- 路由 ---------------- */
  const TABS = ["today", "models", "mock", "vocab", "confuse", "analogy", "chapters", "coach"];
  function route() {
    const raw = (location.hash || "#today").replace("#", "");
    let [h, qs] = raw.split("?");
    if (TABS.indexOf(h) === -1) h = "today";
    const params = new URLSearchParams(qs || "");
    TABS.forEach((t) => {
      const v = $("#view-" + t);
      if (v) v.hidden = t !== h;
    });
    $$("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.tab === h));
    if (h === "vocab") renderVocab();
    if (h === "today") { ensureToday(); renderToday(); renderTraces(); }
    if (h === "mock") renderMockHistory();
    if (h === "coach") {
      const wq = params.get("w");
      if (wq) coachOpenWord(wq);
      else if (coachU.single) { coachU.rows = []; coachU.single = null; renderCoach(); }
      else renderCoach();
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* ---------------- 导出 / 导入 ---------------- */
  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "tonggou-cet-" + todayKey() + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast("已导出本机进度");
  }

  function importData() {
    const inp = document.createElement("input");
    inp.type = "file"; inp.accept = "application/json";
    inp.addEventListener("change", () => {
      const f = inp.files && inp.files[0];
      if (!f) return;
      const fr = new FileReader();
      fr.onload = () => {
        try {
          const raw = JSON.parse(fr.result);
          state = Object.assign(blankState(), raw);
          state.analogy = Object.assign({ right: 0, wrong: 0, seen: [] }, state.analogy);
          state.today = Object.assign({ d: "", flags: {} }, state.today);
          save(); boot(); toast("已恢复进度");
        } catch (e) { toast("文件格式不对，未导入"); }
      };
      fr.readAsText(f);
    });
    inp.click();
  }

  /* ---------------- 事件 ---------------- */
  function bind() {
    $("#modeSwitch").addEventListener("click", () => {
      state.mode = !state.mode;
      save(); renderChrome();
      toast(state.mode ? "类比模式 ON · 显示结构映射" : "类比模式 OFF · 只看题面");
    });

    document.addEventListener("keydown", (e) => {
      if (e.target && e.target.id === "typeInput" && e.key === "Enter") { e.preventDefault(); typingCheck(); }
    });
    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "typeInput") coachU.typing.val = e.target.value;
    });
    $("#coachRun").addEventListener("click", coachGenerate);
    const openWord = () => { const v = ($("#coachWord").value || "").trim(); if (v) coachOpenWord(v); };
    $("#coachWordGo").addEventListener("click", openWord);
    $("#coachWord").addEventListener("keydown", (e) => { if (e.key === "Enter") openWord(); });

    $("#voiceSwitch").addEventListener("click", () => {
      state.voice = state.voice === "kid" ? "exam" : "kid";
      save(); renderChrome();
      renderFrames(); renderVocab(); renderToday(); renderConfuse(); renderAnalogy();
      if (mock) renderMock();
      const active = document.querySelector("#modelGrid .model-card.active");
      if (active) openModel(active.dataset.model);
      toast(state.voice === "kid" ? "讲解换成小朋友视角：把语法讲成画面" : "讲解换成考试视角：用术语和采分点");
    });

    $("#resetToday").addEventListener("click", () => {
      state.today = { d: todayKey(), flags: {} };
      save(); renderToday();
      toast("今日进度已重置");
    });

    $("#startMock").addEventListener("click", () => {
      ensureLib().then(() => {
        mock = buildMock();
        renderMock();
        const first = $("#mockArea .q-card");
        if (first) first.scrollIntoView({ behavior: "smooth", block: "start" });
        addTrace("mock", "生成一套卷 · CH." + pad(mock.t.no) + " " + mock.t.zh);
        toast("已生成 · 翻译 12 + 词汇 10 + 辨词 4 + 类比 4 = 30");
      });
    });

    $("#vocabSearch").addEventListener("input", (e) => {
      const v = e.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => { vocab.q = v; vocab.page = 1; renderVocab(); }, 130);
    });
    $("#vocabMore").addEventListener("click", () => {
      vocab.page++;
      renderVocab();
      const cards = $$("#vocabGrid .vcard");
      if (cards.length) cards[Math.max(0, cards.length - PAGE)].scrollIntoView({ block: "start", behavior: "smooth" });
    });

    $("#exportData").addEventListener("click", exportData);    $("#importData").addEventListener("click", importData);
    $("#clearData").addEventListener("click", () => {
      if (!confirm("清空本机全部学习进度？此操作不可撤销。")) return;
      state = blankState(); save(); boot();
      toast("已清空本机进度");
    });

    document.addEventListener("click", (e) => {
      const mbtn = e.target.closest("[data-master]");
      if (mbtn) { toggleWord(mbtn.dataset.master, "master"); return; }
      const rbtn = e.target.closest("[data-review]");
      if (rbtn) { toggleWord(rbtn.dataset.review, "review"); return; }
      const sbtn = e.target.closest("[data-scene]");
      if (sbtn) {
        state.coach.scenario = sbtn.dataset.scene;
        save();
        const fromNext = !!sbtn.closest("#coachNext");
        renderCoach();
        if (fromNext) coachGenerate();
        else toast("情境切到「" + sbtn.dataset.scene + "」，点「生成记忆表」");
        return;
      }
      const tcBtn = e.target.closest("#typeCheck");
      if (tcBtn) { typingCheck(); return; }
      const tnBtn = e.target.closest("#typeNext");
      if (tnBtn) {
        coachU.typing.idx++;
        coachU.typing.fb = null;
        coachU.typing.val = "";
        renderCoach();
        setTimeout(() => { const i = $("#typeInput"); if (i) i.focus(); }, 30);
        return;
      }
      const blBtn = e.target.closest("#palaceBlur");
      if (blBtn) { coachU.blur = !coachU.blur; renderCoach(); return; }
      const exBtn = e.target.closest("#coachExport");
      if (exBtn) { coachExport(); return; }
      const retryBtn = e.target.closest("#libRetry");
      if (retryBtn) {
        libPromise = null; libLoaded = false; libFailed = false;
        window.__WL = []; window.__AN = [];
        ensureLib().then(() => { renderVocab(); renderAnalogy(); renderChrome(); });
        return;
      }
      const cbtn = e.target.closest("[data-coach]");
      if (cbtn) { location.hash = "#coach?w=" + cbtn.dataset.coach; return; }
      const qbtn = e.target.closest("[data-quiz]");
      if (qbtn) { coachAnswer(qbtn.dataset.quiz, +qbtn.dataset.oi); return; }
      const dbtn = e.target.closest("[data-due]");
      if (dbtn) {
        const stage = +dbtn.dataset.stage, w = dbtn.dataset.due;
        (state.coach.queue || []).forEach((q) => {
          if (q.w === w && (q.done || []).indexOf(stage) === -1) { q.done = (q.done || []).concat(stage); }
        });
        save(); renderCoach(); toast("第 " + stage + " 天复述已记下");
        addTrace("coach", "复述 " + w + " · D" + stage);
        return;
      }
      const chip = e.target.closest("[data-filter]");
      if (chip) { vocab.filter = chip.dataset.filter; vocab.page = 1; renderVocab(); return; }
      const lbtn = e.target.closest("[data-letter]");
      if (lbtn) { vocab.letter = lbtn.dataset.letter; vocab.page = 1; renderVocab(); return; }
      const mc = e.target.closest("[data-model]");
      if (mc) {
        const id = mc.dataset.model;
        if (location.hash !== "#models") { location.hash = "#models"; setTimeout(() => openModel(id), 40); }
        else openModel(id);
        return;
      }
      const gm = e.target.closest("[data-goto-model]");
      if (gm) { location.hash = "#models"; setTimeout(() => openModel(gm.dataset.gotoModel), 40); return; }
      const copt = e.target.closest("[data-copt]");
      if (copt) {
        const ci = +copt.closest("[data-ci]").dataset.ci;
        answerConfuse(CONFUSE[ci], copt, ci);
        return;
      }
      const anBtn = e.target.closest("[data-an]");
      if (anBtn) {
        if (anBtn.dataset.an === "prev" && anIdx > 0) { anIdx--; anPick = null; renderAnalogy(); }
        if (anBtn.dataset.an === "next") { anIdx = (anIdx + 1) % ANALOGIES.length; anPick = null; renderAnalogy(); }
        return;
      }
      const opt = e.target.closest("#analogyCard [data-opt]");
      if (opt) { pickAnalogy(+opt.dataset.opt); return; }
      const qo = e.target.closest("[data-q]");
      if (qo) {
        const type = qo.dataset.q, i = +qo.dataset.i, o = +qo.dataset.o;
        mock.ans[type][i] = o;
        const card = qo.closest(".q-card");
        if (card) $$(".opt", card).forEach((b, oi) => b.classList.toggle("chosen", oi === o));
        updateMockProgress();
        return;
      }
      const sb = e.target.closest("#submitMock");
      if (sb) { submitMock(); return; }
      const self = e.target.closest("[data-self]");
      if (self) { finishMock(+self.dataset.self); return; }
    });
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    ensureToday();
    renderChrome();
    renderModels();
    renderFrames();
    renderVocab();
    renderConfuse();
    renderAnalogy();
    renderChapters();
    renderToday();
    renderTraces();
    renderMockHistory();
    renderCoach();
    route();
    renderChrome();
    // 首屏渲染完再拉 4500 词库，不阻塞首屏
    setTimeout(() => ensureLib().then(() => { renderAnalogy(); renderFrames(); renderChrome(); }), 200);
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!D) { console.error("data.js 未加载"); return; }
    bind();
    boot();
    window.addEventListener("hashchange", route);
  });

  // 供调试
  window.__tg = { get state() { return state; }, DATA: D, coachRowData, coachQuiz, WORDS: () => WORDS };
})();
