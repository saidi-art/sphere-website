/* Sphere Wallet page — behaviour + language engine (one template).
   Card artwork: assets/cards.js (verbatim from the boards); card words
   translate with the site. Friend / gift-page logic lives on /g/<code>.
   Interim hand translation files until the Sphere Cloud endpoint lands. */
var STRINGS = window.SPHERE_STRINGS;
var lang = "en";          /* language actually rendered: en | fr | ar */
var chosenLang = "en";    /* language picked in the menu, incl. fallback ones */
var LANG_NAMES = window.SPHERE_LANG_NAMES || {en:"English"};
var LANG_BASE = (document.currentScript && document.currentScript.src ? document.currentScript.src.replace(/[^/]+$/, "") : "assets/") + "lang/";

var walletOpen = false;
var walletSlots = [];
var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* Wallet page wording: copied verbatim from the approved prototype.
   One English wording list; fr/ar interim until the translation endpoint. */
var WALLET_STRINGS = {
  en:{ w_title_page:"Sphere Wallet: five gifts, ready to give",
  w_eyebrow:"Wallet",
  w_title:"Five gifts, ready to give.",
  w_lead:"The first time you open the Wallet, your account gets five gift cards with SPHR codes — no refill. Each card gives one friend 30 days of Plus.",
  w_lead2:"No card needed. Nothing renews.",
  w_cta:"How it works",
  w_tap_open:"Tap the wallet to open it",
  w_tap_card:"Tap a card to see it up close",
  w_wallet_label:"Sphere Wallet with five gift cards",
  w_close:"Close",
  w_up_close:"This is the image your friend receives.",
  set_title:"Five cards. One set.",
  set_body:"Each card has its own design. You keep the set and give them one by one.",
  give_eyebrow:"Give a card",
  give_title:"Three taps to give.",
  give_1_t:"Open the Wallet",
  give_1_b:"In Sphere, open Settings → Gifts → Wallet. The five card edges show how many you have left.",
  give_2_t:"Pick a card",
  give_2_b:"Tap a card. It lifts out of the wallet.",
  give_3_t:"Share it",
  give_3_b:"Send it as an image to any chat. “Add my name” is drawn into the image only — never saved or sent.",
  give_note:"The code and link are printed on the card, and the share carries the link on its own, with no caption.",
  mock_wallet:"Wallet",
  mock_count:"5 cards to give",
  mock_addname:"Add my name",
  mock_share:"Share card",
  friend_eyebrow:"Your friend",
  friend_title:"What your friend does.",
  friend_1:"Opens the link on the card.",
  friend_2:"Gets Sphere from Google Play.",
  friend_3:"Signs in. The code is already filled in.",
  friend_4:"Taps Redeem. Plus starts for 30 days.",
  friend_note:"Plus ends by itself after 30 days. The gift covers Plus, not the price of Sphere on Google Play.",
  given_eyebrow:"After",
  given_title:"You see that it was given. Not who.",
  given_body:"When your friend redeems a card, it shows GIVEN · date and the code is struck through. You see only that it was given, and when — nothing about your friend.",
  given_date:"12 JAN",
  rules_title:"Good to know",
  rule_once:"Each card works once. If a friend cannot redeem it, the card stays unused and can be passed on.",
  rule_self:"You cannot redeem your own card.",
  rule_who:"Any account without paid Plus that has not had a gift can redeem. One gift per account.",
  rule_expire:"A card you never give is quietly replaced in the same slot after 12 months — that is not a refill. A given card is never replaced.",
  rule_refill:"There is no refill. When all five cards are given, your Wallet says so.",
  rule_play:"These codes are Sphere's own. They are not Google Play codes.",
  priv_title:"Your privacy",
  priv_name:"“Add my name” is drawn into the shared image only — never saved or sent. The share carries the link alone, with no caption.",
  priv_seen:"You only see “given” and the date — nothing about your friend.",
  priv_delete:"Deleting your account deletes all of its Wallet codes. A friend's running Plus is unaffected.",
  priv_link:"Read the privacy policy",
  have_title:"Have a code?",
  have_body:"Type it here — dashes, case and spaces do not matter. SPHR7K2Q9M works too.",
  have_go:"Continue",
  have_bad:"This does not look like a Sphere code. Check it and try again.",
  have_label:"Gift code",
  card_given:"GIVEN · {date}",
  card_alt:"Gift card {n} of 5, {design}. It gives a friend 30 days of Plus.",
  card_n:"{n} OF 5" },
  fr:{ w_title_page:"Portefeuille Sphere : cinq cadeaux, prêts à offrir",
  w_eyebrow:"Portefeuille",
  w_title:"Cinq cadeaux, prêts à offrir.",
  w_lead:"La première fois que vous ouvrez le Portefeuille, votre compte reçoit cinq cartes cadeaux avec des codes SPHR — sans recharge. Chaque carte offre à un ami 30 jours de Plus.",
  w_lead2:"Aucune carte requise. Rien ne se renouvelle.",
  w_cta:"Comment ça marche",
  w_tap_open:"Touchez le portefeuille pour l'ouvrir",
  w_tap_card:"Touchez une carte pour la voir de près",
  w_wallet_label:"Portefeuille Sphere avec cinq cartes cadeaux",
  w_close:"Fermer",
  w_up_close:"C'est l'image que votre ami reçoit.",
  set_title:"Cinq cartes. Un jeu.",
  set_body:"Chaque carte a son propre motif. Vous gardez le jeu et vous les offrez une par une.",
  give_eyebrow:"Offrir une carte",
  give_title:"Trois touches pour offrir.",
  give_1_t:"Ouvrez le Portefeuille",
  give_1_b:"Dans Sphere, ouvrez Réglages → Cadeaux → Portefeuille. Les cinq bords de cartes montrent combien il vous en reste.",
  give_2_t:"Choisissez une carte",
  give_2_b:"Touchez une carte. Elle sort du portefeuille.",
  give_3_t:"Partagez-la",
  give_3_b:"Envoyez-la en image dans n'importe quelle discussion. « Ajouter mon nom » est dessiné dans l'image seulement — jamais enregistré ni envoyé.",
  give_note:"Le code et le lien sont imprimés sur la carte, et le partage emporte le lien seul, sans légende.",
  mock_wallet:"Portefeuille",
  mock_count:"5 cartes à offrir",
  mock_addname:"Ajouter mon nom",
  mock_share:"Partager la carte",
  friend_eyebrow:"Votre ami",
  friend_title:"Ce que fait votre ami.",
  friend_1:"Il ouvre le lien sur la carte.",
  friend_2:"Il obtient Sphere sur Google Play.",
  friend_3:"Il se connecte. Le code est déjà rempli.",
  friend_4:"Il touche Utiliser. Plus commence pour 30 jours.",
  friend_note:"Plus se termine tout seul après 30 jours. Le cadeau couvre Plus, pas le prix de Sphere sur Google Play.",
  given_eyebrow:"Après",
  given_title:"Vous voyez qu'elle a été donnée. Pas à qui.",
  given_body:"Quand votre ami utilise une carte, elle affiche DONNÉE · date et le code est barré. Vous voyez seulement qu'elle a été donnée, et quand — rien sur votre ami.",
  given_date:"12 JANV.",
  rules_title:"Bon à savoir",
  rule_once:"Chaque carte ne fonctionne qu'une fois. Si un ami ne peut pas l'utiliser, la carte reste inutilisée et peut être transmise.",
  rule_self:"Vous ne pouvez pas utiliser votre propre carte.",
  rule_who:"Tout compte sans Plus payant qui n'a pas encore reçu de cadeau peut l'utiliser. Un cadeau par compte.",
  rule_expire:"Une carte que vous ne donnez jamais est discrètement remplacée dans le même emplacement après 12 mois — ce n'est pas une recharge. Une carte donnée n'est jamais remplacée.",
  rule_refill:"Il n'y a pas de recharge. Quand les cinq cartes sont données, votre Portefeuille le dit.",
  rule_play:"Ces codes sont ceux de Sphere. Ce ne sont pas des codes Google Play.",
  priv_title:"Votre vie privée",
  priv_name:"« Ajouter mon nom » est dessiné dans l'image partagée seulement — jamais enregistré ni envoyé. Le partage emporte le lien seul, sans légende.",
  priv_seen:"Vous voyez seulement « donnée » et la date — rien sur votre ami.",
  priv_delete:"Supprimer votre compte supprime tous ses codes de Portefeuille. Le Plus en cours d'un ami n'est pas affecté.",
  priv_link:"Lire la politique de confidentialité",
  have_title:"Vous avez un code ?",
  have_body:"Saisissez-le ici — tirets, casse et espaces ne comptent pas. SPHR7K2Q9M fonctionne aussi.",
  have_go:"Continuer",
  have_bad:"Cela ne ressemble pas à un code Sphere. Vérifiez-le et réessayez.",
  have_label:"Code cadeau",
  card_given:"DONNÉE · {date}",
  card_alt:"Carte cadeau {n} sur 5, {design}. Elle offre à un ami 30 jours de Plus.",
  card_n:"{n} SUR 5" },
  ar:{ w_title_page:"محفظة Sphere: خمس هدايا، جاهزة للإهداء",
  w_eyebrow:"المحفظة",
  w_title:"خمس هدايا، جاهزة للإهداء.",
  w_lead:"في أول مرة تفتح فيها المحفظة، يحصل حسابك على خمس بطاقات هدايا برموز SPHR — دون إعادة تعبئة. كل بطاقة تمنح صديقًا واحدًا 30 يومًا من Plus.",
  w_lead2:"لا حاجة إلى بطاقة. ولا شيء يُجدَّد.",
  w_cta:"كيف يعمل",
  w_tap_open:"انقر على المحفظة لفتحها",
  w_tap_card:"انقر على بطاقة لرؤيتها عن قرب",
  w_wallet_label:"محفظة Sphere فيها خمس بطاقات هدايا",
  w_close:"إغلاق",
  w_up_close:"هذه هي الصورة التي يتلقاها صديقك.",
  set_title:"خمس بطاقات. مجموعة واحدة.",
  set_body:"لكل بطاقة تصميمها الخاص. تحتفظ بالمجموعة وتهديها واحدة تلو الأخرى.",
  give_eyebrow:"أهدِ بطاقة",
  give_title:"ثلاث نقرات للإهداء.",
  give_1_t:"افتح المحفظة",
  give_1_b:"في Sphere، افتح الإعدادات ← الهدايا ← المحفظة. وتُظهر حواف البطاقات الخمس عدد ما تبقّى لديك.",
  give_2_t:"اختر بطاقة",
  give_2_b:"انقر على بطاقة. فتخرج من المحفظة.",
  give_3_t:"شاركها",
  give_3_b:"أرسلها صورةً إلى أي محادثة. يُرسم «إضافة اسمي» داخل الصورة فقط — ولا يُحفظ ولا يُرسل أبدًا.",
  give_note:"الرمز والرابط مطبوعان على البطاقة، والمشاركة تحمل الرابط وحده دون أي تعليق.",
  mock_wallet:"المحفظة",
  mock_count:"5 بطاقات للإهداء",
  mock_addname:"إضافة اسمي",
  mock_share:"مشاركة البطاقة",
  friend_eyebrow:"صديقك",
  friend_title:"ما الذي يفعله صديقك.",
  friend_1:"يفتح الرابط الموجود على البطاقة.",
  friend_2:"يحصل على Sphere من Google Play.",
  friend_3:"يسجّل الدخول. والرمز مملوء مسبقًا.",
  friend_4:"ينقر على استرداد. فيبدأ Plus لمدة 30 يومًا.",
  friend_note:"ينتهي Plus وحده بعد 30 يومًا. تشمل الهدية Plus، ولا تشمل سعر Sphere على Google Play.",
  given_eyebrow:"بعد ذلك",
  given_title:"ترى أنها أُهديت. لا ترى لمن.",
  given_body:"عندما يسترد صديقك بطاقة، تظهر عليها «أُهديت · التاريخ» ويُشطب الرمز. ترى فقط أنها أُهديت ومتى — ولا شيء عن صديقك.",
  given_date:"12 يناير",
  rules_title:"من الجيد أن تعرف",
  rule_once:"كل بطاقة تعمل مرة واحدة. إذا لم يستطع صديق استردادها، تبقى البطاقة غير مستخدمة ويمكن تمريرها لغيره.",
  rule_self:"لا يمكنك استرداد بطاقتك الخاصة.",
  rule_who:"أي حساب ليس لديه Plus مدفوع ولم يحصل على هدية من قبل يستطيع الاسترداد. هدية واحدة لكل حساب.",
  rule_expire:"البطاقة التي لا تُهديها أبدًا تُستبدل بهدوء في الموضع نفسه بعد 12 شهرًا — وليس ذلك إعادة تعبئة. والبطاقة المُهداة لا تُستبدل أبدًا.",
  rule_refill:"لا توجد إعادة تعبئة. عندما تُهدى البطاقات الخمس كلها، تقول محفظتك ذلك.",
  rule_play:"هذه الرموز خاصة بـ Sphere. وليست رموز Google Play.",
  priv_title:"خصوصيتك",
  priv_name:"يُرسم «إضافة اسمي» داخل الصورة المشتركة فقط — ولا يُحفظ ولا يُرسل أبدًا. والمشاركة تحمل الرابط وحده دون أي تعليق.",
  priv_seen:"ترى فقط «أُهديت» والتاريخ — ولا شيء عن صديقك.",
  priv_delete:"حذف حسابك يحذف كل رموز محفظته. ولا يتأثر Plus الجاري لدى صديقك.",
  priv_link:"اقرأ سياسة الخصوصية",
  have_title:"لديك رمز؟",
  have_body:"اكتبه هنا — لا تهم الشرطات ولا حالة الأحرف ولا المسافات. وSPHR7K2Q9M يعمل أيضًا.",
  have_go:"متابعة",
  have_bad:"هذا لا يبدو رمز Sphere. تحقق منه وحاول مجددًا.",
  have_label:"رمز الهدية",
  card_given:"أُهديت · {date}",
  card_alt:"بطاقة هدية {n} من 5، {design}. تمنح صديقًا 30 يومًا من Plus.",
  card_n:"{n} من 5" }
};
(function mergeWalletStrings(){
  var S = window.SPHERE_STRINGS;
  ["en","fr","ar"].forEach(function(l){
    if (!S[l]) S[l] = {};
    for (var k in WALLET_STRINGS[l]) S[l][k] = WALLET_STRINGS[l][k];
  });
})();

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

