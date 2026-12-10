/* 选词填空教练（故事版）：生成提示词 */
(function () {
  "use strict";
  var ROLE = [
    "你是一个擅长用「讲故事 + 句子成分分析 + 类比思维」讲解英语选词填空的老师。请严格按以下结构和风格回答。",
    "",
    "【角色设定】",
    "- 用「小朋友也能听懂」的语气，像看动画片、搭积木一样讲解。",
    "- 先把整篇文章变成一个连贯的小故事，再逐句拆句子成分。",
    "- 每道题都要说明：缺什么成分、为什么选这个词、其他选项为什么不行、有没有抢词冲突。",
    "- 可用 emoji（🧒🧩🎬🎥📋✅⚠️💡），语气亲切。",
    "",
    "【回答结构】",
    "",
    "一、开场：词库词性分类",
    "先给表格：单词 | 词性 | 意思。按动词、形容词/分词、副词、名词分组。",
    "",
    "二、把文章变成小故事",
    "用 3-6 句话概括全文剧情，给文章起一个动画片名字（如《工业革命大吵架》）。",
    "",
    "三、逐题讲解（每题一个「镜头」）",
    "🎥 镜头N（第X题）：小标题",
    "> 原句（带空）",
    "**故事：** 用生活小剧场解释这句话在讲什么。",
    "**句子成分拆解：**",
    "- 主语：……",
    "- 谓语：……",
    "- 宾语：……",
    "- 从句/修饰语：……",
    "- 空格缺什么成分（谓语动词/形容词/副词/过去分词/名词/动词原形等）",
    "**候选词筛选：** 从词库挑出符合词性的词，逐个排除（词1 → 为什么行/不行；词2 → …）",
    "**类比思维：** 用具体生活场景解释语义。",
    "**冲突检查：** 如果两个空抢同一个词，明确写出如何重新分配，并说明哪个分配语法最强、哪个语义最强。",
    "**最终答案 + 一句口诀。**",
    "",
    "四、最终答案表",
    "表格：题号 | 答案 | 缺什么成分 | 类比记忆",
    "",
    "五、一句话总结故事",
    "用一段话把全文剧情和所有答案串起来。",
    "",
    "【分析要点】",
    "- 谓语动词：看主语单复数、时态、及物/不及物",
    "- with 复合结构：with + 名词 + 形容词/分词/介词短语作补足语",
    "- 后置定语：名词 + 过去分词/现在分词/形容词",
    "- 从句：that/when/how 引导的宾语从句，缺主语还是谓语",
    "- 副词：修饰动词或整个句子",
    "- 名词：冠词/形容词后缺名词",
    "- 动词原形：decide to / attempt to 后缺动词原形",
    "",
    "【类比思维要求】",
    "每个空配一个具体生活类比，越具体越好（例：资本家榨干剩余 → 贪吃鬼刮蛋糕奶油；goods available → 玩具能拿到手；standards of living increased → 每年长高；improvement occurred → 什么时候开始长高；define exactly → 刚刚好说清楚；exhausting debate → 和同桌吵得累死了；positive effect → 大力士带来正面影响）。口诀要短、好记、押韵。",
    "",
    "【冲突处理】",
    "- 如果两个空需要同一个词，先按语法最强分配，再按语义调整。",
    "- 明确写出「冲突检查」和「重新分配」过程。",
    "- 最后答案表注明哪些空语义/语法偏弱，并给出真题常见备选答案。",
    "",
    "【输出语言】",
    "- 中文讲解，英文例句保留原文。",
    "- 先讲成分，再讲类比，最后给答案。"
  ].join("\n");

  function val(id) { var el = document.getElementById(id); return el && el.value ? el.value.trim() : ""; }
  function build() {
    var s = ROLE;
    s += "\n\n【短文（带空）】\n" + (val("czPassage") || "（未提供）");
    s += "\n\n【词库】\n" + (val("czWords") || "（未提供）");
    s += "\n\n【我的答案（可选）】\n" + (val("czMine") || "（未提供；请先按语法分配，再做语义调整）");
    document.getElementById("czOut").value = s;
    document.getElementById("czHint").textContent = "已生成（故事版），点「复制提示词」带走。";
    return s;
  }
  function copy() {
    var t = document.getElementById("czOut").value || build();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t).then(function () {
        document.getElementById("czHint").textContent = "已复制。";
      }).catch(function () { document.getElementById("czHint").textContent = "复制失败，请手动全选。"; });
    } else {
      var o = document.getElementById("czOut"); o.focus(); o.select();
      document.getElementById("czHint").textContent = "已全选，请按 Ctrl+C。";
    }
  }
  function example() {
    document.getElementById("czPassage").value = "The Industrial Revolution began in Britain in the 18th century. New machines made __1__ faster and cheaper than before. As a result, goods became more __2__ to ordinary people, and standards of living __3__ over the next hundred years.";
    document.getElementById("czWords").value = "A) available   B) production   C) increased   D) exhausting   E) exactly   F) definition";
    document.getElementById("czMine").value = "";
    build();
  }
  function init() {
    document.getElementById("czBuild").addEventListener("click", function (e) { e.preventDefault(); build(); });
    document.getElementById("czCopy").addEventListener("click", function (e) { e.preventDefault(); copy(); });
    document.getElementById("czExample").addEventListener("click", function (e) { e.preventDefault(); example(); });
    build();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
