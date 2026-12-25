/* Sphere's colour of the day, for the website.
   Same formula as the app (SphereShade in capture/Sphere.kt, 0.11.7): hue = day of year x 137.50776405, in OKLCH.
   Load in <head>, before the stylesheets, with no async or defer, so the page never flashes another colour.
   For testing, add ?day=1 to ?day=365 to any page address. */
(function () {
  var RAD = Math.PI / 180;
  function linear(l, c, h) {
    var a = c * Math.cos(h * RAD), b = c * Math.sin(h * RAD);
    var x = Math.pow(l + 0.3963377774 * a + 0.2158037573 * b, 3);
    var y = Math.pow(l - 0.1055613458 * a - 0.0638541728 * b, 3);
    var z = Math.pow(l - 0.0894841775 * a - 1.291485548 * b, 3);
    return [4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z,
            -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z,
            -0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z];
  }
  function fits(v) { return v.every(function (n) { return n >= -1e-4 && n <= 1.0001; }); }
  function chroma(l, c, h) {
    if (fits(linear(l, c, h))) return c;
    var lo = 0, hi = c;
    for (var i = 0; i < 20; i++) { var m = (lo + hi) / 2; if (fits(linear(l, m, h))) lo = m; else hi = m; }
    return lo;
  }
  function hex2(n) { return ("0" + n.toString(16)).slice(-2); }
  function oklch(l, c, h) {
    h = ((h % 360) + 360) % 360;
    return "#" + linear(l, chroma(l, c, h), h).map(function (n) {
      n = Math.min(1, Math.max(0, n));
      n = n <= 0.0031308 ? 12.92 * n : 1.055 * Math.pow(n, 1 / 2.4) - 0.055;
      return hex2(Math.round(n * 255));
    }).join("");
  }
  function colours(day) {
    day = Math.min(365, Math.max(1, day));
    var h = (day * 137.50776405) % 360, opposite = h + 180;
    var l = 0.72 + (h > 70 && h < 125 ? 0.06 : 0) + 0.015 * ((day * 0.7548776662) % 1) - 0.0075;
    var c = 0.17 + 0.012 * ((day * 0.569840291) % 1);
    var shadowHue = h + (((265 - h + 540) % 360) - 180) * 0.08;
    var body = oklch(l, c, h);
    var set = {
      "--day-light": oklch(Math.min(0.95, l + 0.15), 0.10, h),
      "--day-body": body,
      "--day-shadow": oklch(l - 0.20, 0.15, shadowHue),
      "--day-soft": "#" + [1, 3, 5].map(function (i) { return hex2((parseInt(body.substr(i, 2), 16) + 255) >> 1); }).join(""),
      "--day-text": oklch(0.53, 0.13, h),      /* the app uses 0.55 on white; 0.53 also passes 4.5:1 on the page colour, every day */
      "--day-initial": oklch(0.36, 0.11, h),
      "--day-mini-light": oklch(0.97, 0.03, opposite),
      "--day-mini-body": oklch(0.82, 0.11, opposite),
      "--day-mini-shadow": oklch(0.67, 0.11, opposite)
    };
    /* the larger tools in the sphere menu sit at fixed offsets from the day's hue */
    [["rescue", 120], ["rec", 300], ["scroll", 240]].forEach(function (t) {
      set["--day-" + t[0] + "-light"] = oklch(0.96, 0.04, h + t[1]);
      set["--day-" + t[0] + "-body"] = oklch(0.80, 0.13, h + t[1]);
      set["--day-" + t[0] + "-shadow"] = oklch(0.65, 0.13, h + t[1]);
    });
    return set;
  }
  function today() {
    var n = new Date();
    return Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(n.getFullYear(), 0, 0)) / 864e5);
  }
  var asked = parseInt((/[?&]day=(\d{1,3})\b/.exec(location.search) || [])[1], 10);
  var set = colours(asked || today());
  for (var name in set) document.documentElement.style.setProperty(name, set[name]);

  /* The phone demos and the Wallet page start in the theme of the visitor's device. */
  var dark = window.matchMedia("(prefers-color-scheme: dark)");
  function demos() {
    var hero = document.getElementById("heroPhone"), wallet = document.getElementById("walletView");
    if (hero) hero.classList.toggle("night", dark.matches);
    if (wallet) wallet.classList.toggle("night", dark.matches);
    var pill = document.querySelector('[data-set-theme="phone"]'); /* Settings demo: Phone follows device */
    if (pill) pill.click();
  }
  window.addEventListener("load", demos);
  if (dark.addEventListener) dark.addEventListener("change", demos);
})();
