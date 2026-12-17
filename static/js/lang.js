/* EN / 한국어 switch for the whole site.
   Each text is written twice (data-lang="en" / data-lang="ko") and CSS shows the one
   matching <html lang>. Loaded in <head> so the language is set before the page paints.
   Order: ?lang=en|ko in the URL > the visitor's last choice > browser language. */
(function () {
  var KEY = "merit_lang";

  function store(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var fromUrl = (location.search.match(/[?&]lang=(en|ko)\b/) || [])[1];
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var lang = fromUrl || saved || ((navigator.language || "").toLowerCase().indexOf("ko") === 0 ? "ko" : "en");
  if (fromUrl) store(fromUrl);
  document.documentElement.lang = lang;

  // the EN / KR buttons live in header.html, which is loaded later, so listen on the document
  document.addEventListener("click", function (e) {
    var button = e.target.closest && e.target.closest("[data-set-lang]");
    if (!button) return;
    var next = button.getAttribute("data-set-lang");
    document.documentElement.lang = next;
    store(next);
  });
})();
