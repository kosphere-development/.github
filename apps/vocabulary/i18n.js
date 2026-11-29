/*
 * Tiny UA/EN switcher.
 * The page is written in Ukrainian. Each page sets window.I18N_EN = { "<Ukrainian text>": "<English text>" }
 * before loading this script. Text nodes and alt / aria-label / title attributes whose (whitespace-normalised)
 * Ukrainian text is in the dictionary are swapped. Language: ?lang=en|uk, then the saved choice, then Ukrainian.
 */
(function () {
  var EN = window.I18N_EN || {};
  var root = document.documentElement;
  var norm = function (s) { return s.replace(/\s+/g, " ").trim(); };
  var ATTRS = ["alt", "aria-label", "title"];

  var texts = [];   // { node, orig }
  var attrs = [];   // { el, name, orig }
  var docTitle = document.title;

  function collect() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === "SCRIPT" || p === "STYLE") return NodeFilter.FILTER_REJECT;
        return norm(n.nodeValue) in EN ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var n;
    while ((n = walker.nextNode())) texts.push({ node: n, orig: n.nodeValue });
    document.querySelectorAll("[" + ATTRS.join("],[") + "]").forEach(function (el) {
      ATTRS.forEach(function (a) {
        var v = el.getAttribute(a);
        if (v && norm(v) in EN) attrs.push({ el: el, name: a, orig: v });
      });
    });
  }

  function swap(orig, en) {
    var lead = orig.match(/^\s*/)[0], trail = orig.match(/\s*$/)[0];
    return en ? lead + EN[norm(orig)] + trail : orig;
  }

  var btn;
  function apply(lang) {
    var en = lang === "en";
    texts.forEach(function (t) { t.node.nodeValue = swap(t.orig, en); });
    attrs.forEach(function (a) { a.el.setAttribute(a.name, en ? EN[norm(a.orig)] : a.orig); });
    document.title = en && EN[norm(docTitle)] ? EN[norm(docTitle)] : docTitle;
    root.lang = en ? "en" : "uk";
    if (btn) {
      btn.textContent = en ? "UA" : "EN";
      btn.setAttribute("aria-label", en ? "Українською" : "Switch to English");
    }
  }

  function initial() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "uk") return q;
    try { var s = localStorage.getItem("ks-lang"); if (s === "en" || s === "uk") return s; } catch (e) {}
    return "uk";
  }

  collect();
  var theme = document.getElementById("themeBtn");
  if (theme) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-btn lang-btn";
    btn.style.cssText = "width:auto;padding:0 11px;font-size:13px;font-weight:700;letter-spacing:.02em";
    theme.parentNode.insertBefore(btn, theme);
    btn.addEventListener("click", function () {
      var next = root.lang === "en" ? "uk" : "en";
      apply(next);
      try { localStorage.setItem("ks-lang", next); } catch (e) {}
    });
  }
  apply(initial());
})();
