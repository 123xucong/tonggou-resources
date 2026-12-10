/* 同构四六级 · 试卷结构分析（小朋友版）
   讲解视角切换：小朋友 / 考试。 */

(function () {
  "use strict";

  var body = document.body;
  var btn = document.getElementById("voiceSwitch");
  var st = document.getElementById("voiceState");

  function sync() {
    var kid = body.classList.contains("kid-mode");
    if (btn) btn.setAttribute("aria-pressed", kid ? "true" : "false");
    if (st) st.textContent = kid ? "小朋友" : "考试";
  }

  if (btn) {
    btn.addEventListener("click", function () {
      body.classList.toggle("kid-mode");
      sync();
    });
  }

  sync();
})();
