/* Sphere website languages — build-time static translation, independent of the app.
   Add a language: drop lang/<code>.js (window.SPHERE_STRINGS.<code> = {...}) and add a row here.
   English fills any missing line. No runtime backend, no user data sent anywhere. */
window.SPHERE_LANGS = [
 {code:"en",name:"English"},{code:"fr",name:"Français"},{code:"ar",name:"العربية",rtl:true},
 {code:"es",name:"Español"},{code:"de",name:"Deutsch"},{code:"pt",name:"Português"},
 {code:"it",name:"Italiano"},{code:"nl",name:"Nederlands"},{code:"pl",name:"Polski"},
 {code:"tr",name:"Türkçe"},{code:"ru",name:"Русский"},{code:"uk",name:"Українська"},
 {code:"hi",name:"हिन्दी"},{code:"id",name:"Bahasa Indonesia"},{code:"vi",name:"Tiếng Việt"},
 {code:"ja",name:"日本語"},{code:"ko",name:"한국어"},{code:"zh",name:"中文"},
 {code:"he",name:"עברית",rtl:true},{code:"fa",name:"فارسی",rtl:true},{code:"ur",name:"اردو",rtl:true}
];
window.SPHERE_LANG_NAMES = {}; window.SPHERE_RTL = {};
window.SPHERE_LANGS.forEach(function(l){ window.SPHERE_LANG_NAMES[l.code]=l.name; if(l.rtl) window.SPHERE_RTL[l.code]=true; });
/* Load a static language file once; cb(true) when strings are in, cb(false) on failure. */
window.SPHERE_LOAD_LANG = function(code, base, cb){
  if (window.SPHERE_STRINGS && window.SPHERE_STRINGS[code]) return cb(true);
  var s = document.createElement("script");
  s.src = base + code + ".js";
  s.onload = function(){ cb(!!(window.SPHERE_STRINGS && window.SPHERE_STRINGS[code])); };
  s.onerror = function(){ cb(false); };
  document.head.appendChild(s);
};
/* Build Languages menu items from the manifest into every .lang-menu. */
window.SPHERE_BUILD_MENU = function(onPick){
  document.querySelectorAll(".lang-menu").forEach(function(menu){
    var foot = menu.querySelector("[data-i18n='langMenuFoot']");
    menu.querySelectorAll("[data-menu-lang]").forEach(function(b){ b.remove(); });
    window.SPHERE_LANGS.forEach(function(l){
      var b = document.createElement("button");
      b.type = "button"; b.className = "lang-item";
      b.dataset.menuLang = l.code; b.dataset.langName = l.name;
      b.innerHTML = '<span class="tick" aria-hidden="true">✓</span>';
      b.appendChild(document.createTextNode(l.name));
      b.addEventListener("click", function(){ onPick(l.code, l.name); });
      if (foot) menu.insertBefore(b, foot); else menu.appendChild(b);
    });
  });
};
