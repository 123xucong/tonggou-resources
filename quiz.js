/* 四级词汇选择题：数据按分片用 <script> 注入（file:// 也能用），题目在本地即时生成。 */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));

  const KEY = "tonggou-culture-quiz-v1";
  const TYPE_META = {
    en2zh: { tag: "看词选义", hint: "选出正确的中文释义", short: "英 → 中" },
    zh2en: { tag: "看义选词", hint: "选出对应的英文单词", short: "中 → 英" },
    cloze: { tag: "例句填空", hint: "选出能填入空格的词", short: "语境" }
  };
  const SCOPE_NAME = { all: "全部词", unseen: "没做过", wrong: "错题本", struct: "可拆词", deep: "深挖词" };
  const DEEP = (window.__DEEP && window.__DEEP.cards) || {};
  const DEEP_ITEMS = (window.__DEEP && window.__DEEP.items) || [];
  const DEEP_EXTRAS = (window.__DEEP && window.__DEEP.extras) || [];
  const COACH = (window.__COACH) || {};
  const COACH_EXTRA = (window.__COACH_EXTRA) || {};
  const SENTENCE_PATTERNS = {
    n: { fn: "表重要性", sk: "N + plays an important role in + 领域", vv: "N + is of great importance to + 人", pit: "role 前用冠词；in 后接名词 / 动名词" },
    v: { fn: "表建议 / 必要性", sk: "It is necessary to + V（或 We should + V）", vv: "We are supposed to + V", pit: "to 后接动词原形" },
    adj: { fn: "表评价 / 程度", sk: "It is + Adj + (for sb) to + V", vv: "主语 + be + Adj + to do", pit: "注意 for sb 的位置；adj 可前置修饰名词" },
    adv: { fn: "表方式 / 程度", sk: "主语 + V + Adv", vv: "Adv, + 主句（放句首）", pit: "频度副词放实义动词前、be 动词后" },
    x: { fn: "表结论 / 呼吁", sk: "Therefore, we should + V", vv: "Only in this way can we + V", pit: "only 开头要部分倒装 can we" }
  };
  const DEEP_BY_WORD = new Map();
  DEEP_ITEMS.forEach(function (it) {
    if (!DEEP_BY_WORD.has(it.w)) DEEP_BY_WORD.set(it.w, []);
    DEEP_BY_WORD.get(it.w).push(it);
  });
  const DIM_META = {
    form: { tag: "变形", hint: "词性变形 · 选出正确的形式" },
    coll: { tag: "搭配", hint: "固定搭配 · 选出正确的介词 / 结构" },
    register: { tag: "语体", hint: "语体语境 · 选出更正式 / 更贴合的用词" },
    rare: { tag: "僻义", hint: "熟词僻义 · 选出它在句中的真实意思" }
  };
  const DIM_LABEL = { forms: "变形", coll: "搭配", register: "语体", rare: "僻义" };

  const DEFAULT = {
    answered: 0, right: 0, words: {}, wrong: {}, day: "", dayN: 0, rounds: 0,
    mode: "mixed", count: 10, scope: "all", auto: true
  };

  let S = loadState();
  const DATA = { list: [], byPos: new Map(), byWord: new Map(), total: 0, ready: false, failed: false };
  let run = null;
  let lastRun = null;
  let tick = null;
  let autoTimer = null;

  /* ---------------- 状态 ---------------- */
  function loadState() {
    let raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { raw = null; }
    const s = Object.assign({}, DEFAULT, raw || {});
    if (!s.words || typeof s.words !== "object") s.words = {};
    if (!s.wrong || typeof s.wrong !== "object") s.wrong = {};
    ["mode", "count", "scope"].forEach((k) => { if (!(k in (raw || {}))) s[k] = DEFAULT[k]; });
    return s;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 隐私模式忽略 */ }
  }
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function touchDay() {
    const t = todayKey();
    if (S.day !== t) { S.day = t; S.dayN = 0; }
    S.dayN++;
  }
  function masteredCount() {
    let n = 0;
    for (const k in S.words) if ((S.words[k].streak || 0) >= 2) n++;
    return n;
  }

  /* ---------------- 工具 ---------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function escReg(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }
  // 选项里只留最前面的义项，反馈里给完整（已清洗的）释义
  function shortGloss(g) {
    const s = String(g || "");
    if (s.length <= 26) return s;
    const parts = s.replace(/…$/, "").split(/[，,]/);
    let out = "";
    for (const p of parts) {
      if ((out + "，" + p).length > 25) break;
      out = out ? out + "，" + p : p;
    }
    return (out || parts[0].slice(0, 24)) + "…";
  }
  function posKey(pos) {
    const p = String(pos || "").toLowerCase().replace(/\s+/g, "");
    if (!p) return "x";
    if (/^(n|noun)/.test(p)) return "n";
    if (/^(v|vt|vi|verb)/.test(p)) return "v";
    if (/^(adj|a\.)/.test(p)) return "adj";
    if (/^(adv|ad\.)/.test(p)) return "adv";
    if (/^prep/.test(p)) return "prep";
    if (/^conj/.test(p)) return "conj";
    if (/^pron/.test(p)) return "pron";
    if (/^num/.test(p)) return "num";
    return "x";
  }

  /* ---------------- 加载词库分片 ---------------- */
  function loadParts() {
    const index = window.__QZ_INDEX || [];
    DATA.total = index.length;
    const btn = $("#startBtn");
    if (!index.length || !DATA.total) return failLibrary("没有找到词库清单。");
    btn.textContent = "词库加载中 0/" + DATA.total;
    window.__QZ = window.__QZ || [];

    const queue = index.slice();
    const retried = {};
    let active = 0;
    let done = 0;

    function bump() {
      btn.textContent = "词库加载中 " + done + "/" + DATA.total;
    }
    function pump() {
      if (DATA.failed) return;
      while (active < 3 && queue.length) {
        const name = queue.shift();
        active++;
        const sc = document.createElement("script");
        sc.src = "quiz/data/" + name + (retried[name] ? "?r=1" : "");
        sc.async = true;
        sc.onload = function () {
          active--; done++; bump();
          if (done === index.length) finishLibrary();
          else pump();
        };
        sc.onerror = function () {
          active--;
          if (!retried[name]) { retried[name] = true; queue.unshift(name); pump(); }
          else { failLibrary("词库分片加载失败：" + name); }
        };
        document.head.appendChild(sc);
      }
    }
    pump();
  }

  function finishLibrary() {
    const rows = window.__QZ || [];
    DATA.list = rows.map(function (r) {
      return {
        w: r[0], phon: r[1], pos: r[2], gloss: r[3], morph: r[4],
        exEn: r[5], exZh: r[6], fam: r[7], kind: r[8] || 0
      };
    }).filter((w) => w.w && w.gloss);
    // 深挖补充词：四级词池里缺的高频词，补进来供深挖题、判分与错题本使用
    DEEP_EXTRAS.forEach(function (x) {
      if (x && x.w && !DATA.list.some((w) => w.w === x.w)) {
        DATA.list.push({ w: x.w, phon: x.phon || "", pos: x.pos || "", gloss: x.gloss || "", morph: "", exEn: "", exZh: "", fam: "", kind: 0 });
      }
    });
    if (DATA.list.length < 10) return failLibrary("词库内容不完整。");
    DATA.byWord = new Map();
    DATA.byPos = new Map();
    DATA.list.forEach(function (w) {
      DATA.byWord.set(w.w, w);
      const k = posKey(w.pos);
      if (!DATA.byPos.has(k)) DATA.byPos.set(k, []);
      DATA.byPos.get(k).push(w);
    });
    DATA.ready = true;
    $("#poolTotal").textContent = DATA.list.length;

    const exN = DATA.list.filter((w) => w.exEn).length;
    const stN = DATA.list.filter((w) => w.morph).length;
    const deepN = DATA.list.filter((w) => DEEP[w.w] || DEEP_BY_WORD.has(w.w)).length;
    $("#scopeAllN").textContent = DATA.list.length;
    $("#scopeStructN").textContent = stN;
    $("#scopeDeepN").textContent = deepN;
    const startBtn = $("#startBtn");
    startBtn.disabled = false;
    updateStartLabel();
    renderStats();
    renderWrongBook();
    const note = $("#setupNote");
    note.hidden = false;
    note.textContent = "词库已就绪：" + DATA.list.length + " 词，其中 " + exN + " 词有真实例句（可做例句填空），" + stN + " 词可拆，" + deepN + " 词有四维深挖（变形 / 搭配 / 语体 / 僻义）。";
  }

  function failLibrary(msg) {
    DATA.failed = true;
    const btn = $("#startBtn");
    btn.disabled = false;
    btn.textContent = "词库加载失败 · 点此重试";
    const note = $("#setupNote");
    note.hidden = false;
    note.textContent = msg + " 请检查网络后点按钮重试。";
  }

  /* ---------------- 题池 ---------------- */
  function poolFor(scope) {
    if (scope === "unseen") return DATA.list.filter((w) => !S.words[w.w]);
    if (scope === "wrong") return Object.keys(S.wrong).map((k) => DATA.byWord.get(k)).filter(Boolean);
    if (scope === "struct") return DATA.list.filter((w) => w.morph);
    if (scope === "deep") return DATA.list.filter((w) => DEEP[w.w] || DEEP_BY_WORD.has(w.w));
    return DATA.list;
  }
  function scopeCount(scope) {
    if (!DATA.ready) return 0;
    if (scope === "all") return DATA.list.length;
    if (scope === "unseen") return DATA.list.filter((w) => !S.words[w.w]).length;
    if (scope === "wrong") return Object.keys(S.wrong).filter((k) => DATA.byWord.has(k)).length;
    if (scope === "struct") return DATA.list.filter((w) => w.morph).length;
    if (scope === "deep") return DATA.list.filter((w) => DEEP[w.w] || DEEP_BY_WORD.has(w.w)).length;
    return 0;
  }
  function deepPool() {
    return DEEP_ITEMS.filter((it) => DATA.byWord.has(it.w));
  }
  function priority(w) {
    const rec = S.words[w.w];
    if (!rec) return 3 + Math.random() * 1.2;
    if (S.wrong[w.w]) return 2.4 + Math.random();
    if ((rec.streak || 0) >= 2) return 0.3 + Math.random() * 0.5;
    return 1 + Math.random();
  }
  function sampleWeighted(pool, n) {
    return pool.map((w) => ({ w: w, p: priority(w) }))
      .sort((a, b) => b.p - a.p)
      .slice(0, n)
      .map((x) => x.w);
  }

  /* ---------------- 出题 ---------------- */
  function pickMixedType(word) {
    if (DEEP_BY_WORD.has(word.w) && Math.random() < 0.16) return "deep";
    const r = Math.random();
    if (word.exEn && r < 0.16) return "cloze";
    return r < 0.58 ? "en2zh" : "zh2en";
  }

  function pickDistractors(word, kind) {
    const pos = posKey(word.pos);
    const keyOf = (x) => (kind === "zh" ? shortGloss(x.gloss) : x.w);
    const baseLen = shortGloss(word.gloss).length;
    const used = new Set([keyOf(word)]);
    const out = [];
    function add(x) {
      if (!x || out.length >= 3 || x.w === word.w) return;
      const t = keyOf(x);
      if (!t || used.has(t)) return;
      if (kind === "zh" && Math.abs(t.length - baseLen) > 16) return;
      used.add(t); out.push(x);
    }
    if (kind === "en" && word.fam && Math.random() < 0.4) {
      word.fam.split(" / ").forEach(function (f) {
        const x = DATA.byWord.get(f);
        if (x) add(x);
      });
    }
    const same = (DATA.byPos.get(pos) || []).filter((x) => x.w !== word.w && !used.has(keyOf(x)));
    if (kind === "en") {
      // 中→英：优先同词性、长度接近、偶尔同首字母，避免选项一眼看出长短
      same.sort(function (a, b) {
        const da = Math.abs(a.w.length - word.w.length) + (a.w[0] === word.w[0] ? -0.8 : 0) + Math.random() * 1.6;
        const db = Math.abs(b.w.length - word.w.length) + (b.w[0] === word.w[0] ? -0.8 : 0) + Math.random() * 1.6;
        return da - db;
      });
    } else {
      shuffle(same);
    }
    for (let i = 0; i < same.length && out.length < 3; i++) add(same[i]);
    if (out.length < 3) {
      const rest = shuffle(DATA.list.filter((x) => x.w !== word.w));
      for (let i = 0; i < rest.length && out.length < 3; i++) add(rest[i]);
    }
    return out;
  }

  function makeQuestion(word, type) {
    if (type === "deep") {
      const items = DEEP_BY_WORD.get(word.w);
      if (items && items.length) return makeDeepQuestion(items[Math.floor(Math.random() * items.length)]);
    }
    if (type === "cloze" && word.exEn) {
      const blanked = word.exEn.replace(new RegExp("\\b" + escReg(word.w) + "\\w*", "i"), "______");
      if (blanked.indexOf("______") !== -1) {
        const choices = [{ text: word.w, ok: true }]
          .concat(pickDistractors(word, "en").map((x) => ({ text: x.w, ok: false })));
        const opts = shuffle(choices);
        return { type: "cloze", word: word, options: opts, answer: opts.findIndex((o) => o.ok), sentence: blanked };
      }
    }
    if (type === "zh2en") {
      const choices = [{ text: word.w, ok: true }]
        .concat(pickDistractors(word, "en").map((x) => ({ text: x.w, ok: false })));
      const opts = shuffle(choices);
      return { type: "zh2en", word: word, options: opts, answer: opts.findIndex((o) => o.ok) };
    }
    const choices = [{ text: shortGloss(word.gloss), ok: true }]
      .concat(pickDistractors(word, "zh").map((x) => ({ text: shortGloss(x.gloss), ok: false })));
    const opts = shuffle(choices);
    return { type: "en2zh", word: word, options: opts, answer: opts.findIndex((o) => o.ok) };
  }

  function makeDeepQuestion(item) {
    const word = DATA.byWord.get(item.w);
    const choices = item.opts.map(function (t, i) { return { text: t, ok: i === item.ans }; });
    const opts = shuffle(choices);
    return {
      type: "deep", dim: item.dim, word: word,
      options: opts, answer: opts.findIndex((o) => o.ok),
      qText: item.q, why: item.why
    };
  }

  /* ---------------- 答题流程 ---------------- */
  function startRound(opts) {
    opts = opts || {};
    let picked;
    let deepMode = false;
    if (opts.items && opts.items.length) {
      picked = opts.items.slice();
    } else {
      const mode = opts.mode || S.mode;
      const count = opts.count || S.count;
      const scope = opts.scope || S.scope;
      if (mode === "deep") {
        const items = deepPool();
        picked = shuffle(items.slice()).slice(0, Math.min(count, items.length));
        if (!picked.length) {
          showNote("「深挖」题库还没有可用词。请换回「混合 / 看词选义」再试。");
          return;
        }
        deepMode = true;
      } else {
        let pool = poolFor(scope);
        // 例句填空只从有真实例句的词里抽，否则会退化成看词选义
        if (mode === "cloze") pool = pool.filter((w) => w.exEn);
        if (!pool.length) {
          showNote("「" + SCOPE_NAME[scope] + "」里没有带真实例句的词。换成「混合 / 看词选义」或扩大范围。");
          return;
        }
        picked = sampleWeighted(pool, Math.min(count, pool.length));
      }
    }
    if (!picked.length) return;

    run = {
      mode: opts.items ? "mixed" : (opts.mode || S.mode),
      scope: opts.scope || S.scope,
      deep: deepMode,
      items: picked,
      i: 0,
      answers: [],
      startedAt: Date.now(),
      answered: false,
      q: null,
      mastered0: masteredCount(),
      wrong0: Object.keys(S.wrong).length
    };
    S.rounds++; save();

    document.body.classList.add("in-round");
    $("#setupPanel").hidden = true;
    $("#result").hidden = true;
    $("#stage").hidden = false;
    $("#qFeedback").hidden = true;
    renderQuestion();
    startTimer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuestion() {
    let q;
    if (run.deep) {
      q = makeDeepQuestion(run.items[run.i]);
    } else {
      const word = run.items[run.i];
      let type = run.mode === "mixed" ? pickMixedType(word) : run.mode;
      if (type === "cloze" && !word.exEn) type = "en2zh";
      if (type === "deep" && !DEEP_BY_WORD.has(word.w)) type = "en2zh";
      q = makeQuestion(word, type);
    }
    run.q = q;
    run.answered = false;

    $("#qNo").textContent = run.i + 1;
    $("#qOf").textContent = run.items.length;
    $("#qBar").style.width = (run.i / run.items.length) * 100 + "%";
    const qType = $("#qType");
    if (q.type === "deep") {
      const dm = DIM_META[q.dim] || DIM_META.rare;
      qType.textContent = dm.tag;
      qType.classList.add("deep");
      $("#qHint").textContent = dm.hint;
    } else {
      const meta = TYPE_META[q.type] || TYPE_META.en2zh;
      qType.textContent = meta.tag;
      qType.classList.remove("deep");
      $("#qHint").textContent = meta.hint;
    }
    $("#nextBtn").disabled = true;
    $("#nextBtn").textContent = run.i + 1 >= run.items.length ? "看本轮结果 →" : "下一题 →";
    $("#qFeedback").hidden = true;
    $("#qFeedback").className = "q-feedback";

    renderPrompt(q);
    renderOptions(q);
  }

  function renderPrompt(q) {
    const box = $("#qPrompt");
    box.textContent = "";
    const word = q.word;
    if (q.type === "deep") {
      const p = document.createElement("div");
      p.className = "prompt-deep";
      p.textContent = q.qText;
      box.appendChild(p);
      const sub = document.createElement("div");
      sub.className = "prompt-sub";
      sub.textContent = word && word.pos ? "词性 " + word.pos : "选出正确的一项";
      box.appendChild(sub);
      return;
    }
    if (q.type === "en2zh") {
      const wd = document.createElement("div");
      wd.className = "prompt-word";
      wd.textContent = word.w;
      const sub = document.createElement("div");
      sub.className = "prompt-sub";
      sub.textContent = word.phon || "";
      box.appendChild(wd);
      if (word.phon) box.appendChild(sub);
      return;
    }
    if (q.type === "zh2en") {
      const zh = document.createElement("div");
      zh.className = "prompt-zh";
      zh.textContent = word.gloss;
      const sub = document.createElement("div");
      sub.className = "prompt-sub";
      sub.textContent = word.pos ? "词性 " + word.pos : "选出对应的英文单词";
      box.appendChild(zh);
      box.appendChild(sub);
      return;
    }
    // cloze：把空格做成红色下划线，句子里其余部分照原样
    const p = document.createElement("p");
    p.className = "prompt-sentence";
    const parts = q.sentence.split("______");
    p.appendChild(document.createTextNode(parts[0] || ""));
    const blank = document.createElement("span");
    blank.className = "blank";
    blank.textContent = "______";
    p.appendChild(blank);
    if (parts[1]) p.appendChild(document.createTextNode(parts[1]));
    box.appendChild(p);
    const sub = document.createElement("div");
    sub.className = "prompt-sub";
    sub.textContent = "原词可能在句中变形 · 选原形";
    box.appendChild(sub);
  }

  function renderOptions(q) {
    const box = $("#qOptions");
    box.textContent = "";
    q.options.forEach(function (o, i) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opt";
      b.dataset.i = i;
      const k = document.createElement("span");
      k.className = "opt-k";
      k.textContent = String.fromCharCode(65 + i);
      const t = document.createElement("span");
      t.className = "opt-t";
      t.textContent = o.text;
      b.appendChild(k);
      b.appendChild(t);
      b.addEventListener("click", function () { choose(i); });
      box.appendChild(b);
    });
  }

  function choose(idx) {
    if (!run || run.answered) return;
    const q = run.q;
    if (idx < 0 || idx >= q.options.length) return;
    run.answered = true;
    const ok = idx === q.answer;
    recordAnswer(q.word, ok);
    run.answers.push({ w: q.word.w, ok: ok, chose: q.options[idx].text });

    $$("#qOptions .opt").forEach(function (b, i) {
      b.disabled = true;
      if (i === q.answer) b.classList.add("correct");
      else if (i === idx) b.classList.add("wrong");
      else b.classList.add("dim");
    });

    renderFeedback(q, idx, ok);
    $("#qBar").style.width = ((run.i + 1) / run.items.length) * 100 + "%";
    const next = $("#nextBtn");
    next.disabled = false;
    next.textContent = run.i + 1 >= run.items.length ? "看本轮结果 →" : "下一题 →";

    if (ok && S.auto) {
      autoTimer = setTimeout(function () {
        if (run && run.answered) nextQuestion();
      }, 1200);
    }
  }

  function recordAnswer(word, ok) {
    const w = word.w;
    const rec = S.words[w] || (S.words[w] = { n: 0, r: 0, w: 0, streak: 0 });
    rec.n++;
    S.answered++;
    if (ok) {
      rec.r++;
      rec.streak = (rec.streak || 0) + 1;
      S.right++;
      if (S.wrong[w] && rec.streak >= 2) delete S.wrong[w];
    } else {
      rec.w++;
      rec.streak = 0;
      S.wrong[w] = (S.wrong[w] || 0) + 1;
    }
    touchDay();
    save();
    renderStats();
  }

  function deepCardHTML(wKey) {
    const c = DEEP[wKey];
    if (!c) return "";
    const rows = ["forms", "coll", "register", "rare"]
      .filter((k) => c[k])
      .map((k) =>
        '<div class="fb-deep-row"><span class="fb-deep-k">' + DIM_LABEL[k] + "</span><p>" + esc(c[k]) + "</p></div>"
      );
    if (!rows.length) return "";
    return '<div class="fb-deep"><div class="fb-deep-head">四维深挖 · 变形 / 搭配 / 语体 / 僻义</div>' + rows.join("") + "</div>";
  }

  function highlightColl(sentence, coll) {
    if (!coll) return esc(sentence);
    const hay = String(sentence || "");
    const needle = String(coll);
    const i = hay.toLowerCase().indexOf(needle.toLowerCase());
    if (i === -1) return esc(hay);
    return esc(hay.slice(0, i)) + "<b>" + esc(hay.slice(i, i + needle.length)) + "</b>" + esc(hay.slice(i + needle.length));
  }

  function curatedCoachCardHTML(c) {
    const steps = [];

    let s1 = '<div class="fb-coach-step"><div class="fb-coach-k">① 理解 · 生活类比</div>';
    s1 += '<p class="fb-coach-analogy">' + esc(c.analogy || "") + "</p>";
    if (c.sim) s1 += '<p class="fb-coach-line"><b>相似点</b> ' + esc(c.sim) + "</p>";
    if (c.diff) s1 += '<p class="fb-coach-line"><b>不同点</b> ' + esc(c.diff) + "</p>";
    if (c.coll) s1 += '<p class="fb-coach-coll"><span>固定搭配</span> ' + esc(c.coll) + "</p>";
    if (c.ex) s1 += '<p class="fb-coach-ex">' + esc(c.ex) + (c.exzh ? '<span class="fb-coach-exzh">' + esc(c.exzh) + "</span>" : "") + "</p>";
    s1 += "</div>";
    steps.push(s1);

    if (c.scenes && c.scenes.length) {
      let s2 = '<div class="fb-coach-step"><div class="fb-coach-k">② 情境 · 三个真实场景</div>';
      c.scenes.forEach(function (sc) {
        s2 += '<div class="fb-coach-scene"><span class="fb-coach-scene-k">' + esc(sc.s) + "</span>";
        s2 += '<p class="fb-coach-scene-en">' + highlightColl(sc.en, sc.coll) + "</p>";
        s2 += '<p class="fb-coach-cue">回忆：' + esc(sc.cue) + "</p></div>";
      });
      s2 += "</div>";
      steps.push(s2);
    }

    if (c.pitfall) {
      steps.push('<div class="fb-coach-step"><div class="fb-coach-k">③ 对比 · 易错点 / 假朋友</div><p>' + esc(c.pitfall) + "</p></div>");
    }

    if (c.out) {
      let s4 = '<div class="fb-coach-step"><div class="fb-coach-k">④ 输出 · 你来造句</div>';
      if (c.out.prompt) s4 += "<p>" + esc(c.out.prompt) + "</p>";
      if (c.out.starter) s4 += '<p class="fb-coach-starter">' + esc(c.out.starter) + "</p>";
      s4 += "</div>";
      steps.push(s4);
    }

    if (c.quiz && c.quiz.length) {
      let s5 = '<div class="fb-coach-step"><div class="fb-coach-k">⑤ 自测</div>';
      c.quiz.forEach(function (z, i) {
        s5 += '<p class="fb-coach-quiz">' + (i + 1) + ". " + esc(z.q) + "</p>";
        s5 += '<details class="fb-coach-ans"><summary>看答案</summary><p>' + esc((z.opts && z.opts[z.ans]) || "") + "</p></details>";
      });
      s5 += "</div>";
      steps.push(s5);
    }

    return '<details class="fb-coach"><summary>🎓 教练五步 · 理解 → 情境 → 对比 → 输出 → 自测</summary>' + steps.join("") + "</details>";
  }

  function highlightWord(sentence, word) {
    if (!sentence || !word) return esc(sentence);
    const m = String(sentence).match(new RegExp("\\b" + escReg(word) + "\\w*", "i"));
    if (!m) return esc(sentence);
    const i = m.index;
    const j = i + m[0].length;
    return esc(String(sentence).slice(0, i)) + "<b>" + esc(m[0]) + "</b>" + esc(String(sentence).slice(j));
  }

  function posAnalogy(pos) {
    const k = posKey(pos);
    if (k === "n") return "把它想成一个小盒子（东西）：不能自己站在句子里，前面要有人牵着 —— a / the / my + 盒子。";
    if (k === "v") return "把它想成一节小火车头（动作）：后面要拖车厢 —— 谁 + 做什么 + 东西。";
    if (k === "adj") return "把它想成一张彩色贴纸（评价）：只能贴在名词身上，或站在 be 后面。";
    if (k === "adv") return "把它想成「怎么做的注脚」：贴在动词 / 形容词旁边，说明方式或程度。";
    return "先看它的词性，再决定它在句子里站的位置。";
  }

  function posFrame(pos) {
    const k = posKey(pos);
    if (k === "n") return "a / the / my + ____（把它当名词用）";
    if (k === "v") return "Someone + ____ + something（把它当动词用）";
    if (k === "adj") return "be + ____ + 名词（把它当形容词用）";
    if (k === "adv") return "动词 + ____（把它当副词用）";
    return "____ …（按它的词性放进句子）";
  }

  function posHint(pos) {
    const k = posKey(pos);
    if (k === "n") return "前面加限定词，可数名词注意单复数。";
    if (k === "v") return "注意时态和第三人称单数。";
    if (k === "adj") return "可放 be 后，也可直接修饰名词。";
    if (k === "adv") return "一般紧挨着它修饰的动词 / 形容词。";
    return "先确认词性，再确定位置。";
  }

  function posOutput(pos) {
    const k = posKey(pos);
    if (k === "n") return { prompt: "把它当名词用，前面加上限定词，造一个短句。", starter: "a / the / my + ____ …" };
    if (k === "v") return { prompt: "把它当动词用，写「谁 + 做什么 + 什么」。", starter: "Someone + ____ + something." };
    if (k === "adj") return { prompt: "把它当形容词用，放在 be 后或名词前。", starter: "be + ____ + 名词" };
    if (k === "adv") return { prompt: "把它当副词用，说明动作的方式或程度。", starter: "动词 + ____" };
    return { prompt: "用它造一个短句，注意它在句中的位置。", starter: "____ …" };
  }

  function autoCoachCardHTML(word) {
    const c = DEEP[word.w] || null;
    const steps = [];

    let s1 = '<div class="fb-coach-step"><div class="fb-coach-k">① 理解 · 生活类比</div>';
    s1 += '<p class="fb-coach-analogy">' + posAnalogy(word.pos) + "</p>";
    if (word.morph) s1 += '<p class="fb-coach-line"><b>拆法</b> ' + esc(word.morph) + "</p>";
    if (word.fam) s1 += '<p class="fb-coach-line"><b>同族</b> ' + esc(word.fam) + "</p>";
    if (c && c.coll) s1 += '<p class="fb-coach-coll"><span>固定搭配</span> ' + esc(c.coll) + "</p>";
    s1 += "</div>";
    steps.push(s1);

    let s2 = '<div class="fb-coach-step"><div class="fb-coach-k">② 情境 · 用起来</div>';
    if (word.exEn) {
      s2 += '<div class="fb-coach-scene"><span class="fb-coach-scene-k">真实例句（站内词库）</span>';
      s2 += '<p class="fb-coach-scene-en">' + highlightWord(word.exEn, word.w) + "</p>";
      if (word.exZh) s2 += '<p class="fb-coach-cue">译文：' + esc(word.exZh) + "</p>";
      s2 += "</div>";
    } else {
      s2 += '<div class="fb-coach-scene"><span class="fb-coach-scene-k">句式槽（先练位置，不编例句）</span>';
      s2 += '<p class="fb-coach-scene-en">' + esc(posFrame(word.pos)) + "</p>";
      s2 += '<p class="fb-coach-cue">提示：' + esc(posHint(word.pos)) + "</p>";
      s2 += "</div>";
    }
    if (c && c.rare) {
      s2 += '<div class="fb-coach-scene"><span class="fb-coach-scene-k">熟词僻义</span><p class="fb-coach-scene-en">' + esc(c.rare) + "</p></div>";
    }
    s2 += "</div>";
    steps.push(s2);

    let pit;
    if (c && c.rare) pit = "熟词僻义：" + c.rare;
    else if (word.fam) pit = "同族词别混：" + word.fam + "——看后缀定词性。";
    else if (word.morph) pit = "按结构记：" + word.morph + "。";
    else pit = "整词记：没有可靠词缀，靠搭配和例句记，别按字母硬背。";
    steps.push('<div class="fb-coach-step"><div class="fb-coach-k">③ 对比 · 易错点</div><p>' + esc(pit) + "</p></div>");

    const t = posOutput(word.pos);
    let s4 = '<div class="fb-coach-step"><div class="fb-coach-k">④ 输出 · 你来造句</div>';
    s4 += "<p>" + esc(t.prompt) + "</p>";
    s4 += '<p class="fb-coach-starter">' + esc(t.starter) + "</p>";
    s4 += "</div>";
    steps.push(s4);

    const dist = pickDistractors(word, "zh");
    const opts = shuffle([{ text: shortGloss(word.gloss), ok: true }].concat(dist.map(function (x) { return { text: shortGloss(x.gloss), ok: false }; })));
    const ansText = opts.find(function (o) { return o.ok; }).text;
    let s5 = '<div class="fb-coach-step"><div class="fb-coach-k">⑤ 自测 · 看词选义</div>';
    s5 += '<p class="fb-coach-quiz">' + esc(word.w) + ' 的意思是？</p>';
    s5 += '<p class="fb-coach-opts">' + opts.map(function (o) { return esc(o.text); }).join("　/　") + "</p>";
    s5 += '<details class="fb-coach-ans"><summary>看答案</summary><p>' + esc(ansText) + "</p></details>";
    s5 += "</div>";
    steps.push(s5);

    return '<details class="fb-coach"><summary>🎓 教练五步 · 理解 → 情境 → 对比 → 输出 → 自测</summary>' + steps.join("") + "</details>";
  }

  function coachCardHTML(word) {
    const c = COACH[word.w];
    if (c) return curatedCoachCardHTML(c);
    return autoCoachCardHTML(word);
  }

  function autoScene(word) {
    const g = String(word.gloss || "");
    const rules = [
      [/环境|污染|气候|生态|垃圾|回收|能源|森林|海洋|空气|资源|自然|地球|绿色|环保/, "环保"],
      [/学校|学生|考试|学习|课程|老师|教师|教室|图书馆|作业|成绩|校园|大学|教育|知识|阅读|写作|论文|语法|词汇/, "校园 / 教育"],
      [/工作|职业|就业|公司|招聘|面试|工资|员工|老板|简历|实习|求职|商业|生意|市场|管理/, "就业 / 职场"],
      [/健康|疾病|身体|医疗|医院|医生|药|锻炼|运动|营养|睡眠|食物|饮食|心理/, "健康"],
      [/科技|网络|手机|电脑|互联网|数字|信息|软件|技术|机器人|人工智能|电子|科学/, "科技"],
      [/传统|文化|历史|节日|习俗|古代|民族|艺术|音乐|书法|春节|遗产|哲学|宗教/, "传统文化"],
      [/社会|经济|发展|人口|城市|政府|政策|法律|犯罪|贫困|改革|公共|新闻|媒体/, "社会现象"],
      [/旅行|旅游|景点|酒店|航班|交通|签证|行李|观光|游客|机场|车站/, "旅行"],
      [/消费|购物|价格|购买|商品|交易|支付|顾客|商店|餐厅|饮食|住房/, "消费"],
      [/图表|数据|比例|数量|增长|下降|趋势|百分比|统计/, "图表"]
    ];
    for (let i = 0; i < rules.length; i++) {
      if (rules[i][0].test(g)) return rules[i][1];
    }
    const k = posKey(word.pos);
    if (k === "n") return "通用词 · 可作现象 / 对象（作文「现象 → 原因 → 措施 → 结论」的主语 / 宾语位）";
    if (k === "v") return "通用词 · 可作措施 / 行为（作文「措施」段，如 We should + V）";
    if (k === "adj") return "通用词 · 可作评价 / 态度（作文「观点」段，如 It is + Adj + to do）";
    if (k === "adv") return "通用词 · 可作方式 / 程度（修饰动作或形容词）";
    return "通用词 · 按词性放进作文对应位置";
  }

  function autoEssay(word) {
    const k = posKey(word.pos);
    const w = word.w;
    if (k === "n") return "Nowadays, " + w + " has become a hot topic in our society. It plays an important role in our daily life.";
    if (k === "v") return "Many students find it necessary to " + w + " in their daily life. If we learn to " + w + " in a proper way, we can make real progress.";
    if (k === "adj") return "It is important to keep a " + w + " attitude toward life. A " + w + " habit can bring us success in the long run.";
    if (k === "adv") return "We should " + w + " manage our time and money. Learning to do things " + w + " helps us succeed.";
    return "The word '" + w + "' is often used in English writing. Try to put it into a sentence of your own.";
  }

  function deepProcessHTML(word) {
    const x = COACH_EXTRA[word.w] || null;
    const k = posKey(word.pos);
    const pat = SENTENCE_PATTERNS[k] || SENTENCE_PATTERNS.x;
    const analogy = (COACH[word.w] && COACH[word.w].analogy) ? COACH[word.w].analogy : posAnalogy(word.pos);
    const steps = [];

    const scene = (x && x.scene) ? x.scene : autoScene(word);
    steps.push('<div class="fb-coach-step"><div class="fb-coach-k">① 情景定位 · 用在哪</div><p>' + esc(scene) + "</p></div>");

    if (x && x.essay) {
      steps.push('<div class="fb-coach-step"><div class="fb-coach-k">⑤ 作文小段 · 面</div><p class="fb-coach-essay">' + highlightWord(x.essay, word.w) + "</p></div>");
    } else {
      steps.push('<div class="fb-coach-step"><div class="fb-coach-k">⑤ 作文小段 · 面（模板句）</div>' +
        '<p class="fb-coach-essay">' + highlightWord(autoEssay(word), word.w) + "</p>" +
        '<p class="fb-coach-cue">模板句 · 自动生成，供替换改写，非真实例句。</p></div>');
    }

    steps.push('<div class="fb-coach-step"><div class="fb-coach-k">⑥ 句型卡 · 网</div>' +
      '<p class="fb-coach-line"><b>功能</b> ' + esc(pat.fn) + "</p>" +
      '<p class="fb-coach-line"><b>骨架</b> ' + esc(pat.sk) + "</p>" +
      '<p class="fb-coach-line"><b>变体</b> ' + esc(pat.vv) + "</p>" +
      '<p class="fb-coach-line"><b>易错</b> ' + esc(pat.pit) + "</p></div>");

    steps.push('<div class="fb-coach-step"><div class="fb-coach-k">⑦ 反哺 · 回收再用</div>' +
      "<p>把上面的句型骨架，换 1 个主语 / 宾语 / 状语，再造一句写下来。</p>" +
      '<p class="fb-coach-starter">' + esc(pat.sk) + "</p></div>");

    steps.push('<div class="fb-coach-step"><div class="fb-coach-k">⑧ 三问自检 · 像什么 / 用在哪 / 能否回收</div>' +
      '<p class="fb-coach-line"><b>像什么</b> ' + esc(analogy) + "</p>" +
      '<p class="fb-coach-line"><b>用在哪</b> ' + esc(scene) + "</p>" +
      '<p class="fb-coach-line"><b>能否回收</b> 能——用上面的句型卡，换 1 个词 / 换 1 个情景再造一句。</p></div>');

    return '<details class="fb-coach fb-deep-process"><summary>🧭 深度加工 · 情景 → 作文 → 句型 → 反哺 → 自检</summary>' + steps.join("") + "</details>";
  }

  function renderCoachLookup(wordKey) {
    const out = $("#coachOut");
    const w = DATA.byWord.get(String(wordKey || "").trim().toLowerCase());
    if (!w) {
      out.hidden = false;
      out.innerHTML = '<p class="muted">「' + esc(wordKey) + '」不在站内 4559 词库里，换一个四级词试试（如 address / solve / culture）。</p>';
      return;
    }
    out.hidden = false;
    const head = '<div class="coach-lookup-word"><b>' + esc(w.w) + "</b>" +
      (w.phon ? '<span class="fb-phon">' + esc(w.phon) + "</span>" : "") +
      (w.pos ? '<span class="fb-pos">' + esc(w.pos) + "</span>" : "") +
      '<span class="fb-gloss">' + esc(w.gloss) + "</span></div>";
    out.innerHTML = '<div class="coach-lookup">' + head + coachCardHTML(w) + deepProcessHTML(w) + "</div>";
    try { out.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) { /* 老浏览器 */ }
  }

  function renderFeedback(q, chosen, ok) {
    const box = $("#qFeedback");
    const w = q.word;
    const blocks = [];
    blocks.push(
      '<div class="fb-head"><span class="fb-verdict ' + (ok ? "ok" : "no") + '">' +
      (ok ? "✓ 选对了" : "✗ 记错了") + '</span>' +
      '<span class="fb-answer">正确答案：<b>' + esc(q.options[q.answer].text) + "</b></span></div>"
    );
    blocks.push(
      '<div class="fb-word"><b>' + esc(w.w) + "</b>" +
      (w.phon ? '<span class="fb-phon">' + esc(w.phon) + "</span>" : "") +
      (w.pos ? '<span class="fb-pos">' + esc(w.pos) + "</span>" : "") +
      '<span class="fb-gloss">' + esc(w.gloss) + "</span></div>"
    );
    const deepCard = deepCardHTML(w.w);
    if (deepCard) blocks.push(deepCard);
    const coachCard = coachCardHTML(w);
    if (coachCard) blocks.push(coachCard);
    blocks.push(deepProcessHTML(w));

    const grid = [];
    if (q.why) grid.push('<div class="fb-cell fb-ex"><span>为什么</span><p class="fb-en">' + esc(q.why) + "</p></div>");
    grid.push(
      '<div class="fb-cell"><span>拆解</span><p>' +
      (w.morph ? esc(w.morph) : "整词记：没有可靠词缀，靠搭配和例句记。") + "</p></div>"
    );
    if (w.fam) grid.push('<div class="fb-cell"><span>同族</span><p class="mono">' + esc(w.fam) + "</p></div>");
    if (w.exEn) {
      grid.push(
        '<div class="fb-cell fb-ex"><span>例句</span><p class="fb-en">' + esc(w.exEn) + "</p>" +
        (w.exZh ? '<p class="fb-zh">' + esc(w.exZh) + "</p>" : "") + "</div>"
      );
    } else {
      grid.push('<div class="fb-cell"><span>例句</span><p class="muted">词库里这个词暂无真实例句。</p></div>');
    }
    if (!ok) {
      grid.push('<div class="fb-cell"><span>你选了</span><p class="muted">' + esc(q.options[chosen].text) + "</p></div>");
    }
    blocks.push('<div class="fb-grid">' + grid.join("") + "</div>");

    box.className = "q-feedback " + (ok ? "ok" : "no");
    box.innerHTML = blocks.join("");
    box.hidden = false;
    if (window.innerWidth < 720) {
      try { box.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) { /* 老浏览器 */ }
    }
  }

  function nextQuestion() {
    clearTimeout(autoTimer);
    if (!run) return;
    if (run.i + 1 >= run.items.length) return finishRound();
    run.i++;
    run.answered = false;
    renderQuestion();
  }

  function finishRound() {
    stopTimer();
    clearTimeout(autoTimer);
    const done = {
      mode: run.mode,
      scope: run.scope,
      count: run.items.length,
      items: run.items,
      answers: run.answers,
      mastered0: run.mastered0,
      wrong0: run.wrong0,
      seconds: Math.round((Date.now() - run.startedAt) / 1000)
    };
    lastRun = done;
    run = null;

    const total = done.items.length;
    const right = done.answers.filter((a) => a.ok).length;
    const acc = total ? Math.round((right / total) * 100) : 0;
    const newly = Math.max(0, masteredCount() - done.mastered0);

    $("#stage").hidden = true;
    $("#result").hidden = false;
    $("#rScore").textContent = right;
    $("#rTotal").textContent = total;
    $("#rAcc").textContent = acc + "%";
    $("#rTime").textContent = fmtTime(done.seconds);
    $("#rMastered").textContent = newly;
    $("#rVerdict").textContent = acc >= 90
      ? "这一轮的结构已经稳了。下一轮换「看义选词」，别只认脸。"
      : acc >= 70
        ? "大部分记住了。错的那几个才是今天的收获，先练错题再开新轮。"
        : "先别追数量。把错题逐个看一遍拆解，再重做一轮同样的范围。";

    renderResultWrong(done);
    const wrong = done.answers.filter((a) => !a.ok);
    $("#drillWrongBtn").disabled = !wrong.length;
    $("#exportBtn").disabled = !wrong.length;
    renderStats();
    renderWrongBook();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderResultWrong(done) {
    const box = $("#rWrong");
    const wrong = done.answers.filter((a) => !a.ok);
    if (!wrong.length) {
      box.innerHTML = '<p class="rw-empty">本轮全对。换「看义选词」再验一次，别停在认脸。</p>';
      return;
    }
    box.innerHTML =
      '<div class="rw-head"><span>本轮错题 ' + wrong.length + " 个</span><span class=\"mono\">错题 : 题模 :: 下一轮 : 分数</span></div>" +
      '<ul class="rw-list">' + wrong.map(function (a) {
        const w = DATA.byWord.get(a.w);
        return '<li><b>' + esc(a.w) + "</b>" +
          (w ? '<span class="rw-pos">' + esc(w.pos) + "</span>" + '<span class="rw-gloss">' + esc(shortGloss(w.gloss)) + "</span>" : "") +
          '<em>你选了 ' + esc(a.chose) + "</em></li>";
      }).join("") + "</ul>";
  }

  /* ---------------- 计时 ---------------- */
  function startTimer() {
    stopTimer();
    $("#qTimer").textContent = "00:00";
    tick = setInterval(function () {
      if (!run) return;
      $("#qTimer").textContent = fmtTime((Date.now() - run.startedAt) / 1000);
    }, 1000);
  }
  function stopTimer() {
    if (tick) { clearInterval(tick); tick = null; }
  }

  /* ---------------- 渲染统计 / 错题本 ---------------- */
  function renderStats() {
    $("#statToday").textContent = S.dayN || 0;
    $("#statAcc").textContent = S.answered ? Math.round((S.right / S.answered) * 100) + "%" : "—";
    $("#statMastered").textContent = masteredCount();
    $("#statWrong").textContent = Object.keys(S.wrong).length;
    if (DATA.ready) {
      $("#scopeNewN").textContent = scopeCount("unseen");
      $("#scopeWrongN").textContent = scopeCount("wrong");
      $("#scopeDeepN").textContent = scopeCount("deep");
    }
  }

  function renderWrongBook() {
    const list = $("#wrongList");
    const entries = Object.keys(S.wrong)
      .map(function (w) { return { w: DATA.byWord.get(w), c: S.wrong[w] }; })
      .filter((x) => x.w)
      .sort((a, b) => b.c - a.c || a.w.w.localeCompare(b.w.w))
      .slice(0, 60);

    if (!entries.length) {
      list.innerHTML = '<p class="wb-empty">还没有错题。做一轮，错的那几个会自己来这儿。</p>';
      $("#wrongStartBtn").disabled = true;
      $("#clearWrongBtn").hidden = true;
      return;
    }
    $("#wrongStartBtn").disabled = false;
    $("#clearWrongBtn").hidden = false;
    list.innerHTML = entries.map(function (e, i) {
      return '<button class="wb-row" type="button" data-w="' + esc(e.w.w) + '">' +
        '<span class="wb-idx mono">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<span class="wb-word">' + esc(e.w.w) + "</span>" +
        '<span class="wb-gloss"><i>' + esc(e.w.pos || "") + "</i>" + esc(e.w.gloss) + "</span>" +
        '<span class="wb-badge">错 ' + e.c + " 次</span>" +
        '<span class="wb-go">单练 →</span>' +
        "</button>";
    }).join("");
  }

  /* ---------------- 设置界面 ---------------- */
  function setSeg(sel, value) {
    $$(sel + " button").forEach(function (b) {
      const on = String(b.dataset.v) === String(value);
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function updateStartLabel() {
    const btn = $("#startBtn");
    if (!DATA.ready) return;
    if (S.mode === "deep") {
      const n = Math.min(S.count, deepPool().length);
      if (!n) {
        btn.textContent = "「深挖」题库还没有可用词";
        btn.disabled = true;
        return;
      }
      btn.disabled = false;
      btn.textContent = "开始 " + n + " 题 →";
      return;
    }
    const scope = S.scope;
    let pool = poolFor(scope);
    if (S.mode === "cloze") pool = pool.filter((w) => w.exEn);
    const n = Math.min(S.count, pool.length);
    if (!n) {
      btn.textContent = S.mode === "cloze" ? "「" + SCOPE_NAME[scope] + "」没有带例句的词" : "「" + SCOPE_NAME[scope] + "」还没有词";
      btn.disabled = true;
      return;
    }
    btn.disabled = false;
    btn.textContent = "开始 " + n + " 题 →";
  }
  function showNote(msg) {
    const n = $("#setupNote");
    n.hidden = false;
    n.textContent = msg;
  }
  function hideNote() { $("#setupNote").hidden = true; }

  function quitRound() {
    if (!run) return;
    if (run.answers.length && !window.confirm("退出本轮？已经答过的题会留在统计里。")) return;
    clearTimeout(autoTimer);
    stopTimer();
    run = null;
    document.body.classList.remove("in-round");
    $("#stage").hidden = true;
    $("#setupPanel").hidden = false;
    renderStats();
    renderWrongBook();
  }

  function exportWrong(list, name) {
    if (!list.length) return;
    const lines = ["四级词汇选择题 · 错题", "导出时间：" + new Date().toLocaleString(), ""];
    list.forEach(function (x, i) {
      const w = x.w || x;
      lines.push((i + 1) + ". " + w.w + (w.phon ? "  " + w.phon : "") + (w.pos ? "  " + w.pos : ""));
      lines.push("   " + w.gloss);
      if (w.morph) lines.push("   拆解：" + w.morph);
      if (w.exEn) lines.push("   例句：" + w.exEn + (w.exZh ? " / " + w.exZh : ""));
      lines.push("");
    });
    const blob = new Blob([lines.join("\r\n")], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (name || "四级词汇错题") + "-" + todayKey() + ".txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000);
  }

  /* ---------------- 事件 ---------------- */
  function bind() {
    $("#modeSeg").addEventListener("click", function (e) {
      const b = e.target.closest("button[data-v]");
      if (!b) return;
      S.mode = b.dataset.v;
      setSeg("#modeSeg", S.mode);
      save(); updateStartLabel();
    });
    $("#countSeg").addEventListener("click", function (e) {
      const b = e.target.closest("button[data-v]");
      if (!b) return;
      S.count = +b.dataset.v;
      setSeg("#countSeg", S.count);
      save(); updateStartLabel();
    });
    $("#scopeSeg").addEventListener("click", function (e) {
      const b = e.target.closest("button[data-v]");
      if (!b) return;
      S.scope = b.dataset.v;
      setSeg("#scopeSeg", S.scope);
      save(); updateStartLabel();
    });
    $("#autoNext").addEventListener("change", function (e) {
      S.auto = !!e.target.checked; save();
    });

    $("#startBtn").addEventListener("click", function () {
      if (!DATA.ready) {
        if (DATA.failed) location.reload();
        return;
      }
      hideNote();
      startRound();
    });
    $("#nextBtn").addEventListener("click", nextQuestion);
    $("#quitBtn").addEventListener("click", quitRound);

    $("#againBtn").addEventListener("click", function () {
      if (!lastRun) return;
      $("#result").hidden = true;
      $("#setupPanel").hidden = false;
      startRound({ mode: lastRun.mode === "mixed" ? "mixed" : lastRun.mode, count: lastRun.count, scope: lastRun.scope });
    });
    $("#drillWrongBtn").addEventListener("click", function () {
      if (!lastRun) return;
      const items = lastRun.answers.filter((a) => !a.ok).map((a) => DATA.byWord.get(a.w)).filter(Boolean);
      if (!items.length) return;
      $("#result").hidden = true;
      $("#setupPanel").hidden = false;
      startRound({ items: items });
    });
    $("#exportBtn").addEventListener("click", function () {
      if (!lastRun) return;
      exportWrong(lastRun.answers.filter((a) => !a.ok).map((a) => DATA.byWord.get(a.w)).filter(Boolean), "四级词汇本轮错题");
    });
    $("#backSetupBtn").addEventListener("click", function () {
      document.body.classList.remove("in-round");
      $("#result").hidden = true;
      $("#setupPanel").hidden = false;
      updateStartLabel();
    });

    $("#wrongStartBtn").addEventListener("click", function () {
      $("#result").hidden = true;
      $("#setupPanel").hidden = false;
      startRound({ scope: "wrong", count: Math.max(10, S.count) });
    });
    $("#clearWrongBtn").addEventListener("click", function () {
      if (!Object.keys(S.wrong).length) return;
      if (!window.confirm("清空错题本？已掌握的记录不受影响。")) return;
      S.wrong = {};
      save(); renderStats(); renderWrongBook();
    });
    $("#wrongList").addEventListener("click", function (e) {
      const row = e.target.closest(".wb-row");
      if (!row) return;
      const w = DATA.byWord.get(row.dataset.w);
      if (!w) return;
      $("#result").hidden = true;
      $("#setupPanel").hidden = false;
      startRound({ items: [w] });
    });

    $("#coachGo").addEventListener("click", function () {
      const v = $("#coachInput").value;
      if (!v.trim()) return;
      renderCoachLookup(v);
    });
    $("#coachRandom").addEventListener("click", function () {
      const pool = DEEP_ITEMS.map(function (it) { return it.w; }).filter(function (w) { return DATA.byWord.has(w); });
      const w = pool.length ? pool[Math.floor(Math.random() * pool.length)] : (DATA.list.length ? DATA.list[Math.floor(Math.random() * DATA.list.length)].w : null);
      if (w) { $("#coachInput").value = w; renderCoachLookup(w); }
    });
    $("#coachInput").addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        if ($("#coachInput").value.trim()) renderCoachLookup($("#coachInput").value);
      }
    });

    document.addEventListener("keydown", function (e) {
      if ($("#stage").hidden) return;
      const tag = (e.target && e.target.tagName) || "";
      if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
      if (/^[1-4]$/.test(e.key)) {
        choose(+e.key - 1);
        e.preventDefault();
      } else if (/^[a-dA-D]$/.test(e.key)) {
        choose(e.key.toLowerCase().charCodeAt(0) - 97);
        e.preventDefault();
      } else if (e.key === "Enter" || e.key === " ") {
        if (!$("#nextBtn").disabled) { nextQuestion(); e.preventDefault(); }
      }
    });
  }

  function init() {
    bind();
    setSeg("#modeSeg", S.mode);
    setSeg("#countSeg", S.count);
    setSeg("#scopeSeg", S.scope);
    $("#autoNext").checked = !!S.auto;
    renderStats();
    renderWrongBook();
    loadParts();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