function renderFraming(){
  $$(".framing-card").forEach(function(card){
    var ta = card.querySelector(".frame-text");
    ta.value = t("frameMsgs")[frameLen];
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

function renderSorting(){
  $("#sortStatus").textContent = sortConfirmed ? t("confirmed") : "";
  $("#confirmBtn").disabled = sortConfirmed;
  $("#autoSwitch").setAttribute("aria-checked", autoOn ? "true" : "false");
  if (autoOn && !sortConfirmed) $("#sortStatus").textContent = t("autoOn");
}


var GIFT_CFG = { prefix:"SPHR", alphabet:"ABCDEFGHJKMNPQRSTUVWXYZ23456789" };
function normalizeGiftCode(raw){
  if (!raw) return null;
  var s = String(raw).toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (s.indexOf(GIFT_CFG.prefix) !== 0) s = GIFT_CFG.prefix + s;
  var re = new RegExp("^" + GIFT_CFG.prefix + "([" + GIFT_CFG.alphabet + "]{3})([" + GIFT_CFG.alphabet + "]{3})$");
  var m = s.match(re);
  return m ? GIFT_CFG.prefix + "-" + m[1] + "-" + m[2] : null;
}

var WDESIGNS = ["Emerald","Brass","Dawn","Lagoon","Dusk"];

var WALLET_CODES = ["SPHR-7K2-Q9M","SPHR-M4T-D8R","SPHR-H9W-X3C","SPHR-3BN-E7K","SPHR-Q8V-A5P"];

var WICONS = {
  wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/><path d="M6 6l9-2.5 2 2.5"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
  download:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  person:'<circle cx="12" cy="8" r="4"/><path d="M4 20.5c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  gift:'<rect x="3.5" y="9" width="17" height="11.5" rx="2"/><path d="M3.5 13h17M12 9v11.5"/><path d="M12 9c-1.5-3.5-6-4-6-1.5S9 9 12 9zM12 9c1.5-3.5 6-4 6-1.5S15 9 12 9z"/>',
  once:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5l3 2"/>',
  self:'<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
  plus:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
  cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  stack:'<rect x="6" y="3" width="12" height="9" rx="2"/><rect x="4" y="7" width="16" height="9" rx="2"/><rect x="2.5" y="11" width="19" height="10" rx="2.5"/>',
  shield:'<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/>',
  eye:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  open:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".6" fill="currentColor"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'
};
function wIcon(n){
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + WICONS[n] + "</svg>";
}

function makeWalletCard(design, opts){
  opts = opts || {};
  var d = document.createElement("div");
  d.innerHTML = window.SPHERE_CARDS[design];
  var c = d.firstElementChild;
  c.classList.add("card");
  var n = WDESIGNS.indexOf(design) + 1;
  c.setAttribute("role", "img");
  c.setAttribute("aria-label", t("card_alt").replace("{n}", n).replace("{design}", t("design_" + design)));
  /* card words translate with the page */
  Array.prototype.forEach.call(c.querySelectorAll("[data-s]"), function(el){
    var v = t(el.dataset.s);
    if (typeof v === "string") el.textContent = v.replace("{n}", el.dataset.n || n);
  });
  if (opts.code){ var k = c.querySelector(".wc-code"); if (k) k.textContent = opts.code; }
  if (opts.plain){
    var nn = c.querySelector('[data-s="card_n"]');
    if (nn && nn.parentElement) nn.parentElement.remove();
  }
  if (opts.given){
    var gk = c.querySelector(".wc-code");
    if (gk) gk.classList.add("given");
    var seal = document.createElement("div");
    seal.className = "seal";
    seal.textContent = t("card_given").replace("{date}", opts.given);
    var m = gk ? (gk.getAttribute("style") || "").match(/inset 0 0 0 1px (#[0-9A-Fa-f]{6})/) : null;
    seal.style.color = m ? m[1] : "";
    c.appendChild(seal);
  }
  return c;
}

function layoutWallet(){
  walletSlots.forEach(function(s, i){
    /* closed: each pocket shows a 48px strip, last card ~54% visible
       above the holder front; open: cards lift clear of the pockets */
    var y = walletOpen ? -176 + i * 46 : i * 48;
    var r = walletOpen ? (i - 2) * 1.6 : 0;
    s.style.transitionDelay = (walletOpen && !reducedMotion) ? ((4 - i) * 40) + "ms" : "0ms";
    s.style.transform = "translateY(" + y + "px) rotate(" + r + "deg)";
    s.tabIndex = walletOpen ? 0 : -1;
  });
  var stage = $("#wstage");
  stage.parentElement.classList.toggle("open", walletOpen);
  stage.setAttribute("aria-expanded", walletOpen ? "true" : "false");
  stage.setAttribute("aria-label", t("w_wallet_label"));
  $("#whint").textContent = t(walletOpen ? "w_tap_card" : "w_tap_open");
}

function setWalletOpen(v){
  var stage = $("#wstage");
  if (reducedMotion){
    stage.style.transition = "opacity .15s"; stage.style.opacity = "0";
    setTimeout(function(){ walletOpen = v; layoutWallet(); stage.style.opacity = "1"; }, 150);
  } else { walletOpen = v; layoutWallet(); }
}

function buildWalletCards(){
  var stage = $("#wstage"), wcase = stage.querySelector(".wholder-front");
  walletSlots.forEach(function(s){ s.remove(); });
  walletSlots = WDESIGNS.map(function(design, i){
    var b = document.createElement("button");
    b.className = "slot"; b.type = "button"; b.tabIndex = -1;
    b.setAttribute("aria-label", t("card_alt").replace("{n}", i + 1).replace("{design}", t("design_" + design)));
    b.appendChild(makeWalletCard(design, {code: WALLET_CODES[i]}));
    b.style.zIndex = i * 2 + 1; /* pocket lips sit between the cards */
    stage.insertBefore(b, wcase);
    return b;
  });
  layoutWallet();
  var set = $("#wset"); set.innerHTML = "";
  WDESIGNS.forEach(function(design, i){
    var f = document.createElement("figure");
    var mini = document.createElement("div"); mini.className = "mini-card";
    mini.appendChild(makeWalletCard(design, {code: WALLET_CODES[i]}));
    var cap = document.createElement("figcaption");
    cap.textContent = t("design_" + design);
    f.appendChild(mini); f.appendChild(cap); set.appendChild(f);
  });
  var art2 = $("#wart2"); art2.innerHTML = "";
  var lift = document.createElement("div");
  lift.style.cssText = "transform:scale(.42) rotate(-4deg);transform-origin:50% 50%;position:absolute;top:-40px";
  lift.appendChild(makeWalletCard("Dawn", {code: WALLET_CODES[2]}));
  art2.appendChild(lift);
  var given = $("#givenCard"); given.innerHTML = "";
  given.appendChild(makeWalletCard("Lagoon", {code: WALLET_CODES[3], given: t("given_date")}));
  $("#walletCodeErr").textContent = "";
  $("#walletCodeIn").setAttribute("aria-label", t("have_label"));
}

function pickWalletCard(i){
  var ovCard = $("#ovCard");
  ovCard.innerHTML = "";
  ovCard.appendChild(makeWalletCard(WDESIGNS[i], {code: WALLET_CODES[i]}));
  var ov = $("#cardOv");
  ov.hidden = false;
  requestAnimationFrame(function(){ ov.classList.add("on"); $("#ovClose").focus(); });
}
function closeCardOv(){
  var ov = $("#cardOv");
  ov.classList.remove("on");
  ov.hidden = true;
  $("#wstage").focus();
}

function applyLang(next){
  lang = next;
  document.documentElement.lang = next;
  document.documentElement.dir = (window.SPHERE_RTL && window.SPHERE_RTL[next]) ? "rtl" : "ltr";
  document.title = t("w_title_page");
  $$("[data-i18n]").forEach(function(el){
    var v = t(el.dataset.i18n);
    if (typeof v === "string") el.textContent = v;
  });
  $$("[data-i18n-ph]").forEach(function(el){ el.placeholder = t(el.dataset.i18nPh); });
  $$("[data-menu-lang]").forEach(function(b){
    b.classList.toggle("selected", b.dataset.menuLang === chosenLang);
  });
  $$(".lang-menu-btn").forEach(function(b){ b.setAttribute("aria-label", t("langMenuLabel")); });
  $$("[data-fallback-close]").forEach(function(b){ b.setAttribute("aria-label", t("closeLabel")); });
  buildWalletCards();
}

function wireCodeForm(formId, inputId, errId){
  var form = document.getElementById(formId), inp = document.getElementById(inputId),
      err = document.getElementById(errId);
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var c = normalizeGiftCode(inp.value);
    if (!c){
      err.textContent = t("have_bad");
      inp.setAttribute("aria-invalid", "true");
      inp.focus();
      return;
    }
    err.textContent = "";
    inp.removeAttribute("aria-invalid");
    window.location.href = "../g/" + encodeURIComponent(c);
  });
}

/* wallet wiring */
$$("[data-wicon]").forEach(function(el){ el.innerHTML = wIcon(el.dataset.wicon); });
$("#wstage").addEventListener("click", function(e){
  var s = e.target.closest(".slot");
  if (walletOpen && s) pickWalletCard(walletSlots.indexOf(s));
  else setWalletOpen(!walletOpen);
});
$("#wstage").addEventListener("keydown", function(e){
  if ((e.key === "Enter" || e.key === " ") && e.target === $("#wstage")){
    e.preventDefault(); setWalletOpen(!walletOpen);
  }
});
$("#ovClose").addEventListener("click", closeCardOv);
$("#cardOv").addEventListener("click", function(e){ if (e.target === $("#cardOv")) closeCardOv(); });
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && $("#cardOv").classList.contains("on")) closeCardOv();
});
wireCodeForm("walletCodeForm", "walletCodeIn", "walletCodeErr");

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

