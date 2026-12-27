/* Sphere home page — behaviour + language engine.
   One template, one English wording list; English fills any missing line.
   Wallet and friend-page logic lives on their own pages. */
var STRINGS = window.SPHERE_STRINGS;
var lang = "en";          /* language actually rendered: en | fr | ar */
var chosenLang = "en";    /* language picked in the menu, incl. fallback ones */
var LANG_NAMES = window.SPHERE_LANG_NAMES || {en:"English"};
var LANG_BASE = (document.currentScript && document.currentScript.src ? document.currentScript.src.replace(/[^/]+$/, "") : "assets/") + "lang/";
var capMode = "tap";       /* tap | rec */
var capPhase = "done";     /* recording | done */
var capTimer = null;
var frameLen = 1;          /* 0 brief, 1 standard, 2 detailed, 3 comprehensive */
var heroMini = "text";
var heroState = "minis";   /* minis | menu | framing | idle */
var heroTheme = "day";
var menuStatus = null;     /* settings | rec | scroll | close | null */
var sortConfirmed = false;

function t(key){
  var v = STRINGS[lang] ? STRINGS[lang][key] : undefined;
  if (v === undefined || v === null) v = STRINGS.en ? STRINGS.en[key] : undefined;
  return v;
}
function $(s){ return document.querySelector(s); }
function $$(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }

function renderCaptureStatus(){
  var box = $("#capStatus"), txt = $("#capStatusText");
  box.classList.toggle("recording", capMode === "rec" && capPhase === "recording");
  if (capMode === "tap") txt.textContent = t("statusTap");
  else txt.textContent = capPhase === "recording" ? t("statusRec") : t("statusSaved");
}
function setCaptureMode(mode){
  capMode = mode;
  $$(".mode").forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.mode === mode ? "true" : "false"); });
  clearTimeout(capTimer);
  var video = $("#rescueVideo");
  if (mode === "tap"){
    capPhase = "done";
    if (video){ video.dataset.userPaused = "1"; video.pause(); }
  } else {
    capPhase = "recording";
    if (video){ delete video.dataset.userPaused; playClip(video); }
    capTimer = setTimeout(function(){ capPhase = "done"; renderCaptureStatus(); }, 4000);
  }
  renderCaptureStatus();
}

function framePaste(){
  return t("frameMsgs")[frameLen] + "\n\n" + t("framePasteNote") + "\n\n--- Capture ---\n" + t("framePasteHead") + "\n\n" + t("captureBody");
}
function frameFade(el){
  var more = el.scrollHeight - el.scrollTop - el.clientHeight > 4;
  el.classList.toggle("fade-b", more);
}
function renderFraming(){
  var fp = $(".frame-paste-text"), fpMsg = fp.querySelector(".fp-msg");
  if (fpMsg){
    fpMsg.textContent = t("frameMsgs")[frameLen] + "\n\n";
    fp.querySelector(".fp-note").textContent = t("framePasteNote");
    fp.querySelector(".fp-capture").textContent = "\n\n--- Capture ---\n" + t("framePasteHead") + "\n\n" + t("captureBody");
  } else fp.textContent = framePaste();
  $$(".framing-card").forEach(function(card){
    var ta = card.querySelector(".frame-text");
    ta.textContent = t("frameMsgs")[frameLen];
    ta.scrollTop = 0;
    requestAnimationFrame(function(){ frameFade(ta); });
    card.classList.remove("open");
    card.classList.toggle("wide", frameLen > 1);
    ta.setAttribute("aria-label", t("msgLabel"));
    card.querySelector(".len-name").textContent = t("lenNames")[frameLen];
    card.querySelector(".pips").setAttribute("aria-label", t("lenNames")[frameLen]);
    card.querySelector(".shorter-btn").disabled = frameLen === 0;
    card.querySelector(".longer-btn").disabled = frameLen === 3;
    card.querySelector(".shorter-btn").setAttribute("aria-label", t("shorter"));
    card.querySelector(".longer-btn").setAttribute("aria-label", t("longer"));
    card.querySelector(".read-btn").setAttribute("aria-label", t("readAgain"));
    Array.prototype.forEach.call(card.querySelectorAll(".pips i"), function(d, i){
      d.className = i === frameLen ? "current" : (i < frameLen ? "done" : "");
    });
  });
}
var MINI_STATUS = {
  image:["statusImageLabel","statusImage"],
  text:["resultLabel","resultText"],
  open:["statusOpenLabel","statusOpen"],
  share:["statusShareLabel","statusShare"]
};
var MENU_STATUS = {
  settings:["menuSettingsLabel","menuSettingsText"],
  rec:["menuRecLabel","menuRecText"],
  scroll:["menuScrollLabel","menuScrollText"],
  close:["menuCloseLabel","menuCloseText"]
};
function renderHeroStatus(){
  var k;
  if (heroState === "menu") k = menuStatus ? MENU_STATUS[menuStatus] : ["menuStatusLabel","menuStatusText"];
  else if (heroState === "rescue") k = ["rescueStatusLabel","rescueStatusText"];
  else if (heroState === "idle" || heroState === "framing") k = ["menuCloseLabel","menuCloseText"];
  else k = MINI_STATUS[heroMini];
  $("#heroStatusLabel").textContent = t(k[0]);
  $("#heroStatusText").textContent = t(k[1]);
  var aria = {settings:"ariaSettings",capture:"ariaCapture",rec:"ariaRec",close:"ariaClose",scroll:"ariaScroll"};
  $$("[data-menu]").forEach(function(b){ b.setAttribute("aria-label", t(aria[b.dataset.menu])); });
  $$("[data-mini]").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.mini === heroMini ? "true" : "false");
  });
}

