/* 12 句口诀：一句语法现象的归类工具（各页面共用） */
(function () {
  "use strict";
  var LINES = [
    { no: 1, short: "主干", rhyme: "最里面，谁做什么对谁；" },
    { no: 2, short: "及物/不及物", rhyme: "投篮要筐跑步跑，及物不及物分清楚；" },
    { no: 3, short: "系表", rhyme: "是什么就用等号，系动词加表语好；" },
    { no: 4, short: "从句", rhyme: "一句话当大零件，从句套娃往里塞；" },
    { no: 5, short: "后置定语", rhyme: "名词后面长尾巴，过去分词被怎样；" },
    { no: 6, short: "with", rhyme: "with背包随身带，名词加状态；" },
    { no: 7, short: "不定式", rhyme: "to加原形箭头指，决定试图为了做；" },
    { no: 8, short: "副词", rhyme: "副词就是音量钮，怎么程度和时间；" },
    { no: 9, short: "被动", rhyme: "be加过分变被动，被字旗子举起来；" },
    { no: 10, short: "并列", rhyme: "but和and连车厢，两句话儿并排走；" },
    { no: 11, short: "there be", rhyme: "there be手指一指，那里有某物；" },
    { no: 12, short: "冠形名", rhyme: "冠词形容词名词，给东西穿好衣服；" }
  ];
  var ORDER = [6, 11, 4, 9, 7, 8, 5, 3, 10, 12, 2, 1];
  var TEST = {
    6: /\bwith\b/i,
    11: /there\s*be/i,
    4: /从句|宾语从句|表语从句|定语从句|状语从句|同位语从句/,
    9: /被动|被[\s的]|be\s*\+\s*过去分词/,
    7: /不定式|动词原形|to\s*\+\s*动|目的状语/,
    8: /副词|状语/,
    5: /后置定语|分词作定语|过去分词|现在分词|定语/,
    3: /系动词|表语/,
    10: /并列|and|but/,
    12: /冠词|名词/,
    2: /及物|不及物|谓语/
  };
  function classify(text) {
    var t = String(text || "");
    for (var i = 0; i < ORDER.length; i++) {
      var no = ORDER[i], re = TEST[no];
      if (re && re.test(t)) return no;
    }
    return 1;
  }
  function chip(no) {
    var L = LINES[no - 1];
    return '<span class="rhyme-chip" title="' + L.rhyme + '">口诀 ' + (no < 10 ? "0" + no : no) + " " + L.short + "</span>";
  }
  window.RHYME = { lines: LINES, classify: classify, chip: chip };
})();