/* Framing variants: one invented capture per variant, with the Standard and
   the variant prompt from Sphere's own tests. Standard alone shows no pair. */
var VARIANTS = ["Stu","Dev","Per","Mgr"];
var variantPick = "Stu";
var variantExample = 0;
function renderVariants(){
  var demo = $("#variantDemo");
  $$("[data-variant]").forEach(function(b){
    var on = b.dataset.variant === variantPick;
    b.setAttribute("aria-pressed", on ? "true" : "false");
    b.querySelector(".vc-radio").classList.toggle("vc-sel", on);
  });
  demo.querySelector(".vd-cap").textContent = t("vdCaps")[variantExample];
  demo.querySelector(".vd-std").textContent = t("vdStds")[variantExample];
  demo.querySelector(".vd-name").textContent = t("vc" + VARIANTS[variantExample]);
  demo.querySelector(".vd-out").textContent = t("vdVars")[variantExample];
  demo.querySelector(".vd-var").hidden = variantPick === "Std";
}
$$("[data-variant]").forEach(function(b){
  b.addEventListener("click", function(){
    variantPick = b.dataset.variant;
    if (variantPick !== "Std") variantExample = VARIANTS.indexOf(variantPick);
    renderVariants();
  });
});

function renderSorting(){
  $("#sortStatus").textContent = sortConfirmed ? t("confirmed") : "";
  $("#confirmBtn").disabled = sortConfirmed;
}

function applyLang(next){
  lang = next;
  document.documentElement.lang = next;
  document.documentElement.dir = (window.SPHERE_RTL && window.SPHERE_RTL[next]) ? "rtl" : "ltr";
  document.title = "Sphere — " + t("h1a") + " " + t("h1b");
  $$("[data-i18n]").forEach(function(el){
    var v = t(el.dataset.i18n);
    if (typeof v === "string") el.textContent = v;
  });
  $$("[data-i18n-ph]").forEach(function(el){ el.placeholder = t(el.dataset.i18nPh); });
  $$("[data-i18n-aria]").forEach(function(el){ var a=t(el.dataset.i18nAria); if(typeof a==="string") el.setAttribute("aria-label",a); });
  $$("[data-i18n-alt]").forEach(function(el){ var a = t(el.dataset.i18nAlt); if (typeof a === "string") el.alt = a; });
  $$("[data-menu-lang]").forEach(function(b){
    b.classList.toggle("selected", b.dataset.menuLang === chosenLang);
  });
  var slv = document.getElementById("setLangValue");
  if (slv) slv.textContent = LANG_NAMES[chosenLang] || "English";
  $$(".lang-menu-btn").forEach(function(b){ b.setAttribute("aria-label", t("langMenuLabel")); });
  $$("[data-set-toggle]").forEach(function(b){ b.setAttribute("aria-label", t(b.dataset.setToggle)); });
  $$("[data-fallback-close]").forEach(function(b){ b.setAttribute("aria-label", t("closeLabel")); });
  $$("[data-clip-toggle]").forEach(function(b){ b.setAttribute("aria-label", t("playPause")); });
  $("#copiedMsg").classList.remove("show");
  $("#copiedText").textContent = "";
  $$("[data-join-msg]").forEach(function(m){ m.textContent = ""; m.className = "join-msg"; });
  renderCaptureStatus();
  renderFraming();
  renderVariants();
  renderSorting();
  renderHeroStatus();
}

function setLangMenu(btn, open){
  var anyOpen = false;
  $$(".lang-menu-wrap").forEach(function(w){
    var b = w.querySelector(".lang-menu-btn"), m = w.querySelector(".lang-menu");
    var on = open && b === btn;
    m.hidden = !on;
    m.classList.remove("flip-up");
    if (on){
      anyOpen = true;
      /* Keep the whole scrollable menu inside the viewport: flip above
         the button when opening downward would run off the bottom. */
      if (m.getBoundingClientRect().bottom > window.innerHeight - 8) m.classList.add("flip-up");
    }
    b.setAttribute("aria-expanded", on ? "true" : "false");
  });
  /* Lock page scroll while the menu is open so touch/wheel scrolling
     moves the language list, not the page behind it. */
  document.documentElement.classList.toggle("lang-menu-open", anyOpen);
}
function selectLanguage(code, name, remember){
  chosenLang = code;
  if (remember !== false){ try { window.localStorage.setItem("sphere-lang", code); } catch (e) {} }
  setLangMenu(null, false);
  window.SPHERE_LOAD_LANG(code, LANG_BASE, function(ok){
    if (chosenLang !== code) return;
    $$("[data-fallback-note]").forEach(function(n){ n.classList.remove("show"); });
    applyLang(ok ? code : "en");
    if (!ok) $$("[data-fallback-note]").forEach(function(n){
      n.querySelector("[data-fallback-title]").textContent = t("fallbackTitle").replace("{name}", name || code);
      n.querySelector("[data-fallback-body]").textContent = t("fallbackBody");
      n.classList.add("show");
    });
  });
}
  /* first visit: follow the browser's language (Arabic opens in Arabic,
   right-to-left); a remembered manual choice always wins */
window.SPHERE_BUILD_MENU(selectLanguage);
(function initLanguage(){
  var urlLang = null;
  try { urlLang = new URLSearchParams(window.location.search).get("lang"); } catch (e) {}
  if (urlLang && LANG_NAMES[String(urlLang).toLowerCase()]){
    selectLanguage(String(urlLang).toLowerCase(), LANG_NAMES[String(urlLang).toLowerCase()], false);
    return;
  }
  var stored = null;
  try { stored = window.localStorage.getItem("sphere-lang"); } catch (e) {}
  if (stored && LANG_NAMES[stored]){
    selectLanguage(stored, LANG_NAMES[stored], false);
    return;
  }
  var prefs = (navigator.languages && navigator.languages.length)
    ? navigator.languages : [navigator.language || "en"];
  for (var i = 0; i < prefs.length; i++){
    var code = String(prefs[i] || "").toLowerCase().split("-")[0];
    if (LANG_NAMES[code]){
      selectLanguage(code, LANG_NAMES[code], false);
      return;
    }
  }
  applyLang("en");
})();

$$(".lang-menu-btn").forEach(function(b){
  b.addEventListener("click", function(){
    var m = b.parentElement.querySelector(".lang-menu");
    setLangMenu(b, m.hidden);
  });
});
document.addEventListener("click", function(e){
  if (!e.target.closest(".lang-menu-wrap")) setLangMenu(null, false);
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape"){
    var openBtn = document.querySelector('.lang-menu-btn[aria-expanded="true"]');
    if (openBtn){ setLangMenu(null, false); openBtn.focus(); }
  }
});
$$("[data-fallback-close]").forEach(function(b){
  b.addEventListener("click", function(){
    $$("[data-fallback-note]").forEach(function(n){ n.classList.remove("show"); });
  });
});
$$(".mode").forEach(function(b){
  b.addEventListener("click", function(){ setCaptureMode(b.dataset.mode); });
});
$$(".shorter-btn").forEach(function(b){ b.addEventListener("click", function(){ if (frameLen > 0){ frameLen--; renderFraming(); } }); });
$$(".longer-btn").forEach(function(b){ b.addEventListener("click", function(){ if (frameLen < 3){ frameLen++; renderFraming(); } }); });
$$(".read-btn").forEach(function(btn){
  btn.addEventListener("click", function(){
    btn.disabled = true; btn.classList.add("spin");
    setTimeout(function(){ btn.disabled = false; btn.classList.remove("spin"); renderFraming(); }, 900);
  });
});
/* hero: 4 minis popup, sphere drop-down menu, framing card */
function setHeroState(state){
  heroState = state;
  if (state !== "menu") menuStatus = null;
  $("#fan").dataset.state = state;
  $("#heroSphere").setAttribute("aria-expanded", state === "menu" ? "true" : "false");
  document.querySelector(".hero-frame").classList.toggle("shown", state === "framing");
  document.querySelector(".hero-phone .screen").classList.toggle("framing-open", state === "framing");
  $("#captureBar").classList.toggle("shown", state === "rescue");
  document.querySelector(".hero-phone .screen").classList.toggle("rescue-open", state === "rescue");
  $("#heroChat").classList.toggle("fast", state === "rescue" && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches));
  renderHeroStatus();
}
$("#heroSphere").addEventListener("click", function(){
  setHeroState(heroState === "menu" ? "idle" : "menu");
});
$$("[data-mini]").forEach(function(b){
  b.addEventListener("click", function(){ heroMini = b.dataset.mini; renderHeroStatus(); });
});
$$("[data-menu]").forEach(function(b){
  b.addEventListener("click", function(){
    var act = b.dataset.menu;
    if (act === "capture"){ heroMini = "text"; setHeroState("minis"); return; }
    if (act === "close"){ setHeroState("idle"); return; }
    if (act === "settings"){
      menuStatus = act; renderHeroStatus();
      document.getElementById("settingsPhone").scrollIntoView({behavior:"smooth",block:"center"});
      return;
    }
    menuStatus = act;
    $("#menuRec").classList.toggle("recording", act === "rec");
    if (act === "scroll"){ setHeroState("rescue"); return; }
    renderHeroStatus();
  });
});
$$(".frame-text").forEach(function(el){
  el.addEventListener("scroll", function(){ frameFade(el); });
  function toggle(){ if (frameLen < 2) el.closest(".framing-card").classList.toggle("open"); }
  el.addEventListener("click", toggle);
  el.addEventListener("keydown", function(e){
    if (frameLen < 2 && (e.key === "Enter" || e.key === " ")){ e.preventDefault(); toggle(); }
  });
});
$$(".accept-copy").forEach(function(btn){
  btn.addEventListener("click", function(){
    var text = framePaste();
    function show(){
      $("#copiedText").textContent = t("copied");
      $("#copiedMsg").classList.add("show");
      var label = btn.querySelector("span");
      label.textContent = t("copiedShort");
      setTimeout(function(){ label.textContent = t("acceptCopy"); }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(show, show);
    } else { show(); }
  });
});
$("#confirmBtn").addEventListener("click", function(){
  sortConfirmed = true; renderSorting();
});
var JOIN_ENABLED=false; /* Join hidden: no destination yet. Set true + unhide forms to restore. */
$$("[data-join]").forEach(function(form){ if(!JOIN_ENABLED){form.hidden=true; return;}
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var input = form.querySelector("input[type=email]");
    var msg = form.parentElement.querySelector("[data-join-msg]") ||
              form.nextElementSibling;
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    msg.textContent = ok ? t("joinDone") : t("joinErr");
    msg.className = "join-msg " + (ok ? "ok" : "err");
    if (ok) input.value = "";
  });
});

/* actual Settings page */
$$("[data-set-theme]").forEach(function(b){
  b.addEventListener("click", function(){
    $$("[data-set-theme]").forEach(function(x){
      x.setAttribute("aria-pressed", x === b ? "true" : "false");
    });
    var night = b.dataset.setTheme === "night" || (b.dataset.setTheme === "phone" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    $("#settingsPhone").classList.toggle("night", night);
  });
});
function syncVariantsRow(){
  var ft = document.querySelector('[data-set-toggle="framingLabel"]');
  var row = document.getElementById("setVariants");
  if (ft && row) row.disabled = ft.getAttribute("aria-checked") !== "true";
}
$$("[data-set-toggle]").forEach(function(b){
  b.addEventListener("click", function(){
    b.setAttribute("aria-checked", b.getAttribute("aria-checked") === "true" ? "false" : "true");
    syncVariantsRow();
if(window.matchMedia){var mq=window.matchMedia("(prefers-color-scheme: dark)");var onMq=function(){var ph=document.querySelector('[data-set-theme="phone"]');if(ph&&ph.getAttribute("aria-pressed")==="true")ph.click();};if(mq.addEventListener)mq.addEventListener("change",onMq);}
  });
});
syncVariantsRow();
var variantsRow = document.getElementById("setVariants");
if (variantsRow) variantsRow.addEventListener("click", function(){
  document.getElementById("framingVariants").scrollIntoView({behavior:"smooth",block:"center"});
});
$("#setLanguages").addEventListener("click", function(){
  var band = document.getElementById("langBand");
  band.scrollIntoView({behavior:"smooth",block:"center"});
  setTimeout(function(){ setLangMenu(band.querySelector(".lang-menu-btn"), true); }, 450);
});
$$("[data-join-scroll]").forEach(function(b){
  b.addEventListener("click", function(){
    document.getElementById("joinPanel").scrollIntoView({behavior:"smooth",block:"center"});
  });
});
$("#setWallet").addEventListener("click", function(){ window.location.href = "wallet/"; });
$("#setOrganise").addEventListener("click", function(){
  document.getElementById("projects").scrollIntoView({behavior:"smooth"});
});
$("#setManage").addEventListener("click", function(){
  document.getElementById("cloud").scrollIntoView({behavior:"smooth"});
});

/* actual recordings: autoplay in view, tap to pause/play */
var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function playClip(video){
  if (!video || reducedMotion || video.dataset.userPaused) return;
  var pr = video.play();
  if (pr && pr.catch) pr.catch(function(){});
}
$$("[data-clip]").forEach(function(wrap){
  var video = wrap.querySelector("video");
  var toggle = wrap.querySelector("[data-clip-toggle]");
  if (!video) return;
  if (reducedMotion) video.controls = true;
  video.addEventListener("play", function(){ wrap.classList.remove("paused"); });
  video.addEventListener("pause", function(){ wrap.classList.add("paused"); });
  if (toggle) toggle.addEventListener("click", function(){
    if (video.paused){ delete video.dataset.userPaused; var pr = video.play(); if (pr && pr.catch) pr.catch(function(){}); }
    else { video.dataset.userPaused = "1"; video.pause(); }
  });
});
if ("IntersectionObserver" in window && !reducedMotion){
  var clipObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      var video = en.target.querySelector("video");
      if (!video) return;
      if (en.isIntersecting) playClip(video);
      else video.pause();
    });
  }, {threshold: 0.35});
  $$("[data-clip]").forEach(function(wrap){ clipObserver.observe(wrap); });
}
$$("[data-bar]").forEach(function(b){
  b.addEventListener("click", function(){
    heroMini = "text";
    setHeroState("minis");
  });
});

