import { importShared as I, __tla as __tla_0 } from "./__federation_fn_import-CuGCVdWG.js";
import { r as cl } from "./index-CYS_L9sf.js";
import { _ as u, a as dl } from "./hoist-non-react-statics.cjs-3wE6KoJ0.js";
import { m as ul, g as pl, s as qs, r as fl, u as ml, i as hl, c as gl, T as Ys, a as Br, k as vo, __tla as __tla_1 } from "./emotion-react.browser.esm-D2oWFWSv.js";
import { a as K, _ as Xs } from "./inheritsLoose-G6YR9G09.js";
import { a as Pt } from "./_commonjsHelpers-C932wzq6.js";
let zv, i;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })(),
  (() => {
    try {
      return __tla_1;
    } catch {
    }
  })()
]).then(async () => {
  var Zs = {
    exports: {}
  }, Lo = {};
  var bl = cl, Js = 60103;
  Lo.Fragment = 60107;
  if (typeof Symbol == "function" && Symbol.for) {
    var va = Symbol.for;
    Js = va("react.element"), Lo.Fragment = va("react.fragment");
  }
  var vl = bl.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, xl = Object.prototype.hasOwnProperty, yl = {
    key: true,
    ref: true,
    __self: true,
    __source: true
  };
  function Qs(e, t, o) {
    var n, r = {}, a = null, s = null;
    o !== void 0 && (a = "" + o), t.key !== void 0 && (a = "" + t.key), t.ref !== void 0 && (s = t.ref);
    for (n in t) xl.call(t, n) && !yl.hasOwnProperty(n) && (r[n] = t[n]);
    if (e && e.defaultProps) for (n in t = e.defaultProps, t) r[n] === void 0 && (r[n] = t[n]);
    return {
      $$typeof: Js,
      type: e,
      key: a,
      ref: s,
      props: r,
      _owner: vl.current
    };
  }
  Lo.jsx = Qs;
  Lo.jsxs = Qs;
  Zs.exports = Lo;
  let Cl, Sl;
  i = Zs.exports;
  Cl = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/;
  Sl = ul(function(e) {
    return Cl.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91;
  });
  const { withEmotionCache: Rl, ThemeContext: $l } = await I("@emotion/react"), So = await I("react");
  var kl = Sl, wl = function(t) {
    return t !== "theme";
  }, xa = function(t) {
    return typeof t == "string" && t.charCodeAt(0) > 96 ? kl : wl;
  }, ya = function(t, o, n) {
    var r;
    if (o) {
      var a = o.shouldForwardProp;
      r = t.__emotion_forwardProp && a ? function(s) {
        return t.__emotion_forwardProp(s) && a(s);
      } : a;
    }
    return typeof r != "function" && n && (r = t.__emotion_forwardProp), r;
  }, Pl = function(t) {
    var o = t.cache, n = t.serialized, r = t.isStringTag;
    return fl(o, n, r), ml(function() {
      return hl(o, n, r);
    }), null;
  }, El = function e(t, o) {
    var n = t.__emotion_real === t, r = n && t.__emotion_base || t, a, s;
    o !== void 0 && (a = o.label, s = o.target);
    var l = ya(t, o, n), c = l || xa(r), d = !c("as");
    return function() {
      var p = arguments, f = n && t.__emotion_styles !== void 0 ? t.__emotion_styles.slice(0) : [];
      if (a !== void 0 && f.push("label:" + a + ";"), p[0] == null || p[0].raw === void 0) f.push.apply(f, p);
      else {
        var h = p[0];
        f.push(h[0]);
        for (var v = p.length, m = 1; m < v; m++) f.push(p[m], h[m]);
      }
      var g = Rl(function(C, y, $) {
        var b = d && C.as || r, x = "", S = [], R = C;
        if (C.theme == null) {
          R = {};
          for (var k in C) R[k] = C[k];
          R.theme = So.useContext($l);
        }
        typeof C.className == "string" ? x = pl(y.registered, S, C.className) : C.className != null && (x = C.className + " ");
        var z = qs(f.concat(S), y.registered, R);
        x += y.key + "-" + z.name, s !== void 0 && (x += " " + s);
        var j = d && l === void 0 ? xa(b) : c, O = {};
        for (var F in C) d && F === "as" || j(F) && (O[F] = C[F]);
        return O.className = x, $ && (O.ref = $), So.createElement(So.Fragment, null, So.createElement(Pl, {
          cache: y,
          serialized: z,
          isStringTag: typeof b == "string"
        }), So.createElement(b, O));
      });
      return g.displayName = a !== void 0 ? a : "Styled(" + (typeof r == "string" ? r : r.displayName || r.name || "Component") + ")", g.defaultProps = t.defaultProps, g.__emotion_real = g, g.__emotion_base = r, g.__emotion_styles = f, g.__emotion_forwardProp = l, Object.defineProperty(g, "toString", {
        value: function() {
          return "." + s;
        }
      }), g.withComponent = function(C, y) {
        var $ = e(C, u({}, o, y, {
          shouldForwardProp: ya(g, y, true)
        }));
        return $.apply(void 0, f);
      }, g;
    };
  }, Il = [
    "a",
    "abbr",
    "address",
    "area",
    "article",
    "aside",
    "audio",
    "b",
    "base",
    "bdi",
    "bdo",
    "big",
    "blockquote",
    "body",
    "br",
    "button",
    "canvas",
    "caption",
    "cite",
    "code",
    "col",
    "colgroup",
    "data",
    "datalist",
    "dd",
    "del",
    "details",
    "dfn",
    "dialog",
    "div",
    "dl",
    "dt",
    "em",
    "embed",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "head",
    "header",
    "hgroup",
    "hr",
    "html",
    "i",
    "iframe",
    "img",
    "input",
    "ins",
    "kbd",
    "keygen",
    "label",
    "legend",
    "li",
    "link",
    "main",
    "map",
    "mark",
    "marquee",
    "menu",
    "menuitem",
    "meta",
    "meter",
    "nav",
    "noscript",
    "object",
    "ol",
    "optgroup",
    "option",
    "output",
    "p",
    "param",
    "picture",
    "pre",
    "progress",
    "q",
    "rp",
    "rt",
    "ruby",
    "s",
    "samp",
    "script",
    "section",
    "select",
    "small",
    "source",
    "span",
    "strong",
    "style",
    "sub",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "title",
    "tr",
    "track",
    "u",
    "ul",
    "var",
    "video",
    "wbr",
    "circle",
    "clipPath",
    "defs",
    "ellipse",
    "foreignObject",
    "g",
    "image",
    "line",
    "linearGradient",
    "mask",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialGradient",
    "rect",
    "stop",
    "svg",
    "text",
    "tspan"
  ], le = El.bind(null);
  Il.forEach(function(e) {
    le[e] = le(e);
  });
  const ei = () => !window.invokeNative;
  async function ye(e, t, o) {
    const n = {
      method: "post",
      headers: {
        "Content-Type": "application/json; charset=UTF-8"
      },
      body: JSON.stringify(t)
    };
    return ei() && o !== void 0 ? o : (await fetch(`https://npwd_Admin/${e}`, n)).json();
  }
  const Ao = {
    black: "#000",
    white: "#fff"
  }, Kt = {
    300: "#e57373",
    400: "#ef5350",
    500: "#f44336",
    700: "#d32f2f",
    800: "#c62828"
  }, qt = {
    50: "#f3e5f5",
    200: "#ce93d8",
    300: "#ba68c8",
    400: "#ab47bc",
    500: "#9c27b0",
    700: "#7b1fa2"
  }, Yt = {
    50: "#e3f2fd",
    200: "#90caf9",
    400: "#42a5f5",
    700: "#1976d2",
    800: "#1565c0"
  }, Xt = {
    300: "#4fc3f7",
    400: "#29b6f6",
    500: "#03a9f4",
    700: "#0288d1",
    900: "#01579b"
  }, Zt = {
    300: "#81c784",
    400: "#66bb6a",
    500: "#4caf50",
    700: "#388e3c",
    800: "#2e7d32",
    900: "#1b5e20"
  }, Ro = {
    300: "#ffb74d",
    400: "#ffa726",
    500: "#ff9800",
    700: "#f57c00",
    900: "#e65100"
  }, Tl = {
    50: "#fafafa",
    100: "#f5f5f5",
    200: "#eeeeee",
    300: "#e0e0e0",
    400: "#bdbdbd",
    500: "#9e9e9e",
    600: "#757575",
    700: "#616161",
    800: "#424242",
    900: "#212121",
    A100: "#f5f5f5",
    A200: "#eeeeee",
    A400: "#bdbdbd",
    A700: "#616161"
  };
  function Vt(e) {
    let t = "https://mui.com/production-error/?code=" + e;
    for (let o = 1; o < arguments.length; o += 1) t += "&args[]=" + encodeURIComponent(arguments[o]);
    return "Minified MUI error #" + e + "; visit " + t + " for the full message.";
  }
  const Ml = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Vt
  }, Symbol.toStringTag, {
    value: "Module"
  })), Wr = "$$material", _l = await I("react"), { CacheProvider: jl } = await I("@emotion/react");
  function Ol(e, t) {
    const o = gl({
      key: "css",
      prepend: e
    });
    if (t) {
      const n = o.insert;
      o.insert = (...r) => (r[1].styles.match(/^@layer\s+[^{]*$/) || (r[1].styles = `@layer mui {${r[1].styles}}`), n(...r));
    }
    return o;
  }
  const dr = /* @__PURE__ */ new Map();
  function Al(e) {
    const { injectFirst: t, enableCssLayer: o, children: n } = e, r = _l.useMemo(() => {
      const a = `${t}-${o}`;
      if (typeof document == "object" && dr.has(a)) return dr.get(a);
      const s = Ol(t, o);
      return dr.set(a, s), s;
    }, [
      t,
      o
    ]);
    return t || o ? i.jsx(jl, {
      value: r,
      children: n
    }) : n;
  }
  await I("react");
  const { Global: Nl } = await I("@emotion/react");
  function Ll(e) {
    return e == null || Object.keys(e).length === 0;
  }
  function ti(e) {
    const { styles: t, defaultTheme: o = {} } = e, n = typeof t == "function" ? (r) => t(Ll(r) ? o : r) : t;
    return i.jsx(Nl, {
      styles: n
    });
  }
  function zl(e, t) {
    return le(e, t);
  }
  const Fl = (e, t) => {
    Array.isArray(e.__emotion_styles) && (e.__emotion_styles = t(e.__emotion_styles));
  }, Ca = [];
  function oi(e) {
    return Ca[0] = e, qs(Ca);
  }
  const Bl = Object.freeze(Object.defineProperty({
    __proto__: null,
    GlobalStyles: ti,
    StyledEngineProvider: Al,
    ThemeContext: Ys,
    css: Br,
    default: zl,
    internal_processStyles: Fl,
    internal_serializeStyles: oi,
    keyframes: vo
  }, Symbol.toStringTag, {
    value: "Module"
  })), ni = await I("react");
  function jt(e) {
    if (typeof e != "object" || e === null) return false;
    const t = Object.getPrototypeOf(e);
    return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
  }
  function ri(e) {
    if (ni.isValidElement(e) || !jt(e)) return e;
    const t = {};
    return Object.keys(e).forEach((o) => {
      t[o] = ri(e[o]);
    }), t;
  }
  function et(e, t, o = {
    clone: true
  }) {
    const n = o.clone ? u({}, e) : e;
    return jt(e) && jt(t) && Object.keys(t).forEach((r) => {
      ni.isValidElement(t[r]) ? n[r] = t[r] : jt(t[r]) && Object.prototype.hasOwnProperty.call(e, r) && jt(e[r]) ? n[r] = et(e[r], t[r], o) : o.clone ? n[r] = jt(t[r]) ? ri(t[r]) : t[r] : n[r] = t[r];
    }), n;
  }
  const Wl = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: et,
    isPlainObject: jt
  }, Symbol.toStringTag, {
    value: "Module"
  })), Dl = [
    "values",
    "unit",
    "step"
  ], Vl = (e) => {
    const t = Object.keys(e).map((o) => ({
      key: o,
      val: e[o]
    })) || [];
    return t.sort((o, n) => o.val - n.val), t.reduce((o, n) => u({}, o, {
      [n.key]: n.val
    }), {});
  };
  function ai(e) {
    const { values: t = {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536
    }, unit: o = "px", step: n = 5 } = e, r = K(e, Dl), a = Vl(t), s = Object.keys(a);
    function l(h) {
      return `@media (min-width:${typeof t[h] == "number" ? t[h] : h}${o})`;
    }
    function c(h) {
      return `@media (max-width:${(typeof t[h] == "number" ? t[h] : h) - n / 100}${o})`;
    }
    function d(h, v) {
      const m = s.indexOf(v);
      return `@media (min-width:${typeof t[h] == "number" ? t[h] : h}${o}) and (max-width:${(m !== -1 && typeof t[s[m]] == "number" ? t[s[m]] : v) - n / 100}${o})`;
    }
    function p(h) {
      return s.indexOf(h) + 1 < s.length ? d(h, s[s.indexOf(h) + 1]) : l(h);
    }
    function f(h) {
      const v = s.indexOf(h);
      return v === 0 ? l(s[1]) : v === s.length - 1 ? c(s[v]) : d(h, s[s.indexOf(h) + 1]).replace("@media", "@media not all and");
    }
    return u({
      keys: s,
      values: a,
      up: l,
      down: c,
      between: d,
      only: p,
      not: f,
      unit: o
    }, r);
  }
  const Ul = {
    borderRadius: 4
  };
  function Mo(e, t) {
    return t ? et(e, t, {
      clone: false
    }) : e;
  }
  const Dr = {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536
  }, Sa = {
    keys: [
      "xs",
      "sm",
      "md",
      "lg",
      "xl"
    ],
    up: (e) => `@media (min-width:${Dr[e]}px)`
  };
  function $t(e, t, o) {
    const n = e.theme || {};
    if (Array.isArray(t)) {
      const a = n.breakpoints || Sa;
      return t.reduce((s, l, c) => (s[a.up(a.keys[c])] = o(t[c]), s), {});
    }
    if (typeof t == "object") {
      const a = n.breakpoints || Sa;
      return Object.keys(t).reduce((s, l) => {
        if (Object.keys(a.values || Dr).indexOf(l) !== -1) {
          const c = a.up(l);
          s[c] = o(t[l], l);
        } else {
          const c = l;
          s[c] = t[c];
        }
        return s;
      }, {});
    }
    return o(t);
  }
  function Hl(e = {}) {
    var t;
    return ((t = e.keys) == null ? void 0 : t.reduce((n, r) => {
      const a = e.up(r);
      return n[a] = {}, n;
    }, {})) || {};
  }
  function Ra(e, t) {
    return e.reduce((o, n) => {
      const r = o[n];
      return (!r || Object.keys(r).length === 0) && delete o[n], o;
    }, t);
  }
  function B(e) {
    if (typeof e != "string") throw new Error(Vt(7));
    return e.charAt(0).toUpperCase() + e.slice(1);
  }
  const Gl = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: B
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  function wn(e, t, o = true) {
    if (!t || typeof t != "string") return null;
    if (e && e.vars && o) {
      const n = `vars.${t}`.split(".").reduce((r, a) => r && r[a] ? r[a] : null, e);
      if (n != null) return n;
    }
    return t.split(".").reduce((n, r) => n && n[r] != null ? n[r] : null, e);
  }
  function gn(e, t, o, n = o) {
    let r;
    return typeof e == "function" ? r = e(o) : Array.isArray(e) ? r = e[o] || n : r = wn(e, o) || n, t && (r = t(r, n, e)), r;
  }
  function Oe(e) {
    const { prop: t, cssProperty: o = e.prop, themeKey: n, transform: r } = e, a = (s) => {
      if (s[t] == null) return null;
      const l = s[t], c = s.theme, d = wn(c, n) || {};
      return $t(s, l, (f) => {
        let h = gn(d, r, f);
        return f === h && typeof f == "string" && (h = gn(d, r, `${t}${f === "default" ? "" : B(f)}`, f)), o === false ? h : {
          [o]: h
        };
      });
    };
    return a.propTypes = {}, a.filterProps = [
      t
    ], a;
  }
  function Kl(e) {
    const t = {};
    return (o) => (t[o] === void 0 && (t[o] = e(o)), t[o]);
  }
  const ql = {
    m: "margin",
    p: "padding"
  }, Yl = {
    t: "Top",
    r: "Right",
    b: "Bottom",
    l: "Left",
    x: [
      "Left",
      "Right"
    ],
    y: [
      "Top",
      "Bottom"
    ]
  }, $a = {
    marginX: "mx",
    marginY: "my",
    paddingX: "px",
    paddingY: "py"
  }, Xl = Kl((e) => {
    if (e.length > 2) if ($a[e]) e = $a[e];
    else return [
      e
    ];
    const [t, o] = e.split(""), n = ql[t], r = Yl[o] || "";
    return Array.isArray(r) ? r.map((a) => n + a) : [
      n + r
    ];
  }), Vr = [
    "m",
    "mt",
    "mr",
    "mb",
    "ml",
    "mx",
    "my",
    "margin",
    "marginTop",
    "marginRight",
    "marginBottom",
    "marginLeft",
    "marginX",
    "marginY",
    "marginInline",
    "marginInlineStart",
    "marginInlineEnd",
    "marginBlock",
    "marginBlockStart",
    "marginBlockEnd"
  ], Ur = [
    "p",
    "pt",
    "pr",
    "pb",
    "pl",
    "px",
    "py",
    "padding",
    "paddingTop",
    "paddingRight",
    "paddingBottom",
    "paddingLeft",
    "paddingX",
    "paddingY",
    "paddingInline",
    "paddingInlineStart",
    "paddingInlineEnd",
    "paddingBlock",
    "paddingBlockStart",
    "paddingBlockEnd"
  ];
  [
    ...Vr,
    ...Ur
  ];
  function zo(e, t, o, n) {
    var r;
    const a = (r = wn(e, t, false)) != null ? r : o;
    return typeof a == "number" ? (s) => typeof s == "string" ? s : a * s : Array.isArray(a) ? (s) => typeof s == "string" ? s : a[s] : typeof a == "function" ? a : () => {
    };
  }
  function si(e) {
    return zo(e, "spacing", 8);
  }
  function Fo(e, t) {
    if (typeof t == "string" || t == null) return t;
    const o = Math.abs(t), n = e(o);
    return t >= 0 ? n : typeof n == "number" ? -n : `-${n}`;
  }
  function Zl(e, t) {
    return (o) => e.reduce((n, r) => (n[r] = Fo(t, o), n), {});
  }
  function Jl(e, t, o, n) {
    if (t.indexOf(o) === -1) return null;
    const r = Xl(o), a = Zl(r, n), s = e[o];
    return $t(e, s, a);
  }
  function ii(e, t) {
    const o = si(e.theme);
    return Object.keys(e).map((n) => Jl(e, t, n, o)).reduce(Mo, {});
  }
  function Te(e) {
    return ii(e, Vr);
  }
  Te.propTypes = {};
  Te.filterProps = Vr;
  function Me(e) {
    return ii(e, Ur);
  }
  Me.propTypes = {};
  Me.filterProps = Ur;
  function Ql(e = 8) {
    if (e.mui) return e;
    const t = si({
      spacing: e
    }), o = (...n) => (n.length === 0 ? [
      1
    ] : n).map((a) => {
      const s = t(a);
      return typeof s == "number" ? `${s}px` : s;
    }).join(" ");
    return o.mui = true, o;
  }
  function Pn(...e) {
    const t = e.reduce((n, r) => (r.filterProps.forEach((a) => {
      n[a] = r;
    }), n), {}), o = (n) => Object.keys(n).reduce((r, a) => t[a] ? Mo(r, t[a](n)) : r, {});
    return o.propTypes = {}, o.filterProps = e.reduce((n, r) => n.concat(r.filterProps), []), o;
  }
  function at(e) {
    return typeof e != "number" ? e : `${e}px solid`;
  }
  function lt(e, t) {
    return Oe({
      prop: e,
      themeKey: "borders",
      transform: t
    });
  }
  const ec = lt("border", at), tc = lt("borderTop", at), oc = lt("borderRight", at), nc = lt("borderBottom", at), rc = lt("borderLeft", at), ac = lt("borderColor"), sc = lt("borderTopColor"), ic = lt("borderRightColor"), lc = lt("borderBottomColor"), cc = lt("borderLeftColor"), dc = lt("outline", at), uc = lt("outlineColor"), En = (e) => {
    if (e.borderRadius !== void 0 && e.borderRadius !== null) {
      const t = zo(e.theme, "shape.borderRadius", 4), o = (n) => ({
        borderRadius: Fo(t, n)
      });
      return $t(e, e.borderRadius, o);
    }
    return null;
  };
  En.propTypes = {};
  En.filterProps = [
    "borderRadius"
  ];
  Pn(ec, tc, oc, nc, rc, ac, sc, ic, lc, cc, En, dc, uc);
  const In = (e) => {
    if (e.gap !== void 0 && e.gap !== null) {
      const t = zo(e.theme, "spacing", 8), o = (n) => ({
        gap: Fo(t, n)
      });
      return $t(e, e.gap, o);
    }
    return null;
  };
  In.propTypes = {};
  In.filterProps = [
    "gap"
  ];
  const Tn = (e) => {
    if (e.columnGap !== void 0 && e.columnGap !== null) {
      const t = zo(e.theme, "spacing", 8), o = (n) => ({
        columnGap: Fo(t, n)
      });
      return $t(e, e.columnGap, o);
    }
    return null;
  };
  Tn.propTypes = {};
  Tn.filterProps = [
    "columnGap"
  ];
  const Mn = (e) => {
    if (e.rowGap !== void 0 && e.rowGap !== null) {
      const t = zo(e.theme, "spacing", 8), o = (n) => ({
        rowGap: Fo(t, n)
      });
      return $t(e, e.rowGap, o);
    }
    return null;
  };
  Mn.propTypes = {};
  Mn.filterProps = [
    "rowGap"
  ];
  const pc = Oe({
    prop: "gridColumn"
  }), fc = Oe({
    prop: "gridRow"
  }), mc = Oe({
    prop: "gridAutoFlow"
  }), hc = Oe({
    prop: "gridAutoColumns"
  }), gc = Oe({
    prop: "gridAutoRows"
  }), bc = Oe({
    prop: "gridTemplateColumns"
  }), vc = Oe({
    prop: "gridTemplateRows"
  }), xc = Oe({
    prop: "gridTemplateAreas"
  }), yc = Oe({
    prop: "gridArea"
  });
  Pn(In, Tn, Mn, pc, fc, mc, hc, gc, bc, vc, xc, yc);
  function lo(e, t) {
    return t === "grey" ? t : e;
  }
  const Cc = Oe({
    prop: "color",
    themeKey: "palette",
    transform: lo
  }), Sc = Oe({
    prop: "bgcolor",
    cssProperty: "backgroundColor",
    themeKey: "palette",
    transform: lo
  }), Rc = Oe({
    prop: "backgroundColor",
    themeKey: "palette",
    transform: lo
  });
  Pn(Cc, Sc, Rc);
  function Qe(e) {
    return e <= 1 && e !== 0 ? `${e * 100}%` : e;
  }
  const $c = Oe({
    prop: "width",
    transform: Qe
  }), Hr = (e) => {
    if (e.maxWidth !== void 0 && e.maxWidth !== null) {
      const t = (o) => {
        var n, r;
        const a = ((n = e.theme) == null || (n = n.breakpoints) == null || (n = n.values) == null ? void 0 : n[o]) || Dr[o];
        return a ? ((r = e.theme) == null || (r = r.breakpoints) == null ? void 0 : r.unit) !== "px" ? {
          maxWidth: `${a}${e.theme.breakpoints.unit}`
        } : {
          maxWidth: a
        } : {
          maxWidth: Qe(o)
        };
      };
      return $t(e, e.maxWidth, t);
    }
    return null;
  };
  Hr.filterProps = [
    "maxWidth"
  ];
  const kc = Oe({
    prop: "minWidth",
    transform: Qe
  }), wc = Oe({
    prop: "height",
    transform: Qe
  }), Pc = Oe({
    prop: "maxHeight",
    transform: Qe
  }), Ec = Oe({
    prop: "minHeight",
    transform: Qe
  });
  Oe({
    prop: "size",
    cssProperty: "width",
    transform: Qe
  });
  Oe({
    prop: "size",
    cssProperty: "height",
    transform: Qe
  });
  const Ic = Oe({
    prop: "boxSizing"
  });
  Pn($c, Hr, kc, wc, Pc, Ec, Ic);
  const Bo = {
    border: {
      themeKey: "borders",
      transform: at
    },
    borderTop: {
      themeKey: "borders",
      transform: at
    },
    borderRight: {
      themeKey: "borders",
      transform: at
    },
    borderBottom: {
      themeKey: "borders",
      transform: at
    },
    borderLeft: {
      themeKey: "borders",
      transform: at
    },
    borderColor: {
      themeKey: "palette"
    },
    borderTopColor: {
      themeKey: "palette"
    },
    borderRightColor: {
      themeKey: "palette"
    },
    borderBottomColor: {
      themeKey: "palette"
    },
    borderLeftColor: {
      themeKey: "palette"
    },
    outline: {
      themeKey: "borders",
      transform: at
    },
    outlineColor: {
      themeKey: "palette"
    },
    borderRadius: {
      themeKey: "shape.borderRadius",
      style: En
    },
    color: {
      themeKey: "palette",
      transform: lo
    },
    bgcolor: {
      themeKey: "palette",
      cssProperty: "backgroundColor",
      transform: lo
    },
    backgroundColor: {
      themeKey: "palette",
      transform: lo
    },
    p: {
      style: Me
    },
    pt: {
      style: Me
    },
    pr: {
      style: Me
    },
    pb: {
      style: Me
    },
    pl: {
      style: Me
    },
    px: {
      style: Me
    },
    py: {
      style: Me
    },
    padding: {
      style: Me
    },
    paddingTop: {
      style: Me
    },
    paddingRight: {
      style: Me
    },
    paddingBottom: {
      style: Me
    },
    paddingLeft: {
      style: Me
    },
    paddingX: {
      style: Me
    },
    paddingY: {
      style: Me
    },
    paddingInline: {
      style: Me
    },
    paddingInlineStart: {
      style: Me
    },
    paddingInlineEnd: {
      style: Me
    },
    paddingBlock: {
      style: Me
    },
    paddingBlockStart: {
      style: Me
    },
    paddingBlockEnd: {
      style: Me
    },
    m: {
      style: Te
    },
    mt: {
      style: Te
    },
    mr: {
      style: Te
    },
    mb: {
      style: Te
    },
    ml: {
      style: Te
    },
    mx: {
      style: Te
    },
    my: {
      style: Te
    },
    margin: {
      style: Te
    },
    marginTop: {
      style: Te
    },
    marginRight: {
      style: Te
    },
    marginBottom: {
      style: Te
    },
    marginLeft: {
      style: Te
    },
    marginX: {
      style: Te
    },
    marginY: {
      style: Te
    },
    marginInline: {
      style: Te
    },
    marginInlineStart: {
      style: Te
    },
    marginInlineEnd: {
      style: Te
    },
    marginBlock: {
      style: Te
    },
    marginBlockStart: {
      style: Te
    },
    marginBlockEnd: {
      style: Te
    },
    displayPrint: {
      cssProperty: false,
      transform: (e) => ({
        "@media print": {
          display: e
        }
      })
    },
    display: {},
    overflow: {},
    textOverflow: {},
    visibility: {},
    whiteSpace: {},
    flexBasis: {},
    flexDirection: {},
    flexWrap: {},
    justifyContent: {},
    alignItems: {},
    alignContent: {},
    order: {},
    flex: {},
    flexGrow: {},
    flexShrink: {},
    alignSelf: {},
    justifyItems: {},
    justifySelf: {},
    gap: {
      style: In
    },
    rowGap: {
      style: Mn
    },
    columnGap: {
      style: Tn
    },
    gridColumn: {},
    gridRow: {},
    gridAutoFlow: {},
    gridAutoColumns: {},
    gridAutoRows: {},
    gridTemplateColumns: {},
    gridTemplateRows: {},
    gridTemplateAreas: {},
    gridArea: {},
    position: {},
    zIndex: {
      themeKey: "zIndex"
    },
    top: {},
    right: {},
    bottom: {},
    left: {},
    boxShadow: {
      themeKey: "shadows"
    },
    width: {
      transform: Qe
    },
    maxWidth: {
      style: Hr
    },
    minWidth: {
      transform: Qe
    },
    height: {
      transform: Qe
    },
    maxHeight: {
      transform: Qe
    },
    minHeight: {
      transform: Qe
    },
    boxSizing: {},
    fontFamily: {
      themeKey: "typography"
    },
    fontSize: {
      themeKey: "typography"
    },
    fontStyle: {
      themeKey: "typography"
    },
    fontWeight: {
      themeKey: "typography"
    },
    letterSpacing: {},
    textTransform: {},
    lineHeight: {},
    textAlign: {},
    typography: {
      cssProperty: false,
      themeKey: "typography"
    }
  };
  function Tc(...e) {
    const t = e.reduce((n, r) => n.concat(Object.keys(r)), []), o = new Set(t);
    return e.every((n) => o.size === Object.keys(n).length);
  }
  function Mc(e, t) {
    return typeof e == "function" ? e(t) : e;
  }
  function li() {
    function e(o, n, r, a) {
      const s = {
        [o]: n,
        theme: r
      }, l = a[o];
      if (!l) return {
        [o]: n
      };
      const { cssProperty: c = o, themeKey: d, transform: p, style: f } = l;
      if (n == null) return null;
      if (d === "typography" && n === "inherit") return {
        [o]: n
      };
      const h = wn(r, d) || {};
      return f ? f(s) : $t(s, n, (m) => {
        let g = gn(h, p, m);
        return m === g && typeof m == "string" && (g = gn(h, p, `${o}${m === "default" ? "" : B(m)}`, m)), c === false ? g : {
          [c]: g
        };
      });
    }
    function t(o) {
      var n;
      const { sx: r, theme: a = {}, nested: s } = o || {};
      if (!r) return null;
      const l = (n = a.unstable_sxConfig) != null ? n : Bo;
      function c(d) {
        let p = d;
        if (typeof d == "function") p = d(a);
        else if (typeof d != "object") return d;
        if (!p) return null;
        const f = Hl(a.breakpoints), h = Object.keys(f);
        let v = f;
        return Object.keys(p).forEach((m) => {
          const g = Mc(p[m], a);
          if (g != null) if (typeof g == "object") if (l[m]) v = Mo(v, e(m, g, a, l));
          else {
            const C = $t({
              theme: a
            }, g, (y) => ({
              [m]: y
            }));
            Tc(C, g) ? v[m] = t({
              sx: g,
              theme: a,
              nested: true
            }) : v = Mo(v, C);
          }
          else v = Mo(v, e(m, g, a, l));
        }), !s && a.modularCssLayers ? {
          "@layer sx": Ra(h, v)
        } : Ra(h, v);
      }
      return Array.isArray(r) ? r.map(c) : c(r);
    }
    return t;
  }
  const _n = li();
  _n.filterProps = [
    "sx"
  ];
  function ci(e, t) {
    const o = this;
    return o.vars && typeof o.getColorSchemeSelector == "function" ? {
      [o.getColorSchemeSelector(e).replace(/(\[[^\]]+\])/, "*:where($1)")]: t
    } : o.palette.mode === e ? t : {};
  }
  const _c = [
    "breakpoints",
    "palette",
    "spacing",
    "shape"
  ];
  function Gr(e = {}, ...t) {
    const { breakpoints: o = {}, palette: n = {}, spacing: r, shape: a = {} } = e, s = K(e, _c), l = ai(o), c = Ql(r);
    let d = et({
      breakpoints: l,
      direction: "ltr",
      components: {},
      palette: u({
        mode: "light"
      }, n),
      spacing: c,
      shape: u({}, Ul, a)
    }, s);
    return d.applyStyles = ci, d = t.reduce((p, f) => et(p, f), d), d.unstable_sxConfig = u({}, Bo, s == null ? void 0 : s.unstable_sxConfig), d.unstable_sx = function(f) {
      return _n({
        sx: f,
        theme: this
      });
    }, d;
  }
  const jc = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Gr,
    private_createBreakpoints: ai,
    unstable_applyStyles: ci
  }, Symbol.toStringTag, {
    value: "Module"
  })), Oc = await I("react");
  function Ac(e) {
    return Object.keys(e).length === 0;
  }
  function Nc(e = null) {
    const t = Oc.useContext(Ys);
    return !t || Ac(t) ? e : t;
  }
  const Lc = Gr();
  function di(e = Lc) {
    return Nc(e);
  }
  await I("react");
  function ur(e) {
    const t = oi(e);
    return e !== t && t.styles ? (t.styles.match(/^@layer\s+[^{]*$/) || (t.styles = `@layer global{${t.styles}}`), t) : e;
  }
  function zc({ styles: e, themeId: t, defaultTheme: o = {} }) {
    const n = di(o), r = t && n[t] || n;
    let a = typeof e == "function" ? e(r) : e;
    return r.modularCssLayers && (Array.isArray(a) ? a = a.map((s) => ur(typeof s == "function" ? s(r) : s)) : a = ur(a)), i.jsx(ti, {
      styles: a
    });
  }
  const Fc = [
    "sx"
  ], Bc = (e) => {
    var t, o;
    const n = {
      systemProps: {},
      otherProps: {}
    }, r = (t = e == null || (o = e.theme) == null ? void 0 : o.unstable_sxConfig) != null ? t : Bo;
    return Object.keys(e).forEach((a) => {
      r[a] ? n.systemProps[a] = e[a] : n.otherProps[a] = e[a];
    }), n;
  };
  function ui(e) {
    const { sx: t } = e, o = K(e, Fc), { systemProps: n, otherProps: r } = Bc(o);
    let a;
    return Array.isArray(t) ? a = [
      n,
      ...t
    ] : typeof t == "function" ? a = (...s) => {
      const l = t(...s);
      return jt(l) ? u({}, n, l) : n;
    } : a = u({}, n, t), u({}, r, {
      sx: a
    });
  }
  const Wc = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: _n,
    extendSxProp: ui,
    unstable_createStyleFunctionSx: li,
    unstable_defaultSxConfig: Bo
  }, Symbol.toStringTag, {
    value: "Module"
  })), ka = (e) => e, Dc = () => {
    let e = ka;
    return {
      configure(t) {
        e = t;
      },
      generate(t) {
        return e(t);
      },
      reset() {
        e = ka;
      }
    };
  }, Vc = Dc();
  function pi(e) {
    var t, o, n = "";
    if (typeof e == "string" || typeof e == "number") n += e;
    else if (typeof e == "object") if (Array.isArray(e)) {
      var r = e.length;
      for (t = 0; t < r; t++) e[t] && (o = pi(e[t])) && (n && (n += " "), n += o);
    } else for (o in e) e[o] && (n && (n += " "), n += o);
    return n;
  }
  function G() {
    for (var e, t, o = 0, n = "", r = arguments.length; o < r; o++) (e = arguments[o]) && (t = pi(e)) && (n && (n += " "), n += t);
    return n;
  }
  const Uc = {
    active: "active",
    checked: "checked",
    completed: "completed",
    disabled: "disabled",
    error: "error",
    expanded: "expanded",
    focused: "focused",
    focusVisible: "focusVisible",
    open: "open",
    readOnly: "readOnly",
    required: "required",
    selected: "selected"
  };
  function te(e, t, o = "Mui") {
    const n = Uc[t];
    return n ? `${o}-${n}` : `${Vc.generate(e)}-${t}`;
  }
  function ee(e, t, o = "Mui") {
    const n = {};
    return t.forEach((r) => {
      n[r] = te(e, r, o);
    }), n;
  }
  var fi = {
    exports: {}
  }, we = {};
  var Kr = Symbol.for("react.transitional.element"), qr = Symbol.for("react.portal"), jn = Symbol.for("react.fragment"), On = Symbol.for("react.strict_mode"), An = Symbol.for("react.profiler"), Nn = Symbol.for("react.consumer"), Ln = Symbol.for("react.context"), zn = Symbol.for("react.forward_ref"), Fn = Symbol.for("react.suspense"), Bn = Symbol.for("react.suspense_list"), Wn = Symbol.for("react.memo"), Dn = Symbol.for("react.lazy"), mi = Symbol.for("react.view_transition"), Hc = Symbol.for("react.client.reference");
  function ct(e) {
    if (typeof e == "object" && e !== null) {
      var t = e.$$typeof;
      switch (t) {
        case Kr:
          switch (e = e.type, e) {
            case jn:
            case An:
            case On:
            case Fn:
            case Bn:
            case mi:
              return e;
            default:
              switch (e = e && e.$$typeof, e) {
                case Ln:
                case zn:
                case Dn:
                case Wn:
                  return e;
                case Nn:
                  return e;
                default:
                  return t;
              }
          }
        case qr:
          return t;
      }
    }
  }
  we.ContextConsumer = Nn;
  we.ContextProvider = Ln;
  we.Element = Kr;
  we.ForwardRef = zn;
  we.Fragment = jn;
  we.Lazy = Dn;
  we.Memo = Wn;
  we.Portal = qr;
  we.Profiler = An;
  we.StrictMode = On;
  we.Suspense = Fn;
  we.SuspenseList = Bn;
  we.isContextConsumer = function(e) {
    return ct(e) === Nn;
  };
  we.isContextProvider = function(e) {
    return ct(e) === Ln;
  };
  we.isElement = function(e) {
    return typeof e == "object" && e !== null && e.$$typeof === Kr;
  };
  we.isForwardRef = function(e) {
    return ct(e) === zn;
  };
  we.isFragment = function(e) {
    return ct(e) === jn;
  };
  we.isLazy = function(e) {
    return ct(e) === Dn;
  };
  we.isMemo = function(e) {
    return ct(e) === Wn;
  };
  we.isPortal = function(e) {
    return ct(e) === qr;
  };
  we.isProfiler = function(e) {
    return ct(e) === An;
  };
  we.isStrictMode = function(e) {
    return ct(e) === On;
  };
  we.isSuspense = function(e) {
    return ct(e) === Fn;
  };
  we.isSuspenseList = function(e) {
    return ct(e) === Bn;
  };
  we.isValidElementType = function(e) {
    return typeof e == "string" || typeof e == "function" || e === jn || e === An || e === On || e === Fn || e === Bn || e === mi || typeof e == "object" && e !== null && (e.$$typeof === Dn || e.$$typeof === Wn || e.$$typeof === Ln || e.$$typeof === Nn || e.$$typeof === zn || e.$$typeof === Hc || e.getModuleId !== void 0);
  };
  we.typeOf = ct;
  fi.exports = we;
  var wa = fi.exports;
  const Gc = /^\s*function(?:\s|\s*\/\*.*\*\/\s*)+([^(\s/]*)\s*/;
  function hi(e) {
    const t = `${e}`.match(Gc);
    return t && t[1] || "";
  }
  function gi(e, t = "") {
    return e.displayName || e.name || hi(e) || t;
  }
  function Pa(e, t, o) {
    const n = gi(t);
    return e.displayName || (n !== "" ? `${o}(${n})` : o);
  }
  function Kc(e) {
    if (e != null) {
      if (typeof e == "string") return e;
      if (typeof e == "function") return gi(e, "Component");
      if (typeof e == "object") switch (e.$$typeof) {
        case wa.ForwardRef:
          return Pa(e, e.render, "ForwardRef");
        case wa.Memo:
          return Pa(e, e.type, "memo");
        default:
          return;
      }
    }
  }
  const qc = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: Kc,
    getFunctionName: hi
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  function bn(e, t) {
    const o = u({}, t);
    return Object.keys(e).forEach((n) => {
      if (n.toString().match(/^(components|slots)$/)) o[n] = u({}, e[n], o[n]);
      else if (n.toString().match(/^(componentsProps|slotProps)$/)) {
        const r = e[n] || {}, a = t[n];
        o[n] = {}, !a || !Object.keys(a) ? o[n] = r : !r || !Object.keys(r) ? o[n] = a : (o[n] = u({}, a), Object.keys(r).forEach((s) => {
          o[n][s] = bn(r[s], a[s]);
        }));
      } else o[n] === void 0 && (o[n] = e[n]);
    }), o;
  }
  const Ea = await I("react"), pt = typeof window < "u" ? Ea.useLayoutEffect : Ea.useEffect;
  function no(e, t = Number.MIN_SAFE_INTEGER, o = Number.MAX_SAFE_INTEGER) {
    return Math.max(t, Math.min(e, o));
  }
  const Yc = Object.freeze(Object.defineProperty({
    __proto__: null,
    default: no
  }, Symbol.toStringTag, {
    value: "Module"
  }));
  function Ia(...e) {
    return e.reduce((t, o) => o == null ? t : function(...r) {
      t.apply(this, r), o.apply(this, r);
    }, () => {
    });
  }
  function bi(e, t = 166) {
    let o;
    function n(...r) {
      const a = () => {
        e.apply(this, r);
      };
      clearTimeout(o), o = setTimeout(a, t);
    }
    return n.clear = () => {
      clearTimeout(o);
    }, n;
  }
  const Xc = await I("react");
  function dn(e, t) {
    var o, n;
    return Xc.isValidElement(e) && t.indexOf((o = e.type.muiName) != null ? o : (n = e.type) == null || (n = n._payload) == null || (n = n.value) == null ? void 0 : n.muiName) !== -1;
  }
  function Be(e) {
    return e && e.ownerDocument || document;
  }
  function Ut(e) {
    return Be(e).defaultView || window;
  }
  function _r(e, t) {
    typeof e == "function" ? e(t) : e && (e.current = t);
  }
  const jr = await I("react");
  let Ta = 0;
  function Zc(e) {
    const [t, o] = jr.useState(e), n = e || t;
    return jr.useEffect(() => {
      t == null && (Ta += 1, o(`mui-${Ta}`));
    }, [
      t
    ]), n;
  }
  const Ma = jr.useId;
  function Yr(e) {
    if (Ma !== void 0) {
      const t = Ma();
      return e ?? t;
    }
    return Zc(e);
  }
  const pr = await I("react");
  function No({ controlled: e, default: t, name: o, state: n = "value" }) {
    const { current: r } = pr.useRef(e !== void 0), [a, s] = pr.useState(t), l = r ? e : a, c = pr.useCallback((d) => {
      r || s(d);
    }, []);
    return [
      l,
      c
    ];
  }
  const _a = await I("react");
  function ht(e) {
    const t = _a.useRef(e);
    return pt(() => {
      t.current = e;
    }), _a.useRef((...o) => (0, t.current)(...o)).current;
  }
  const Jc = await I("react");
  function _e(...e) {
    return Jc.useMemo(() => e.every((t) => t == null) ? null : (t) => {
      e.forEach((o) => {
        _r(o, t);
      });
    }, e);
  }
  const Qc = await I("react"), ja = {};
  function ed(e, t) {
    const o = Qc.useRef(ja);
    return o.current === ja && (o.current = e(t)), o;
  }
  const td = await I("react"), od = [];
  function nd(e) {
    td.useEffect(e, od);
  }
  class Vn {
    constructor() {
      this.currentId = null, this.clear = () => {
        this.currentId !== null && (clearTimeout(this.currentId), this.currentId = null);
      }, this.disposeEffect = () => this.clear;
    }
    static create() {
      return new Vn();
    }
    start(t, o) {
      this.clear(), this.currentId = setTimeout(() => {
        this.currentId = null, o();
      }, t);
    }
  }
  function Xr() {
    const e = ed(Vn.create).current;
    return nd(e.disposeEffect), e;
  }
  const Oa = await I("react");
  let Un = true, Or = false;
  const rd = new Vn(), ad = {
    text: true,
    search: true,
    url: true,
    tel: true,
    email: true,
    password: true,
    number: true,
    date: true,
    month: true,
    week: true,
    time: true,
    datetime: true,
    "datetime-local": true
  };
  function sd(e) {
    const { type: t, tagName: o } = e;
    return !!(o === "INPUT" && ad[t] && !e.readOnly || o === "TEXTAREA" && !e.readOnly || e.isContentEditable);
  }
  function id(e) {
    e.metaKey || e.altKey || e.ctrlKey || (Un = true);
  }
  function fr() {
    Un = false;
  }
  function ld() {
    this.visibilityState === "hidden" && Or && (Un = true);
  }
  function cd(e) {
    e.addEventListener("keydown", id, true), e.addEventListener("mousedown", fr, true), e.addEventListener("pointerdown", fr, true), e.addEventListener("touchstart", fr, true), e.addEventListener("visibilitychange", ld, true);
  }
  function dd(e) {
    const { target: t } = e;
    try {
      return t.matches(":focus-visible");
    } catch {
    }
    return Un || sd(t);
  }
  function vi() {
    const e = Oa.useCallback((r) => {
      r != null && cd(r.ownerDocument);
    }, []), t = Oa.useRef(false);
    function o() {
      return t.current ? (Or = true, rd.start(100, () => {
        Or = false;
      }), t.current = false, true) : false;
    }
    function n(r) {
      return dd(r) ? (t.current = true, true) : false;
    }
    return {
      isFocusVisibleRef: t,
      onFocus: n,
      onBlur: o,
      ref: e
    };
  }
  function xi(e) {
    const t = e.documentElement.clientWidth;
    return Math.abs(window.innerWidth - t);
  }
  const ud = {
    border: 0,
    clip: "rect(0 0 0 0)",
    height: "1px",
    margin: "-1px",
    overflow: "hidden",
    padding: 0,
    position: "absolute",
    whiteSpace: "nowrap",
    width: "1px"
  };
  function oe(e, t, o = void 0) {
    const n = {};
    return Object.keys(e).forEach((r) => {
      n[r] = e[r].reduce((a, s) => {
        if (s) {
          const l = t(s);
          l !== "" && a.push(l), o && o[s] && a.push(o[s]);
        }
        return a;
      }, []).join(" ");
    }), n;
  }
  function gt(e) {
    return typeof e == "string";
  }
  function yi(e, t, o) {
    return e === void 0 || gt(e) ? t : u({}, t, {
      ownerState: u({}, t.ownerState, o)
    });
  }
  function _o(e, t = []) {
    if (e === void 0) return {};
    const o = {};
    return Object.keys(e).filter((n) => n.match(/^on[A-Z]/) && typeof e[n] == "function" && !t.includes(n)).forEach((n) => {
      o[n] = e[n];
    }), o;
  }
  function Aa(e) {
    if (e === void 0) return {};
    const t = {};
    return Object.keys(e).filter((o) => !(o.match(/^on[A-Z]/) && typeof e[o] == "function")).forEach((o) => {
      t[o] = e[o];
    }), t;
  }
  function Ci(e) {
    const { getSlotProps: t, additionalProps: o, externalSlotProps: n, externalForwardedProps: r, className: a } = e;
    if (!t) {
      const v = G(o == null ? void 0 : o.className, a, r == null ? void 0 : r.className, n == null ? void 0 : n.className), m = u({}, o == null ? void 0 : o.style, r == null ? void 0 : r.style, n == null ? void 0 : n.style), g = u({}, o, r, n);
      return v.length > 0 && (g.className = v), Object.keys(m).length > 0 && (g.style = m), {
        props: g,
        internalRef: void 0
      };
    }
    const s = _o(u({}, r, n)), l = Aa(n), c = Aa(r), d = t(s), p = G(d == null ? void 0 : d.className, o == null ? void 0 : o.className, a, r == null ? void 0 : r.className, n == null ? void 0 : n.className), f = u({}, d == null ? void 0 : d.style, o == null ? void 0 : o.style, r == null ? void 0 : r.style, n == null ? void 0 : n.style), h = u({}, d, o, c, l);
    return p.length > 0 && (h.className = p), Object.keys(f).length > 0 && (h.style = f), {
      props: h,
      internalRef: d.ref
    };
  }
  function Si(e, t, o) {
    return typeof e == "function" ? e(t, o) : e;
  }
  const pd = [
    "elementType",
    "externalSlotProps",
    "ownerState",
    "skipResolvingSlotProps"
  ];
  function Ke(e) {
    var t;
    const { elementType: o, externalSlotProps: n, ownerState: r, skipResolvingSlotProps: a = false } = e, s = K(e, pd), l = a ? {} : Si(n, r), { props: c, internalRef: d } = Ci(u({}, s, {
      externalSlotProps: l
    })), p = _e(d, l == null ? void 0 : l.ref, (t = e.additionalProps) == null ? void 0 : t.ref);
    return yi(o, u({}, c, {
      ref: p
    }), r);
  }
  const fd = await I("react");
  function Wo(e) {
    if (parseInt(fd.version, 10) >= 19) {
      var t;
      return (e == null || (t = e.props) == null ? void 0 : t.ref) || null;
    }
    return (e == null ? void 0 : e.ref) || null;
  }
  const Ri = await I("react"), md = Ri.createContext(), $i = () => {
    const e = Ri.useContext(md);
    return e ?? false;
  }, ki = await I("react"), hd = ki.createContext(void 0);
  function gd(e) {
    const { theme: t, name: o, props: n } = e;
    if (!t || !t.components || !t.components[o]) return n;
    const r = t.components[o];
    return r.defaultProps ? bn(r.defaultProps, n) : !r.styleOverrides && !r.variants ? bn(r, n) : n;
  }
  function bd({ props: e, name: t }) {
    const o = ki.useContext(hd);
    return gd({
      props: e,
      name: t,
      theme: {
        components: o
      }
    });
  }
  function vd(e, t) {
    return u({
      toolbar: {
        minHeight: 56,
        [e.up("xs")]: {
          "@media (orientation: landscape)": {
            minHeight: 48
          }
        },
        [e.up("sm")]: {
          minHeight: 64
        }
      }
    }, t);
  }
  var Ae = {}, wi = {
    exports: {}
  };
  (function(e) {
    function t(o) {
      return o && o.__esModule ? o : {
        default: o
      };
    }
    e.exports = t, e.exports.__esModule = true, e.exports.default = e.exports;
  })(wi);
  var Pi = wi.exports;
  const xd = Pt(Ml), yd = Pt(Yc);
  var Ei = Pi;
  Object.defineProperty(Ae, "__esModule", {
    value: true
  });
  var pe = Ae.alpha = _i;
  Ae.blend = Md;
  Ae.colorChannel = void 0;
  var vn = Ae.darken = Jr;
  Ae.decomposeColor = it;
  Ae.emphasize = ji;
  var Cd = Ae.getContrastRatio = wd;
  Ae.getLuminance = yn;
  Ae.hexToRgb = Ii;
  Ae.hslToRgb = Mi;
  var xn = Ae.lighten = Qr;
  Ae.private_safeAlpha = Pd;
  Ae.private_safeColorChannel = void 0;
  Ae.private_safeDarken = Ed;
  Ae.private_safeEmphasize = Td;
  Ae.private_safeLighten = Id;
  Ae.recomposeColor = xo;
  Ae.rgbToHex = kd;
  var Na = Ei(xd), Sd = Ei(yd);
  function Zr(e, t = 0, o = 1) {
    return (0, Sd.default)(e, t, o);
  }
  function Ii(e) {
    e = e.slice(1);
    const t = new RegExp(`.{1,${e.length >= 6 ? 2 : 1}}`, "g");
    let o = e.match(t);
    return o && o[0].length === 1 && (o = o.map((n) => n + n)), o ? `rgb${o.length === 4 ? "a" : ""}(${o.map((n, r) => r < 3 ? parseInt(n, 16) : Math.round(parseInt(n, 16) / 255 * 1e3) / 1e3).join(", ")})` : "";
  }
  function Rd(e) {
    const t = e.toString(16);
    return t.length === 1 ? `0${t}` : t;
  }
  function it(e) {
    if (e.type) return e;
    if (e.charAt(0) === "#") return it(Ii(e));
    const t = e.indexOf("("), o = e.substring(0, t);
    if ([
      "rgb",
      "rgba",
      "hsl",
      "hsla",
      "color"
    ].indexOf(o) === -1) throw new Error((0, Na.default)(9, e));
    let n = e.substring(t + 1, e.length - 1), r;
    if (o === "color") {
      if (n = n.split(" "), r = n.shift(), n.length === 4 && n[3].charAt(0) === "/" && (n[3] = n[3].slice(1)), [
        "srgb",
        "display-p3",
        "a98-rgb",
        "prophoto-rgb",
        "rec-2020"
      ].indexOf(r) === -1) throw new Error((0, Na.default)(10, r));
    } else n = n.split(",");
    return n = n.map((a) => parseFloat(a)), {
      type: o,
      values: n,
      colorSpace: r
    };
  }
  const Ti = (e) => {
    const t = it(e);
    return t.values.slice(0, 3).map((o, n) => t.type.indexOf("hsl") !== -1 && n !== 0 ? `${o}%` : o).join(" ");
  };
  Ae.colorChannel = Ti;
  const $d = (e, t) => {
    try {
      return Ti(e);
    } catch {
      return e;
    }
  };
  Ae.private_safeColorChannel = $d;
  function xo(e) {
    const { type: t, colorSpace: o } = e;
    let { values: n } = e;
    return t.indexOf("rgb") !== -1 ? n = n.map((r, a) => a < 3 ? parseInt(r, 10) : r) : t.indexOf("hsl") !== -1 && (n[1] = `${n[1]}%`, n[2] = `${n[2]}%`), t.indexOf("color") !== -1 ? n = `${o} ${n.join(" ")}` : n = `${n.join(", ")}`, `${t}(${n})`;
  }
  function kd(e) {
    if (e.indexOf("#") === 0) return e;
    const { values: t } = it(e);
    return `#${t.map((o, n) => Rd(n === 3 ? Math.round(255 * o) : o)).join("")}`;
  }
  function Mi(e) {
    e = it(e);
    const { values: t } = e, o = t[0], n = t[1] / 100, r = t[2] / 100, a = n * Math.min(r, 1 - r), s = (d, p = (d + o / 30) % 12) => r - a * Math.max(Math.min(p - 3, 9 - p, 1), -1);
    let l = "rgb";
    const c = [
      Math.round(s(0) * 255),
      Math.round(s(8) * 255),
      Math.round(s(4) * 255)
    ];
    return e.type === "hsla" && (l += "a", c.push(t[3])), xo({
      type: l,
      values: c
    });
  }
  function yn(e) {
    e = it(e);
    let t = e.type === "hsl" || e.type === "hsla" ? it(Mi(e)).values : e.values;
    return t = t.map((o) => (e.type !== "color" && (o /= 255), o <= 0.03928 ? o / 12.92 : ((o + 0.055) / 1.055) ** 2.4)), Number((0.2126 * t[0] + 0.7152 * t[1] + 0.0722 * t[2]).toFixed(3));
  }
  function wd(e, t) {
    const o = yn(e), n = yn(t);
    return (Math.max(o, n) + 0.05) / (Math.min(o, n) + 0.05);
  }
  function _i(e, t) {
    return e = it(e), t = Zr(t), (e.type === "rgb" || e.type === "hsl") && (e.type += "a"), e.type === "color" ? e.values[3] = `/${t}` : e.values[3] = t, xo(e);
  }
  function Pd(e, t, o) {
    try {
      return _i(e, t);
    } catch {
      return e;
    }
  }
  function Jr(e, t) {
    if (e = it(e), t = Zr(t), e.type.indexOf("hsl") !== -1) e.values[2] *= 1 - t;
    else if (e.type.indexOf("rgb") !== -1 || e.type.indexOf("color") !== -1) for (let o = 0; o < 3; o += 1) e.values[o] *= 1 - t;
    return xo(e);
  }
  function Ed(e, t, o) {
    try {
      return Jr(e, t);
    } catch {
      return e;
    }
  }
  function Qr(e, t) {
    if (e = it(e), t = Zr(t), e.type.indexOf("hsl") !== -1) e.values[2] += (100 - e.values[2]) * t;
    else if (e.type.indexOf("rgb") !== -1) for (let o = 0; o < 3; o += 1) e.values[o] += (255 - e.values[o]) * t;
    else if (e.type.indexOf("color") !== -1) for (let o = 0; o < 3; o += 1) e.values[o] += (1 - e.values[o]) * t;
    return xo(e);
  }
  function Id(e, t, o) {
    try {
      return Qr(e, t);
    } catch {
      return e;
    }
  }
  function ji(e, t = 0.15) {
    return yn(e) > 0.5 ? Jr(e, t) : Qr(e, t);
  }
  function Td(e, t, o) {
    try {
      return ji(e, t);
    } catch {
      return e;
    }
  }
  function Md(e, t, o, n = 1) {
    const r = (c, d) => Math.round((c ** (1 / n) * (1 - o) + d ** (1 / n) * o) ** n), a = it(e), s = it(t), l = [
      r(a.values[0], s.values[0]),
      r(a.values[1], s.values[1]),
      r(a.values[2], s.values[2])
    ];
    return xo({
      type: "rgb",
      values: l
    });
  }
  const _d = [
    "mode",
    "contrastThreshold",
    "tonalOffset"
  ], La = {
    text: {
      primary: "rgba(0, 0, 0, 0.87)",
      secondary: "rgba(0, 0, 0, 0.6)",
      disabled: "rgba(0, 0, 0, 0.38)"
    },
    divider: "rgba(0, 0, 0, 0.12)",
    background: {
      paper: Ao.white,
      default: Ao.white
    },
    action: {
      active: "rgba(0, 0, 0, 0.54)",
      hover: "rgba(0, 0, 0, 0.04)",
      hoverOpacity: 0.04,
      selected: "rgba(0, 0, 0, 0.08)",
      selectedOpacity: 0.08,
      disabled: "rgba(0, 0, 0, 0.26)",
      disabledBackground: "rgba(0, 0, 0, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(0, 0, 0, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.12
    }
  }, mr = {
    text: {
      primary: Ao.white,
      secondary: "rgba(255, 255, 255, 0.7)",
      disabled: "rgba(255, 255, 255, 0.5)",
      icon: "rgba(255, 255, 255, 0.5)"
    },
    divider: "rgba(255, 255, 255, 0.12)",
    background: {
      paper: "#121212",
      default: "#121212"
    },
    action: {
      active: Ao.white,
      hover: "rgba(255, 255, 255, 0.08)",
      hoverOpacity: 0.08,
      selected: "rgba(255, 255, 255, 0.16)",
      selectedOpacity: 0.16,
      disabled: "rgba(255, 255, 255, 0.3)",
      disabledBackground: "rgba(255, 255, 255, 0.12)",
      disabledOpacity: 0.38,
      focus: "rgba(255, 255, 255, 0.12)",
      focusOpacity: 0.12,
      activatedOpacity: 0.24
    }
  };
  function za(e, t, o, n) {
    const r = n.light || n, a = n.dark || n * 1.5;
    e[t] || (e.hasOwnProperty(o) ? e[t] = e[o] : t === "light" ? e.light = xn(e.main, r) : t === "dark" && (e.dark = vn(e.main, a)));
  }
  function jd(e = "light") {
    return e === "dark" ? {
      main: Yt[200],
      light: Yt[50],
      dark: Yt[400]
    } : {
      main: Yt[700],
      light: Yt[400],
      dark: Yt[800]
    };
  }
  function Od(e = "light") {
    return e === "dark" ? {
      main: qt[200],
      light: qt[50],
      dark: qt[400]
    } : {
      main: qt[500],
      light: qt[300],
      dark: qt[700]
    };
  }
  function Ad(e = "light") {
    return e === "dark" ? {
      main: Kt[500],
      light: Kt[300],
      dark: Kt[700]
    } : {
      main: Kt[700],
      light: Kt[400],
      dark: Kt[800]
    };
  }
  function Nd(e = "light") {
    return e === "dark" ? {
      main: Xt[400],
      light: Xt[300],
      dark: Xt[700]
    } : {
      main: Xt[700],
      light: Xt[500],
      dark: Xt[900]
    };
  }
  function Ld(e = "light") {
    return e === "dark" ? {
      main: Zt[400],
      light: Zt[300],
      dark: Zt[700]
    } : {
      main: Zt[800],
      light: Zt[500],
      dark: Zt[900]
    };
  }
  function zd(e = "light") {
    return e === "dark" ? {
      main: Ro[400],
      light: Ro[300],
      dark: Ro[700]
    } : {
      main: "#ed6c02",
      light: Ro[500],
      dark: Ro[900]
    };
  }
  function Fd(e) {
    const { mode: t = "light", contrastThreshold: o = 3, tonalOffset: n = 0.2 } = e, r = K(e, _d), a = e.primary || jd(t), s = e.secondary || Od(t), l = e.error || Ad(t), c = e.info || Nd(t), d = e.success || Ld(t), p = e.warning || zd(t);
    function f(g) {
      return Cd(g, mr.text.primary) >= o ? mr.text.primary : La.text.primary;
    }
    const h = ({ color: g, name: C, mainShade: y = 500, lightShade: $ = 300, darkShade: b = 700 }) => {
      if (g = u({}, g), !g.main && g[y] && (g.main = g[y]), !g.hasOwnProperty("main")) throw new Error(Vt(11, C ? ` (${C})` : "", y));
      if (typeof g.main != "string") throw new Error(Vt(12, C ? ` (${C})` : "", JSON.stringify(g.main)));
      return za(g, "light", $, n), za(g, "dark", b, n), g.contrastText || (g.contrastText = f(g.main)), g;
    }, v = {
      dark: mr,
      light: La
    };
    return et(u({
      common: u({}, Ao),
      mode: t,
      primary: h({
        color: a,
        name: "primary"
      }),
      secondary: h({
        color: s,
        name: "secondary",
        mainShade: "A400",
        lightShade: "A200",
        darkShade: "A700"
      }),
      error: h({
        color: l,
        name: "error"
      }),
      warning: h({
        color: p,
        name: "warning"
      }),
      info: h({
        color: c,
        name: "info"
      }),
      success: h({
        color: d,
        name: "success"
      }),
      grey: Tl,
      contrastThreshold: o,
      getContrastText: f,
      augmentColor: h,
      tonalOffset: n
    }, v[t]), r);
  }
  const Bd = [
    "fontFamily",
    "fontSize",
    "fontWeightLight",
    "fontWeightRegular",
    "fontWeightMedium",
    "fontWeightBold",
    "htmlFontSize",
    "allVariants",
    "pxToRem"
  ];
  function Wd(e) {
    return Math.round(e * 1e5) / 1e5;
  }
  const Fa = {
    textTransform: "uppercase"
  }, Ba = '"Roboto", "Helvetica", "Arial", sans-serif';
  function Dd(e, t) {
    const o = typeof t == "function" ? t(e) : t, { fontFamily: n = Ba, fontSize: r = 14, fontWeightLight: a = 300, fontWeightRegular: s = 400, fontWeightMedium: l = 500, fontWeightBold: c = 700, htmlFontSize: d = 16, allVariants: p, pxToRem: f } = o, h = K(o, Bd), v = r / 14, m = f || ((y) => `${y / d * v}rem`), g = (y, $, b, x, S) => u({
      fontFamily: n,
      fontWeight: y,
      fontSize: m($),
      lineHeight: b
    }, n === Ba ? {
      letterSpacing: `${Wd(x / $)}em`
    } : {}, S, p), C = {
      h1: g(a, 96, 1.167, -1.5),
      h2: g(a, 60, 1.2, -0.5),
      h3: g(s, 48, 1.167, 0),
      h4: g(s, 34, 1.235, 0.25),
      h5: g(s, 24, 1.334, 0),
      h6: g(l, 20, 1.6, 0.15),
      subtitle1: g(s, 16, 1.75, 0.15),
      subtitle2: g(l, 14, 1.57, 0.1),
      body1: g(s, 16, 1.5, 0.15),
      body2: g(s, 14, 1.43, 0.15),
      button: g(l, 14, 1.75, 0.4, Fa),
      caption: g(s, 12, 1.66, 0.4),
      overline: g(s, 12, 2.66, 1, Fa),
      inherit: {
        fontFamily: "inherit",
        fontWeight: "inherit",
        fontSize: "inherit",
        lineHeight: "inherit",
        letterSpacing: "inherit"
      }
    };
    return et(u({
      htmlFontSize: d,
      pxToRem: m,
      fontFamily: n,
      fontSize: r,
      fontWeightLight: a,
      fontWeightRegular: s,
      fontWeightMedium: l,
      fontWeightBold: c
    }, C), h, {
      clone: false
    });
  }
  const Vd = 0.2, Ud = 0.14, Hd = 0.12;
  function Ee(...e) {
    return [
      `${e[0]}px ${e[1]}px ${e[2]}px ${e[3]}px rgba(0,0,0,${Vd})`,
      `${e[4]}px ${e[5]}px ${e[6]}px ${e[7]}px rgba(0,0,0,${Ud})`,
      `${e[8]}px ${e[9]}px ${e[10]}px ${e[11]}px rgba(0,0,0,${Hd})`
    ].join(",");
  }
  const Gd = [
    "none",
    Ee(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0),
    Ee(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0),
    Ee(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0),
    Ee(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0),
    Ee(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0),
    Ee(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0),
    Ee(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1),
    Ee(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2),
    Ee(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2),
    Ee(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3),
    Ee(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3),
    Ee(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4),
    Ee(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4),
    Ee(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4),
    Ee(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5),
    Ee(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5),
    Ee(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5),
    Ee(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6),
    Ee(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6),
    Ee(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7),
    Ee(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7),
    Ee(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7),
    Ee(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8),
    Ee(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)
  ], Kd = [
    "duration",
    "easing",
    "delay"
  ], qd = {
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
  }, Oi = {
    shortest: 150,
    shorter: 200,
    short: 250,
    standard: 300,
    complex: 375,
    enteringScreen: 225,
    leavingScreen: 195
  };
  function Wa(e) {
    return `${Math.round(e)}ms`;
  }
  function Yd(e) {
    if (!e) return 0;
    const t = e / 36;
    return Math.round((4 + 15 * t ** 0.25 + t / 5) * 10);
  }
  function Xd(e) {
    const t = u({}, qd, e.easing), o = u({}, Oi, e.duration);
    return u({
      getAutoHeightDuration: Yd,
      create: (r = [
        "all"
      ], a = {}) => {
        const { duration: s = o.standard, easing: l = t.easeInOut, delay: c = 0 } = a;
        return K(a, Kd), (Array.isArray(r) ? r : [
          r
        ]).map((d) => `${d} ${typeof s == "string" ? s : Wa(s)} ${l} ${typeof c == "string" ? c : Wa(c)}`).join(",");
      }
    }, e, {
      easing: t,
      duration: o
    });
  }
  const Zd = {
    mobileStepper: 1e3,
    fab: 1050,
    speedDial: 1050,
    appBar: 1100,
    drawer: 1200,
    modal: 1300,
    snackbar: 1400,
    tooltip: 1500
  }, Jd = [
    "breakpoints",
    "mixins",
    "spacing",
    "palette",
    "transitions",
    "typography",
    "shape"
  ];
  function Qd(e = {}, ...t) {
    const { mixins: o = {}, palette: n = {}, transitions: r = {}, typography: a = {} } = e, s = K(e, Jd);
    if (e.vars && e.generateCssVars === void 0) throw new Error(Vt(18));
    const l = Fd(n), c = Gr(e);
    let d = et(c, {
      mixins: vd(c.breakpoints, o),
      palette: l,
      shadows: Gd.slice(),
      typography: Dd(l, a),
      transitions: Xd(r),
      zIndex: u({}, Zd)
    });
    return d = et(d, s), d = t.reduce((p, f) => et(p, f), d), d.unstable_sxConfig = u({}, Bo, s == null ? void 0 : s.unstable_sxConfig), d.unstable_sx = function(f) {
      return _n({
        sx: f,
        theme: this
      });
    }, d;
  }
  const ea = Qd();
  await I("react");
  function Hn() {
    const e = di(ea);
    return e[Wr] || e;
  }
  var Do = {};
  const eu = Pt(dl);
  var hr = {
    exports: {}
  }, Da;
  function tu() {
    return Da || (Da = 1, function(e) {
      function t(o, n) {
        if (o == null) return {};
        var r = {};
        for (var a in o) if ({}.hasOwnProperty.call(o, a)) {
          if (n.indexOf(a) !== -1) continue;
          r[a] = o[a];
        }
        return r;
      }
      e.exports = t, e.exports.__esModule = true, e.exports.default = e.exports;
    }(hr)), hr.exports;
  }
  const ou = Pt(Bl), nu = Pt(Wl), ru = Pt(Gl), au = Pt(qc), su = Pt(jc), iu = Pt(Wc);
  var yo = Pi;
  Object.defineProperty(Do, "__esModule", {
    value: true
  });
  var lu = Do.default = Cu;
  Do.shouldForwardProp = un;
  Do.systemDefaultTheme = void 0;
  var nt = yo(eu), Ar = yo(tu()), Cn = hu(ou), cu = nu;
  yo(ru);
  yo(au);
  var du = yo(su), uu = yo(iu);
  const pu = [
    "ownerState"
  ], fu = [
    "variants"
  ], mu = [
    "name",
    "slot",
    "skipVariantsResolver",
    "skipSx",
    "overridesResolver"
  ];
  function Ai(e) {
    if (typeof WeakMap != "function") return null;
    var t = /* @__PURE__ */ new WeakMap(), o = /* @__PURE__ */ new WeakMap();
    return (Ai = function(n) {
      return n ? o : t;
    })(e);
  }
  function hu(e, t) {
    if (e && e.__esModule) return e;
    if (e === null || typeof e != "object" && typeof e != "function") return {
      default: e
    };
    var o = Ai(t);
    if (o && o.has(e)) return o.get(e);
    var n = {
      __proto__: null
    }, r = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for (var a in e) if (a !== "default" && Object.prototype.hasOwnProperty.call(e, a)) {
      var s = r ? Object.getOwnPropertyDescriptor(e, a) : null;
      s && (s.get || s.set) ? Object.defineProperty(n, a, s) : n[a] = e[a];
    }
    return n.default = e, o && o.set(e, n), n;
  }
  function gu(e) {
    return Object.keys(e).length === 0;
  }
  function bu(e) {
    return typeof e == "string" && e.charCodeAt(0) > 96;
  }
  function un(e) {
    return e !== "ownerState" && e !== "theme" && e !== "sx" && e !== "as";
  }
  function Va(e, t) {
    return t && e && typeof e == "object" && e.styles && !e.styles.startsWith("@layer") && (e.styles = `@layer ${t}{${String(e.styles)}}`), e;
  }
  const vu = Do.systemDefaultTheme = (0, du.default)(), xu = (e) => e && e.charAt(0).toLowerCase() + e.slice(1);
  function Uo({ defaultTheme: e, theme: t, themeId: o }) {
    return gu(t) ? e : t[o] || t;
  }
  function yu(e) {
    return e ? (t, o) => o[e] : null;
  }
  function pn(e, t, o) {
    let { ownerState: n } = t, r = (0, Ar.default)(t, pu);
    const a = typeof e == "function" ? e((0, nt.default)({
      ownerState: n
    }, r)) : e;
    if (Array.isArray(a)) return a.flatMap((s) => pn(s, (0, nt.default)({
      ownerState: n
    }, r), o));
    if (a && typeof a == "object" && Array.isArray(a.variants)) {
      const { variants: s = [] } = a;
      let c = (0, Ar.default)(a, fu);
      return s.forEach((d) => {
        let p = true;
        if (typeof d.props == "function" ? p = d.props((0, nt.default)({
          ownerState: n
        }, r, n)) : Object.keys(d.props).forEach((f) => {
          (n == null ? void 0 : n[f]) !== d.props[f] && r[f] !== d.props[f] && (p = false);
        }), p) {
          Array.isArray(c) || (c = [
            c
          ]);
          const f = typeof d.style == "function" ? d.style((0, nt.default)({
            ownerState: n
          }, r, n)) : d.style;
          c.push(o ? Va((0, Cn.internal_serializeStyles)(f), o) : f);
        }
      }), c;
    }
    return o ? Va((0, Cn.internal_serializeStyles)(a), o) : a;
  }
  function Cu(e = {}) {
    const { themeId: t, defaultTheme: o = vu, rootShouldForwardProp: n = un, slotShouldForwardProp: r = un } = e, a = (s) => (0, uu.default)((0, nt.default)({}, s, {
      theme: Uo((0, nt.default)({}, s, {
        defaultTheme: o,
        themeId: t
      }))
    }));
    return a.__mui_systemSx = true, (s, l = {}) => {
      (0, Cn.internal_processStyles)(s, (R) => R.filter((k) => !(k != null && k.__mui_systemSx)));
      const { name: c, slot: d, skipVariantsResolver: p, skipSx: f, overridesResolver: h = yu(xu(d)) } = l, v = (0, Ar.default)(l, mu), m = c && c.startsWith("Mui") || d ? "components" : "custom", g = p !== void 0 ? p : d && d !== "Root" && d !== "root" || false, C = f || false;
      let y, $ = un;
      d === "Root" || d === "root" ? $ = n : d ? $ = r : bu(s) && ($ = void 0);
      const b = (0, Cn.default)(s, (0, nt.default)({
        shouldForwardProp: $,
        label: y
      }, v)), x = (R) => typeof R == "function" && R.__emotion_real !== R || (0, cu.isPlainObject)(R) ? (k) => {
        const z = Uo({
          theme: k.theme,
          defaultTheme: o,
          themeId: t
        });
        return pn(R, (0, nt.default)({}, k, {
          theme: z
        }), z.modularCssLayers ? m : void 0);
      } : R, S = (R, ...k) => {
        let z = x(R);
        const j = k ? k.map(x) : [];
        c && h && j.push((N) => {
          const T = Uo((0, nt.default)({}, N, {
            defaultTheme: o,
            themeId: t
          }));
          if (!T.components || !T.components[c] || !T.components[c].styleOverrides) return null;
          const M = T.components[c].styleOverrides, P = {};
          return Object.entries(M).forEach(([L, A]) => {
            P[L] = pn(A, (0, nt.default)({}, N, {
              theme: T
            }), T.modularCssLayers ? "theme" : void 0);
          }), h(N, P);
        }), c && !g && j.push((N) => {
          var T;
          const M = Uo((0, nt.default)({}, N, {
            defaultTheme: o,
            themeId: t
          })), P = M == null || (T = M.components) == null || (T = T[c]) == null ? void 0 : T.variants;
          return pn({
            variants: P
          }, (0, nt.default)({}, N, {
            theme: M
          }), M.modularCssLayers ? "theme" : void 0);
        }), C || j.push(a);
        const O = j.length - k.length;
        if (Array.isArray(R) && O > 0) {
          const N = new Array(O).fill("");
          z = [
            ...R,
            ...N
          ], z.raw = [
            ...R.raw,
            ...N
          ];
        }
        const F = b(z, ...j);
        return s.muiName && (F.muiName = s.muiName), F;
      };
      return b.withConfig && (S.withConfig = b.withConfig), S;
    };
  }
  function Gn(e) {
    return e !== "ownerState" && e !== "theme" && e !== "sx" && e !== "as";
  }
  const qe = (e) => Gn(e) && e !== "classes", W = lu({
    themeId: Wr,
    defaultTheme: ea,
    rootShouldForwardProp: qe
  }), Ua = (e) => {
    let t;
    return e < 1 ? t = 5.11916 * e ** 2 : t = 4.5 * Math.log(e + 1) + 2, (t / 100).toFixed(2);
  };
  await I("react");
  function ne(e) {
    return bd(e);
  }
  function Su(e) {
    return te("MuiSvgIcon", e);
  }
  ee("MuiSvgIcon", [
    "root",
    "colorPrimary",
    "colorSecondary",
    "colorAction",
    "colorError",
    "colorDisabled",
    "fontSizeInherit",
    "fontSizeSmall",
    "fontSizeMedium",
    "fontSizeLarge"
  ]);
  const Ru = [
    "children",
    "className",
    "color",
    "component",
    "fontSize",
    "htmlColor",
    "inheritViewBox",
    "titleAccess",
    "viewBox"
  ], Ha = await I("react"), $u = (e) => {
    const { color: t, fontSize: o, classes: n } = e, r = {
      root: [
        "root",
        t !== "inherit" && `color${B(t)}`,
        `fontSize${B(o)}`
      ]
    };
    return oe(r, Su, n);
  }, ku = W("svg", {
    name: "MuiSvgIcon",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        o.color !== "inherit" && t[`color${B(o.color)}`],
        t[`fontSize${B(o.fontSize)}`]
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    var o, n, r, a, s, l, c, d, p, f, h, v, m;
    return {
      userSelect: "none",
      width: "1em",
      height: "1em",
      display: "inline-block",
      fill: t.hasSvgAsChild ? void 0 : "currentColor",
      flexShrink: 0,
      transition: (o = e.transitions) == null || (n = o.create) == null ? void 0 : n.call(o, "fill", {
        duration: (r = e.transitions) == null || (r = r.duration) == null ? void 0 : r.shorter
      }),
      fontSize: {
        inherit: "inherit",
        small: ((a = e.typography) == null || (s = a.pxToRem) == null ? void 0 : s.call(a, 20)) || "1.25rem",
        medium: ((l = e.typography) == null || (c = l.pxToRem) == null ? void 0 : c.call(l, 24)) || "1.5rem",
        large: ((d = e.typography) == null || (p = d.pxToRem) == null ? void 0 : p.call(d, 35)) || "2.1875rem"
      }[t.fontSize],
      color: (f = (h = (e.vars || e).palette) == null || (h = h[t.color]) == null ? void 0 : h.main) != null ? f : {
        action: (v = (e.vars || e).palette) == null || (v = v.action) == null ? void 0 : v.active,
        disabled: (m = (e.vars || e).palette) == null || (m = m.action) == null ? void 0 : m.disabled,
        inherit: void 0
      }[t.color]
    };
  }), Nr = Ha.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiSvgIcon"
    }), { children: r, className: a, color: s = "inherit", component: l = "svg", fontSize: c = "medium", htmlColor: d, inheritViewBox: p = false, titleAccess: f, viewBox: h = "0 0 24 24" } = n, v = K(n, Ru), m = Ha.isValidElement(r) && r.type === "svg", g = u({}, n, {
      color: s,
      component: l,
      fontSize: c,
      instanceFontSize: t.fontSize,
      inheritViewBox: p,
      viewBox: h,
      hasSvgAsChild: m
    }), C = {};
    p || (C.viewBox = h);
    const y = $u(g);
    return i.jsxs(ku, u({
      as: l,
      className: G(y.root, a),
      focusable: "false",
      color: d,
      "aria-hidden": f ? void 0 : true,
      role: f ? "img" : void 0,
      ref: o
    }, C, v, m && r.props, {
      ownerState: g,
      children: [
        m ? r.props.children : r,
        f ? i.jsx("title", {
          children: f
        }) : null
      ]
    }));
  });
  Nr.muiName = "SvgIcon";
  const Ga = await I("react");
  function Ge(e, t) {
    function o(n, r) {
      return i.jsx(Nr, u({
        "data-testid": `${t}Icon`,
        ref: r
      }, n, {
        children: e
      }));
    }
    return o.muiName = Nr.muiName, Ga.memo(Ga.forwardRef(o));
  }
  const Ka = {
    disabled: false
  }, wu = await I("react"), Sn = wu.createContext(null);
  var Pu = function(t) {
    return t.scrollTop;
  };
  const Ho = await I("react"), Go = await I("react-dom");
  var To = "unmounted", Ft = "exited", Bt = "entering", ro = "entered", Lr = "exiting", ft = function(e) {
    Xs(t, e);
    function t(n, r) {
      var a;
      a = e.call(this, n, r) || this;
      var s = r, l = s && !s.isMounting ? n.enter : n.appear, c;
      return a.appearStatus = null, n.in ? l ? (c = Ft, a.appearStatus = Bt) : c = ro : n.unmountOnExit || n.mountOnEnter ? c = To : c = Ft, a.state = {
        status: c
      }, a.nextCallback = null, a;
    }
    t.getDerivedStateFromProps = function(r, a) {
      var s = r.in;
      return s && a.status === To ? {
        status: Ft
      } : null;
    };
    var o = t.prototype;
    return o.componentDidMount = function() {
      this.updateStatus(true, this.appearStatus);
    }, o.componentDidUpdate = function(r) {
      var a = null;
      if (r !== this.props) {
        var s = this.state.status;
        this.props.in ? s !== Bt && s !== ro && (a = Bt) : (s === Bt || s === ro) && (a = Lr);
      }
      this.updateStatus(false, a);
    }, o.componentWillUnmount = function() {
      this.cancelNextCallback();
    }, o.getTimeouts = function() {
      var r = this.props.timeout, a, s, l;
      return a = s = l = r, r != null && typeof r != "number" && (a = r.exit, s = r.enter, l = r.appear !== void 0 ? r.appear : s), {
        exit: a,
        enter: s,
        appear: l
      };
    }, o.updateStatus = function(r, a) {
      if (r === void 0 && (r = false), a !== null) if (this.cancelNextCallback(), a === Bt) {
        if (this.props.unmountOnExit || this.props.mountOnEnter) {
          var s = this.props.nodeRef ? this.props.nodeRef.current : Go.findDOMNode(this);
          s && Pu(s);
        }
        this.performEnter(r);
      } else this.performExit();
      else this.props.unmountOnExit && this.state.status === Ft && this.setState({
        status: To
      });
    }, o.performEnter = function(r) {
      var a = this, s = this.props.enter, l = this.context ? this.context.isMounting : r, c = this.props.nodeRef ? [
        l
      ] : [
        Go.findDOMNode(this),
        l
      ], d = c[0], p = c[1], f = this.getTimeouts(), h = l ? f.appear : f.enter;
      if (!r && !s || Ka.disabled) {
        this.safeSetState({
          status: ro
        }, function() {
          a.props.onEntered(d);
        });
        return;
      }
      this.props.onEnter(d, p), this.safeSetState({
        status: Bt
      }, function() {
        a.props.onEntering(d, p), a.onTransitionEnd(h, function() {
          a.safeSetState({
            status: ro
          }, function() {
            a.props.onEntered(d, p);
          });
        });
      });
    }, o.performExit = function() {
      var r = this, a = this.props.exit, s = this.getTimeouts(), l = this.props.nodeRef ? void 0 : Go.findDOMNode(this);
      if (!a || Ka.disabled) {
        this.safeSetState({
          status: Ft
        }, function() {
          r.props.onExited(l);
        });
        return;
      }
      this.props.onExit(l), this.safeSetState({
        status: Lr
      }, function() {
        r.props.onExiting(l), r.onTransitionEnd(s.exit, function() {
          r.safeSetState({
            status: Ft
          }, function() {
            r.props.onExited(l);
          });
        });
      });
    }, o.cancelNextCallback = function() {
      this.nextCallback !== null && (this.nextCallback.cancel(), this.nextCallback = null);
    }, o.safeSetState = function(r, a) {
      a = this.setNextCallback(a), this.setState(r, a);
    }, o.setNextCallback = function(r) {
      var a = this, s = true;
      return this.nextCallback = function(l) {
        s && (s = false, a.nextCallback = null, r(l));
      }, this.nextCallback.cancel = function() {
        s = false;
      }, this.nextCallback;
    }, o.onTransitionEnd = function(r, a) {
      this.setNextCallback(a);
      var s = this.props.nodeRef ? this.props.nodeRef.current : Go.findDOMNode(this), l = r == null && !this.props.addEndListener;
      if (!s || l) {
        setTimeout(this.nextCallback, 0);
        return;
      }
      if (this.props.addEndListener) {
        var c = this.props.nodeRef ? [
          this.nextCallback
        ] : [
          s,
          this.nextCallback
        ], d = c[0], p = c[1];
        this.props.addEndListener(d, p);
      }
      r != null && setTimeout(this.nextCallback, r);
    }, o.render = function() {
      var r = this.state.status;
      if (r === To) return null;
      var a = this.props, s = a.children;
      a.in, a.mountOnEnter, a.unmountOnExit, a.appear, a.enter, a.exit, a.timeout, a.addEndListener, a.onEnter, a.onEntering, a.onEntered, a.onExit, a.onExiting, a.onExited, a.nodeRef;
      var l = K(a, [
        "children",
        "in",
        "mountOnEnter",
        "unmountOnExit",
        "appear",
        "enter",
        "exit",
        "timeout",
        "addEndListener",
        "onEnter",
        "onEntering",
        "onEntered",
        "onExit",
        "onExiting",
        "onExited",
        "nodeRef"
      ]);
      return Ho.createElement(Sn.Provider, {
        value: null
      }, typeof s == "function" ? s(r, l) : Ho.cloneElement(Ho.Children.only(s), l));
    }, t;
  }(Ho.Component);
  ft.contextType = Sn;
  ft.propTypes = {};
  function Jt() {
  }
  ft.defaultProps = {
    in: false,
    mountOnEnter: false,
    unmountOnExit: false,
    appear: false,
    enter: true,
    exit: true,
    onEnter: Jt,
    onEntering: Jt,
    onEntered: Jt,
    onExit: Jt,
    onExiting: Jt,
    onExited: Jt
  };
  ft.UNMOUNTED = To;
  ft.EXITED = Ft;
  ft.ENTERING = Bt;
  ft.ENTERED = ro;
  ft.EXITING = Lr;
  function Eu(e) {
    if (e === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e;
  }
  const { Children: Iu, cloneElement: fn, isValidElement: mn } = await I("react");
  function ta(e, t) {
    var o = function(a) {
      return t && mn(a) ? t(a) : a;
    }, n = /* @__PURE__ */ Object.create(null);
    return e && Iu.map(e, function(r) {
      return r;
    }).forEach(function(r) {
      n[r.key] = o(r);
    }), n;
  }
  function Tu(e, t) {
    e = e || {}, t = t || {};
    function o(p) {
      return p in t ? t[p] : e[p];
    }
    var n = /* @__PURE__ */ Object.create(null), r = [];
    for (var a in e) a in t ? r.length && (n[a] = r, r = []) : r.push(a);
    var s, l = {};
    for (var c in t) {
      if (n[c]) for (s = 0; s < n[c].length; s++) {
        var d = n[c][s];
        l[n[c][s]] = o(d);
      }
      l[c] = o(c);
    }
    for (s = 0; s < r.length; s++) l[r[s]] = o(r[s]);
    return l;
  }
  function Wt(e, t, o) {
    return o[t] != null ? o[t] : e.props[t];
  }
  function Mu(e, t) {
    return ta(e.children, function(o) {
      return fn(o, {
        onExited: t.bind(null, o),
        in: true,
        appear: Wt(o, "appear", e),
        enter: Wt(o, "enter", e),
        exit: Wt(o, "exit", e)
      });
    });
  }
  function _u(e, t, o) {
    var n = ta(e.children), r = Tu(t, n);
    return Object.keys(r).forEach(function(a) {
      var s = r[a];
      if (mn(s)) {
        var l = a in t, c = a in n, d = t[a], p = mn(d) && !d.props.in;
        c && (!l || p) ? r[a] = fn(s, {
          onExited: o.bind(null, s),
          in: true,
          exit: Wt(s, "exit", e),
          enter: Wt(s, "enter", e)
        }) : !c && l && !p ? r[a] = fn(s, {
          in: false
        }) : c && l && mn(d) && (r[a] = fn(s, {
          onExited: o.bind(null, s),
          in: d.props.in,
          exit: Wt(s, "exit", e),
          enter: Wt(s, "enter", e)
        }));
      }
    }), r;
  }
  const Ko = await I("react");
  var ju = Object.values || function(e) {
    return Object.keys(e).map(function(t) {
      return e[t];
    });
  }, Ou = {
    component: "div",
    childFactory: function(t) {
      return t;
    }
  }, oa = function(e) {
    Xs(t, e);
    function t(n, r) {
      var a;
      a = e.call(this, n, r) || this;
      var s = a.handleExited.bind(Eu(a));
      return a.state = {
        contextValue: {
          isMounting: true
        },
        handleExited: s,
        firstRender: true
      }, a;
    }
    var o = t.prototype;
    return o.componentDidMount = function() {
      this.mounted = true, this.setState({
        contextValue: {
          isMounting: false
        }
      });
    }, o.componentWillUnmount = function() {
      this.mounted = false;
    }, t.getDerivedStateFromProps = function(r, a) {
      var s = a.children, l = a.handleExited, c = a.firstRender;
      return {
        children: c ? Mu(r, l) : _u(r, s, l),
        firstRender: false
      };
    }, o.handleExited = function(r, a) {
      var s = ta(this.props.children);
      r.key in s || (r.props.onExited && r.props.onExited(a), this.mounted && this.setState(function(l) {
        var c = u({}, l.children);
        return delete c[r.key], {
          children: c
        };
      }));
    }, o.render = function() {
      var r = this.props, a = r.component, s = r.childFactory, l = K(r, [
        "component",
        "childFactory"
      ]), c = this.state.contextValue, d = ju(this.state.children).map(s);
      return delete l.appear, delete l.enter, delete l.exit, a === null ? Ko.createElement(Sn.Provider, {
        value: c
      }, d) : Ko.createElement(Sn.Provider, {
        value: c
      }, Ko.createElement(a, l, d));
    }, t;
  }(Ko.Component);
  oa.propTypes = {};
  oa.defaultProps = Ou;
  const Ni = (e) => e.scrollTop;
  function co(e, t) {
    var o, n;
    const { timeout: r, easing: a, style: s = {} } = e;
    return {
      duration: (o = s.transitionDuration) != null ? o : typeof r == "number" ? r : r[t.mode] || 0,
      easing: (n = s.transitionTimingFunction) != null ? n : typeof a == "object" ? a[t.mode] : a,
      delay: s.transitionDelay
    };
  }
  function Au(e) {
    return te("MuiCollapse", e);
  }
  ee("MuiCollapse", [
    "root",
    "horizontal",
    "vertical",
    "entered",
    "hidden",
    "wrapper",
    "wrapperInner"
  ]);
  const Nu = [
    "addEndListener",
    "children",
    "className",
    "collapsedSize",
    "component",
    "easing",
    "in",
    "onEnter",
    "onEntered",
    "onEntering",
    "onExit",
    "onExited",
    "onExiting",
    "orientation",
    "style",
    "timeout",
    "TransitionComponent"
  ], qo = await I("react"), Lu = (e) => {
    const { orientation: t, classes: o } = e, n = {
      root: [
        "root",
        `${t}`
      ],
      entered: [
        "entered"
      ],
      hidden: [
        "hidden"
      ],
      wrapper: [
        "wrapper",
        `${t}`
      ],
      wrapperInner: [
        "wrapperInner",
        `${t}`
      ]
    };
    return oe(n, Au, o);
  }, zu = W("div", {
    name: "MuiCollapse",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        t[o.orientation],
        o.state === "entered" && t.entered,
        o.state === "exited" && !o.in && o.collapsedSize === "0px" && t.hidden
      ];
    }
  })(({ theme: e, ownerState: t }) => u({
    height: 0,
    overflow: "hidden",
    transition: e.transitions.create("height")
  }, t.orientation === "horizontal" && {
    height: "auto",
    width: 0,
    transition: e.transitions.create("width")
  }, t.state === "entered" && u({
    height: "auto",
    overflow: "visible"
  }, t.orientation === "horizontal" && {
    width: "auto"
  }), t.state === "exited" && !t.in && t.collapsedSize === "0px" && {
    visibility: "hidden"
  })), Fu = W("div", {
    name: "MuiCollapse",
    slot: "Wrapper",
    overridesResolver: (e, t) => t.wrapper
  })(({ ownerState: e }) => u({
    display: "flex",
    width: "100%"
  }, e.orientation === "horizontal" && {
    width: "auto",
    height: "100%"
  })), Bu = W("div", {
    name: "MuiCollapse",
    slot: "WrapperInner",
    overridesResolver: (e, t) => t.wrapperInner
  })(({ ownerState: e }) => u({
    width: "100%"
  }, e.orientation === "horizontal" && {
    width: "auto",
    height: "100%"
  })), Li = qo.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiCollapse"
    }), { addEndListener: r, children: a, className: s, collapsedSize: l = "0px", component: c, easing: d, in: p, onEnter: f, onEntered: h, onEntering: v, onExit: m, onExited: g, onExiting: C, orientation: y = "vertical", style: $, timeout: b = Oi.standard, TransitionComponent: x = ft } = n, S = K(n, Nu), R = u({}, n, {
      orientation: y,
      collapsedSize: l
    }), k = Lu(R), z = Hn(), j = Xr(), O = qo.useRef(null), F = qo.useRef(), N = typeof l == "number" ? `${l}px` : l, T = y === "horizontal", M = T ? "width" : "height", P = qo.useRef(null), L = _e(o, P), A = (V) => (de) => {
      if (V) {
        const he = P.current;
        de === void 0 ? V(he) : V(he, de);
      }
    }, _ = () => O.current ? O.current[T ? "clientWidth" : "clientHeight"] : 0, U = A((V, de) => {
      O.current && T && (O.current.style.position = "absolute"), V.style[M] = N, f && f(V, de);
    }), Q = A((V, de) => {
      const he = _();
      O.current && T && (O.current.style.position = "");
      const { duration: me, easing: Ie } = co({
        style: $,
        timeout: b,
        easing: d
      }, {
        mode: "enter"
      });
      if (b === "auto") {
        const ae = z.transitions.getAutoHeightDuration(he);
        V.style.transitionDuration = `${ae}ms`, F.current = ae;
      } else V.style.transitionDuration = typeof me == "string" ? me : `${me}ms`;
      V.style[M] = `${he}px`, V.style.transitionTimingFunction = Ie, v && v(V, de);
    }), be = A((V, de) => {
      V.style[M] = "auto", h && h(V, de);
    }), ve = A((V) => {
      V.style[M] = `${_()}px`, m && m(V);
    }), ce = A(g), Y = A((V) => {
      const de = _(), { duration: he, easing: me } = co({
        style: $,
        timeout: b,
        easing: d
      }, {
        mode: "exit"
      });
      if (b === "auto") {
        const Ie = z.transitions.getAutoHeightDuration(de);
        V.style.transitionDuration = `${Ie}ms`, F.current = Ie;
      } else V.style.transitionDuration = typeof he == "string" ? he : `${he}ms`;
      V.style[M] = N, V.style.transitionTimingFunction = me, C && C(V);
    }), H = (V) => {
      b === "auto" && j.start(F.current || 0, V), r && r(P.current, V);
    };
    return i.jsx(x, u({
      in: p,
      onEnter: U,
      onEntered: be,
      onEntering: Q,
      onExit: ve,
      onExited: ce,
      onExiting: Y,
      addEndListener: H,
      nodeRef: P,
      timeout: b === "auto" ? null : b
    }, S, {
      children: (V, de) => i.jsx(zu, u({
        as: c,
        className: G(k.root, s, {
          entered: k.entered,
          exited: !p && N === "0px" && k.hidden
        }[V]),
        style: u({
          [T ? "minWidth" : "minHeight"]: N
        }, $),
        ref: L
      }, de, {
        ownerState: u({}, R, {
          state: V
        }),
        children: i.jsx(Fu, {
          ownerState: u({}, R, {
            state: V
          }),
          className: k.wrapper,
          ref: O,
          children: i.jsx(Bu, {
            ownerState: u({}, R, {
              state: V
            }),
            className: k.wrapperInner,
            children: a
          })
        })
      }))
    }));
  });
  Li.muiSupportAuto = true;
  function Wu(e) {
    return te("MuiPaper", e);
  }
  ee("MuiPaper", [
    "root",
    "rounded",
    "outlined",
    "elevation",
    "elevation0",
    "elevation1",
    "elevation2",
    "elevation3",
    "elevation4",
    "elevation5",
    "elevation6",
    "elevation7",
    "elevation8",
    "elevation9",
    "elevation10",
    "elevation11",
    "elevation12",
    "elevation13",
    "elevation14",
    "elevation15",
    "elevation16",
    "elevation17",
    "elevation18",
    "elevation19",
    "elevation20",
    "elevation21",
    "elevation22",
    "elevation23",
    "elevation24"
  ]);
  const Du = [
    "className",
    "component",
    "elevation",
    "square",
    "variant"
  ], Vu = await I("react"), Uu = (e) => {
    const { square: t, elevation: o, variant: n, classes: r } = e, a = {
      root: [
        "root",
        n,
        !t && "rounded",
        n === "elevation" && `elevation${o}`
      ]
    };
    return oe(a, Wu, r);
  }, Hu = W("div", {
    name: "MuiPaper",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        t[o.variant],
        !o.square && t.rounded,
        o.variant === "elevation" && t[`elevation${o.elevation}`]
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    var o;
    return u({
      backgroundColor: (e.vars || e).palette.background.paper,
      color: (e.vars || e).palette.text.primary,
      transition: e.transitions.create("box-shadow")
    }, !t.square && {
      borderRadius: e.shape.borderRadius
    }, t.variant === "outlined" && {
      border: `1px solid ${(e.vars || e).palette.divider}`
    }, t.variant === "elevation" && u({
      boxShadow: (e.vars || e).shadows[t.elevation]
    }, !e.vars && e.palette.mode === "dark" && {
      backgroundImage: `linear-gradient(${pe("#fff", Ua(t.elevation))}, ${pe("#fff", Ua(t.elevation))})`
    }, e.vars && {
      backgroundImage: (o = e.vars.overlays) == null ? void 0 : o[t.elevation]
    }));
  }), Kn = Vu.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiPaper"
    }), { className: r, component: a = "div", elevation: s = 1, square: l = false, variant: c = "elevation" } = n, d = K(n, Du), p = u({}, n, {
      component: a,
      elevation: s,
      square: l,
      variant: c
    }), f = Uu(p);
    return i.jsx(Hu, u({
      as: a,
      ownerState: p,
      className: G(f.root, r),
      ref: o
    }, d));
  }), Gu = await I("react"), zi = Gu.createContext({}), Ku = [
    "className",
    "elementType",
    "ownerState",
    "externalForwardedProps",
    "getSlotOwnerState",
    "internalForwardedProps"
  ], qu = [
    "component",
    "slots",
    "slotProps"
  ], Yu = [
    "component"
  ];
  function Xu(e, t) {
    const { className: o, elementType: n, ownerState: r, externalForwardedProps: a, getSlotOwnerState: s, internalForwardedProps: l } = t, c = K(t, Ku), { component: d, slots: p = {
      [e]: void 0
    }, slotProps: f = {
      [e]: void 0
    } } = a;
    K(a, qu);
    const h = p[e] || n, v = Si(f[e], r), m = Ci(u({
      className: o
    }, c, {
      externalForwardedProps: void 0,
      externalSlotProps: v
    })), { props: { component: g }, internalRef: C } = m, y = K(m.props, Yu), $ = _e(C, v == null ? void 0 : v.ref, t.ref), b = s ? s(y) : {}, x = u({}, r, b), S = g, R = yi(h, u({}, e === "root", !p[e] && l, y, S && {
      as: S
    }, {
      ref: $
    }), x);
    return Object.keys(b).forEach((k) => {
      delete R[k];
    }), [
      h,
      R
    ];
  }
  function Zu(e) {
    return te("MuiAccordion", e);
  }
  const Yo = ee("MuiAccordion", [
    "root",
    "rounded",
    "expanded",
    "disabled",
    "gutters",
    "region"
  ]), Ju = [
    "children",
    "className",
    "defaultExpanded",
    "disabled",
    "disableGutters",
    "expanded",
    "onChange",
    "square",
    "slots",
    "slotProps",
    "TransitionComponent",
    "TransitionProps"
  ], Xo = await I("react"), Qu = (e) => {
    const { classes: t, square: o, expanded: n, disabled: r, disableGutters: a } = e;
    return oe({
      root: [
        "root",
        !o && "rounded",
        n && "expanded",
        r && "disabled",
        !a && "gutters"
      ],
      region: [
        "region"
      ]
    }, Zu, t);
  }, ep = W(Kn, {
    name: "MuiAccordion",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        {
          [`& .${Yo.region}`]: t.region
        },
        t.root,
        !o.square && t.rounded,
        !o.disableGutters && t.gutters
      ];
    }
  })(({ theme: e }) => {
    const t = {
      duration: e.transitions.duration.shortest
    };
    return {
      position: "relative",
      transition: e.transitions.create([
        "margin"
      ], t),
      overflowAnchor: "none",
      "&::before": {
        position: "absolute",
        left: 0,
        top: -1,
        right: 0,
        height: 1,
        content: '""',
        opacity: 1,
        backgroundColor: (e.vars || e).palette.divider,
        transition: e.transitions.create([
          "opacity",
          "background-color"
        ], t)
      },
      "&:first-of-type": {
        "&::before": {
          display: "none"
        }
      },
      [`&.${Yo.expanded}`]: {
        "&::before": {
          opacity: 0
        },
        "&:first-of-type": {
          marginTop: 0
        },
        "&:last-of-type": {
          marginBottom: 0
        },
        "& + &": {
          "&::before": {
            display: "none"
          }
        }
      },
      [`&.${Yo.disabled}`]: {
        backgroundColor: (e.vars || e).palette.action.disabledBackground
      }
    };
  }, ({ theme: e }) => ({
    variants: [
      {
        props: (t) => !t.square,
        style: {
          borderRadius: 0,
          "&:first-of-type": {
            borderTopLeftRadius: (e.vars || e).shape.borderRadius,
            borderTopRightRadius: (e.vars || e).shape.borderRadius
          },
          "&:last-of-type": {
            borderBottomLeftRadius: (e.vars || e).shape.borderRadius,
            borderBottomRightRadius: (e.vars || e).shape.borderRadius,
            "@supports (-ms-ime-align: auto)": {
              borderBottomLeftRadius: 0,
              borderBottomRightRadius: 0
            }
          }
        }
      },
      {
        props: (t) => !t.disableGutters,
        style: {
          [`&.${Yo.expanded}`]: {
            margin: "16px 0"
          }
        }
      }
    ]
  })), tp = Xo.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiAccordion"
    }), { children: r, className: a, defaultExpanded: s = false, disabled: l = false, disableGutters: c = false, expanded: d, onChange: p, square: f = false, slots: h = {}, slotProps: v = {}, TransitionComponent: m, TransitionProps: g } = n, C = K(n, Ju), [y, $] = No({
      controlled: d,
      default: s,
      name: "Accordion",
      state: "expanded"
    }), b = Xo.useCallback((T) => {
      $(!y), p && p(T, !y);
    }, [
      y,
      p,
      $
    ]), [x, ...S] = Xo.Children.toArray(r), R = Xo.useMemo(() => ({
      expanded: y,
      disabled: l,
      disableGutters: c,
      toggle: b
    }), [
      y,
      l,
      c,
      b
    ]), k = u({}, n, {
      square: f,
      disabled: l,
      disableGutters: c,
      expanded: y
    }), z = Qu(k), j = u({
      transition: m
    }, h), O = u({
      transition: g
    }, v), [F, N] = Xu("transition", {
      elementType: Li,
      externalForwardedProps: {
        slots: j,
        slotProps: O
      },
      ownerState: k
    });
    return i.jsxs(ep, u({
      className: G(z.root, a),
      ref: o,
      ownerState: k,
      square: f
    }, C, {
      children: [
        i.jsx(zi.Provider, {
          value: R,
          children: x
        }),
        i.jsx(F, u({
          in: y,
          timeout: "auto"
        }, N, {
          children: i.jsx("div", {
            "aria-labelledby": x.props.id,
            id: x.props["aria-controls"],
            role: "region",
            className: z.region,
            children: S
          })
        }))
      ]
    }));
  });
  function op(e) {
    return te("MuiAccordionDetails", e);
  }
  ee("MuiAccordionDetails", [
    "root"
  ]);
  const np = [
    "className"
  ], rp = await I("react"), ap = (e) => {
    const { classes: t } = e;
    return oe({
      root: [
        "root"
      ]
    }, op, t);
  }, sp = W("div", {
    name: "MuiAccordionDetails",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })(({ theme: e }) => ({
    padding: e.spacing(1, 2, 2)
  })), ip = rp.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiAccordionDetails"
    }), { className: r } = n, a = K(n, np), s = n, l = ap(s);
    return i.jsx(sp, u({
      className: G(l.root, r),
      ref: o,
      ownerState: s
    }, a));
  }), qa = await I("react");
  function lp(e) {
    const { className: t, classes: o, pulsate: n = false, rippleX: r, rippleY: a, rippleSize: s, in: l, onExited: c, timeout: d } = e, [p, f] = qa.useState(false), h = G(t, o.ripple, o.rippleVisible, n && o.ripplePulsate), v = {
      width: s,
      height: s,
      top: -(s / 2) + a,
      left: -(s / 2) + r
    }, m = G(o.child, p && o.childLeaving, n && o.childPulsate);
    return !l && !p && f(true), qa.useEffect(() => {
      if (!l && c != null) {
        const g = setTimeout(c, d);
        return () => {
          clearTimeout(g);
        };
      }
    }, [
      c,
      l,
      d
    ]), i.jsx("span", {
      className: h,
      style: v,
      children: i.jsx("span", {
        className: m
      })
    });
  }
  const rt = ee("MuiTouchRipple", [
    "root",
    "ripple",
    "rippleVisible",
    "ripplePulsate",
    "child",
    "childLeaving",
    "childPulsate"
  ]), cp = [
    "center",
    "classes",
    "className"
  ];
  let qn = (e) => e, Ya, Xa, Za, Ja;
  const Ze = await I("react"), zr = 550, dp = 80, up = vo(Ya || (Ya = qn`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`)), pp = vo(Xa || (Xa = qn`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`)), fp = vo(Za || (Za = qn`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`)), mp = W("span", {
    name: "MuiTouchRipple",
    slot: "Root"
  })({
    overflow: "hidden",
    pointerEvents: "none",
    position: "absolute",
    zIndex: 0,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: "inherit"
  }), hp = W(lp, {
    name: "MuiTouchRipple",
    slot: "Ripple"
  })(Ja || (Ja = qn`
  opacity: 0;
  position: absolute;

  &.${0} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  &.${0} {
    animation-duration: ${0}ms;
  }

  & .${0} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${0} {
    opacity: 0;
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  & .${0} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${0};
    animation-duration: 2500ms;
    animation-timing-function: ${0};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`), rt.rippleVisible, up, zr, ({ theme: e }) => e.transitions.easing.easeInOut, rt.ripplePulsate, ({ theme: e }) => e.transitions.duration.shorter, rt.child, rt.childLeaving, pp, zr, ({ theme: e }) => e.transitions.easing.easeInOut, rt.childPulsate, fp, ({ theme: e }) => e.transitions.easing.easeInOut), gp = Ze.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiTouchRipple"
    }), { center: r = false, classes: a = {}, className: s } = n, l = K(n, cp), [c, d] = Ze.useState([]), p = Ze.useRef(0), f = Ze.useRef(null);
    Ze.useEffect(() => {
      f.current && (f.current(), f.current = null);
    }, [
      c
    ]);
    const h = Ze.useRef(false), v = Xr(), m = Ze.useRef(null), g = Ze.useRef(null), C = Ze.useCallback((x) => {
      const { pulsate: S, rippleX: R, rippleY: k, rippleSize: z, cb: j } = x;
      d((O) => [
        ...O,
        i.jsx(hp, {
          classes: {
            ripple: G(a.ripple, rt.ripple),
            rippleVisible: G(a.rippleVisible, rt.rippleVisible),
            ripplePulsate: G(a.ripplePulsate, rt.ripplePulsate),
            child: G(a.child, rt.child),
            childLeaving: G(a.childLeaving, rt.childLeaving),
            childPulsate: G(a.childPulsate, rt.childPulsate)
          },
          timeout: zr,
          pulsate: S,
          rippleX: R,
          rippleY: k,
          rippleSize: z
        }, p.current)
      ]), p.current += 1, f.current = j;
    }, [
      a
    ]), y = Ze.useCallback((x = {}, S = {}, R = () => {
    }) => {
      const { pulsate: k = false, center: z = r || S.pulsate, fakeElement: j = false } = S;
      if ((x == null ? void 0 : x.type) === "mousedown" && h.current) {
        h.current = false;
        return;
      }
      (x == null ? void 0 : x.type) === "touchstart" && (h.current = true);
      const O = j ? null : g.current, F = O ? O.getBoundingClientRect() : {
        width: 0,
        height: 0,
        left: 0,
        top: 0
      };
      let N, T, M;
      if (z || x === void 0 || x.clientX === 0 && x.clientY === 0 || !x.clientX && !x.touches) N = Math.round(F.width / 2), T = Math.round(F.height / 2);
      else {
        const { clientX: P, clientY: L } = x.touches && x.touches.length > 0 ? x.touches[0] : x;
        N = Math.round(P - F.left), T = Math.round(L - F.top);
      }
      if (z) M = Math.sqrt((2 * F.width ** 2 + F.height ** 2) / 3), M % 2 === 0 && (M += 1);
      else {
        const P = Math.max(Math.abs((O ? O.clientWidth : 0) - N), N) * 2 + 2, L = Math.max(Math.abs((O ? O.clientHeight : 0) - T), T) * 2 + 2;
        M = Math.sqrt(P ** 2 + L ** 2);
      }
      x != null && x.touches ? m.current === null && (m.current = () => {
        C({
          pulsate: k,
          rippleX: N,
          rippleY: T,
          rippleSize: M,
          cb: R
        });
      }, v.start(dp, () => {
        m.current && (m.current(), m.current = null);
      })) : C({
        pulsate: k,
        rippleX: N,
        rippleY: T,
        rippleSize: M,
        cb: R
      });
    }, [
      r,
      C,
      v
    ]), $ = Ze.useCallback(() => {
      y({}, {
        pulsate: true
      });
    }, [
      y
    ]), b = Ze.useCallback((x, S) => {
      if (v.clear(), (x == null ? void 0 : x.type) === "touchend" && m.current) {
        m.current(), m.current = null, v.start(0, () => {
          b(x, S);
        });
        return;
      }
      m.current = null, d((R) => R.length > 0 ? R.slice(1) : R), f.current = S;
    }, [
      v
    ]);
    return Ze.useImperativeHandle(o, () => ({
      pulsate: $,
      start: y,
      stop: b
    }), [
      $,
      y,
      b
    ]), i.jsx(mp, u({
      className: G(rt.root, a.root, s),
      ref: g
    }, l, {
      children: i.jsx(oa, {
        component: null,
        exit: true,
        children: c
      })
    }));
  });
  function bp(e) {
    return te("MuiButtonBase", e);
  }
  const vp = ee("MuiButtonBase", [
    "root",
    "disabled",
    "focusVisible"
  ]), xp = [
    "action",
    "centerRipple",
    "children",
    "className",
    "component",
    "disabled",
    "disableRipple",
    "disableTouchRipple",
    "focusRipple",
    "focusVisibleClassName",
    "LinkComponent",
    "onBlur",
    "onClick",
    "onContextMenu",
    "onDragLeave",
    "onFocus",
    "onFocusVisible",
    "onKeyDown",
    "onKeyUp",
    "onMouseDown",
    "onMouseLeave",
    "onMouseUp",
    "onTouchEnd",
    "onTouchMove",
    "onTouchStart",
    "tabIndex",
    "TouchRippleProps",
    "touchRippleRef",
    "type"
  ], xt = await I("react"), yp = (e) => {
    const { disabled: t, focusVisible: o, focusVisibleClassName: n, classes: r } = e, s = oe({
      root: [
        "root",
        t && "disabled",
        o && "focusVisible"
      ]
    }, bp, r);
    return o && n && (s.root += ` ${n}`), s;
  }, Cp = W("button", {
    name: "MuiButtonBase",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    boxSizing: "border-box",
    WebkitTapHighlightColor: "transparent",
    backgroundColor: "transparent",
    outline: 0,
    border: 0,
    margin: 0,
    borderRadius: 0,
    padding: 0,
    cursor: "pointer",
    userSelect: "none",
    verticalAlign: "middle",
    MozAppearance: "none",
    WebkitAppearance: "none",
    textDecoration: "none",
    color: "inherit",
    "&::-moz-focus-inner": {
      borderStyle: "none"
    },
    [`&.${vp.disabled}`]: {
      pointerEvents: "none",
      cursor: "default"
    },
    "@media print": {
      colorAdjust: "exact"
    }
  }), kt = xt.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiButtonBase"
    }), { action: r, centerRipple: a = false, children: s, className: l, component: c = "button", disabled: d = false, disableRipple: p = false, disableTouchRipple: f = false, focusRipple: h = false, LinkComponent: v = "a", onBlur: m, onClick: g, onContextMenu: C, onDragLeave: y, onFocus: $, onFocusVisible: b, onKeyDown: x, onKeyUp: S, onMouseDown: R, onMouseLeave: k, onMouseUp: z, onTouchEnd: j, onTouchMove: O, onTouchStart: F, tabIndex: N = 0, TouchRippleProps: T, touchRippleRef: M, type: P } = n, L = K(n, xp), A = xt.useRef(null), _ = xt.useRef(null), U = _e(_, M), { isFocusVisibleRef: Q, onFocus: be, onBlur: ve, ref: ce } = vi(), [Y, H] = xt.useState(false);
    d && Y && H(false), xt.useImperativeHandle(r, () => ({
      focusVisible: () => {
        H(true), A.current.focus();
      }
    }), []);
    const [V, de] = xt.useState(false);
    xt.useEffect(() => {
      de(true);
    }, []);
    const he = V && !p && !d;
    xt.useEffect(() => {
      Y && h && !p && V && _.current.pulsate();
    }, [
      p,
      h,
      Y,
      V
    ]);
    function me(w, q, re = f) {
      return ht((se) => (q && q(se), !re && _.current && _.current[w](se), true));
    }
    const Ie = me("start", R), ae = me("stop", C), Se = me("stop", y), J = me("stop", z), X = me("stop", (w) => {
      Y && w.preventDefault(), k && k(w);
    }), Z = me("start", F), Ne = me("stop", j), je = me("stop", O), Pe = me("stop", (w) => {
      ve(), Q.current === false && H(false), m && m(w);
    }, false), We = ht((w) => {
      A.current || (A.current = w.currentTarget), be(w), Q.current === true && (H(true), b && b(w)), $ && $(w);
    }), Ce = () => {
      const w = A.current;
      return c && c !== "button" && !(w.tagName === "A" && w.href);
    }, xe = xt.useRef(false), Ye = ht((w) => {
      h && !xe.current && Y && _.current && w.key === " " && (xe.current = true, _.current.stop(w, () => {
        _.current.start(w);
      })), w.target === w.currentTarget && Ce() && w.key === " " && w.preventDefault(), x && x(w), w.target === w.currentTarget && Ce() && w.key === "Enter" && !d && (w.preventDefault(), g && g(w));
    }), ze = ht((w) => {
      h && w.key === " " && _.current && Y && !w.defaultPrevented && (xe.current = false, _.current.stop(w, () => {
        _.current.pulsate(w);
      })), S && S(w), g && w.target === w.currentTarget && Ce() && w.key === " " && !w.defaultPrevented && g(w);
    });
    let Re = c;
    Re === "button" && (L.href || L.to) && (Re = v);
    const Xe = {};
    Re === "button" ? (Xe.type = P === void 0 ? "button" : P, Xe.disabled = d) : (!L.href && !L.to && (Xe.role = "button"), d && (Xe["aria-disabled"] = d));
    const tt = _e(o, ce, A), De = u({}, n, {
      centerRipple: a,
      component: c,
      disabled: d,
      disableRipple: p,
      disableTouchRipple: f,
      focusRipple: h,
      tabIndex: N,
      focusVisible: Y
    }), E = yp(De);
    return i.jsxs(Cp, u({
      as: Re,
      className: G(E.root, l),
      ownerState: De,
      onBlur: Pe,
      onClick: g,
      onContextMenu: ae,
      onFocus: We,
      onKeyDown: Ye,
      onKeyUp: ze,
      onMouseDown: Ie,
      onMouseLeave: X,
      onMouseUp: J,
      onDragLeave: Se,
      onTouchEnd: Ne,
      onTouchMove: je,
      onTouchStart: Z,
      ref: tt,
      tabIndex: d ? -1 : N,
      type: P
    }, Xe, L, {
      children: [
        s,
        he ? i.jsx(gp, u({
          ref: U,
          center: a
        }, T)) : null
      ]
    }));
  });
  function Sp(e) {
    return te("MuiAccordionSummary", e);
  }
  const io = ee("MuiAccordionSummary", [
    "root",
    "expanded",
    "focusVisible",
    "disabled",
    "gutters",
    "contentGutters",
    "content",
    "expandIconWrapper"
  ]), Rp = [
    "children",
    "className",
    "expandIcon",
    "focusVisibleClassName",
    "onClick"
  ], Qa = await I("react"), $p = (e) => {
    const { classes: t, expanded: o, disabled: n, disableGutters: r } = e;
    return oe({
      root: [
        "root",
        o && "expanded",
        n && "disabled",
        !r && "gutters"
      ],
      focusVisible: [
        "focusVisible"
      ],
      content: [
        "content",
        o && "expanded",
        !r && "contentGutters"
      ],
      expandIconWrapper: [
        "expandIconWrapper",
        o && "expanded"
      ]
    }, Sp, t);
  }, kp = W(kt, {
    name: "MuiAccordionSummary",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })(({ theme: e }) => {
    const t = {
      duration: e.transitions.duration.shortest
    };
    return {
      display: "flex",
      minHeight: 48,
      padding: e.spacing(0, 2),
      transition: e.transitions.create([
        "min-height",
        "background-color"
      ], t),
      [`&.${io.focusVisible}`]: {
        backgroundColor: (e.vars || e).palette.action.focus
      },
      [`&.${io.disabled}`]: {
        opacity: (e.vars || e).palette.action.disabledOpacity
      },
      [`&:hover:not(.${io.disabled})`]: {
        cursor: "pointer"
      },
      variants: [
        {
          props: (o) => !o.disableGutters,
          style: {
            [`&.${io.expanded}`]: {
              minHeight: 64
            }
          }
        }
      ]
    };
  }), wp = W("div", {
    name: "MuiAccordionSummary",
    slot: "Content",
    overridesResolver: (e, t) => t.content
  })(({ theme: e }) => ({
    display: "flex",
    flexGrow: 1,
    margin: "12px 0",
    variants: [
      {
        props: (t) => !t.disableGutters,
        style: {
          transition: e.transitions.create([
            "margin"
          ], {
            duration: e.transitions.duration.shortest
          }),
          [`&.${io.expanded}`]: {
            margin: "20px 0"
          }
        }
      }
    ]
  })), Pp = W("div", {
    name: "MuiAccordionSummary",
    slot: "ExpandIconWrapper",
    overridesResolver: (e, t) => t.expandIconWrapper
  })(({ theme: e }) => ({
    display: "flex",
    color: (e.vars || e).palette.action.active,
    transform: "rotate(0deg)",
    transition: e.transitions.create("transform", {
      duration: e.transitions.duration.shortest
    }),
    [`&.${io.expanded}`]: {
      transform: "rotate(180deg)"
    }
  })), Ep = Qa.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiAccordionSummary"
    }), { children: r, className: a, expandIcon: s, focusVisibleClassName: l, onClick: c } = n, d = K(n, Rp), { disabled: p = false, disableGutters: f, expanded: h, toggle: v } = Qa.useContext(zi), m = (y) => {
      v && v(y), c && c(y);
    }, g = u({}, n, {
      expanded: h,
      disabled: p,
      disableGutters: f
    }), C = $p(g);
    return i.jsxs(kp, u({
      focusRipple: false,
      disableRipple: true,
      disabled: p,
      component: "div",
      "aria-expanded": h,
      className: G(C.root, a),
      focusVisibleClassName: G(C.focusVisible, l),
      onClick: m,
      ref: o,
      ownerState: g
    }, d, {
      children: [
        i.jsx(wp, {
          className: C.content,
          ownerState: g,
          children: r
        }),
        s && i.jsx(Pp, {
          className: C.expandIconWrapper,
          ownerState: g,
          children: s
        })
      ]
    }));
  });
  function Ip(e) {
    return te("MuiIconButton", e);
  }
  const Tp = ee("MuiIconButton", [
    "root",
    "disabled",
    "colorInherit",
    "colorPrimary",
    "colorSecondary",
    "colorError",
    "colorInfo",
    "colorSuccess",
    "colorWarning",
    "edgeStart",
    "edgeEnd",
    "sizeSmall",
    "sizeMedium",
    "sizeLarge"
  ]), Mp = [
    "edge",
    "children",
    "className",
    "color",
    "disabled",
    "disableFocusRipple",
    "size"
  ], _p = await I("react"), jp = (e) => {
    const { classes: t, disabled: o, color: n, edge: r, size: a } = e, s = {
      root: [
        "root",
        o && "disabled",
        n !== "default" && `color${B(n)}`,
        r && `edge${B(r)}`,
        `size${B(a)}`
      ]
    };
    return oe(s, Ip, t);
  }, Op = W(kt, {
    name: "MuiIconButton",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        o.color !== "default" && t[`color${B(o.color)}`],
        o.edge && t[`edge${B(o.edge)}`],
        t[`size${B(o.size)}`]
      ];
    }
  })(({ theme: e, ownerState: t }) => u({
    textAlign: "center",
    flex: "0 0 auto",
    fontSize: e.typography.pxToRem(24),
    padding: 8,
    borderRadius: "50%",
    overflow: "visible",
    color: (e.vars || e).palette.action.active,
    transition: e.transitions.create("background-color", {
      duration: e.transitions.duration.shortest
    })
  }, !t.disableRipple && {
    "&:hover": {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.action.activeChannel} / ${e.vars.palette.action.hoverOpacity})` : pe(e.palette.action.active, e.palette.action.hoverOpacity),
      "@media (hover: none)": {
        backgroundColor: "transparent"
      }
    }
  }, t.edge === "start" && {
    marginLeft: t.size === "small" ? -3 : -12
  }, t.edge === "end" && {
    marginRight: t.size === "small" ? -3 : -12
  }), ({ theme: e, ownerState: t }) => {
    var o;
    const n = (o = (e.vars || e).palette) == null ? void 0 : o[t.color];
    return u({}, t.color === "inherit" && {
      color: "inherit"
    }, t.color !== "inherit" && t.color !== "default" && u({
      color: n == null ? void 0 : n.main
    }, !t.disableRipple && {
      "&:hover": u({}, n && {
        backgroundColor: e.vars ? `rgba(${n.mainChannel} / ${e.vars.palette.action.hoverOpacity})` : pe(n.main, e.palette.action.hoverOpacity)
      }, {
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      })
    }), t.size === "small" && {
      padding: 5,
      fontSize: e.typography.pxToRem(18)
    }, t.size === "large" && {
      padding: 12,
      fontSize: e.typography.pxToRem(28)
    }, {
      [`&.${Tp.disabled}`]: {
        backgroundColor: "transparent",
        color: (e.vars || e).palette.action.disabled
      }
    });
  }), na = _p.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiIconButton"
    }), { edge: r = false, children: a, className: s, color: l = "default", disabled: c = false, disableFocusRipple: d = false, size: p = "medium" } = n, f = K(n, Mp), h = u({}, n, {
      edge: r,
      color: l,
      disabled: c,
      disableFocusRipple: d,
      size: p
    }), v = jp(h);
    return i.jsx(Op, u({
      className: G(v.root, s),
      centerRipple: true,
      focusRipple: !d,
      disabled: c,
      ref: o
    }, f, {
      ownerState: h,
      children: a
    }));
  });
  function Ap(e) {
    return te("MuiTypography", e);
  }
  ee("MuiTypography", [
    "root",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "subtitle1",
    "subtitle2",
    "body1",
    "body2",
    "inherit",
    "button",
    "caption",
    "overline",
    "alignLeft",
    "alignRight",
    "alignCenter",
    "alignJustify",
    "noWrap",
    "gutterBottom",
    "paragraph"
  ]);
  const Np = [
    "align",
    "className",
    "component",
    "gutterBottom",
    "noWrap",
    "paragraph",
    "variant",
    "variantMapping"
  ], Lp = await I("react"), zp = (e) => {
    const { align: t, gutterBottom: o, noWrap: n, paragraph: r, variant: a, classes: s } = e, l = {
      root: [
        "root",
        a,
        e.align !== "inherit" && `align${B(t)}`,
        o && "gutterBottom",
        n && "noWrap",
        r && "paragraph"
      ]
    };
    return oe(l, Ap, s);
  }, Fp = W("span", {
    name: "MuiTypography",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        o.variant && t[o.variant],
        o.align !== "inherit" && t[`align${B(o.align)}`],
        o.noWrap && t.noWrap,
        o.gutterBottom && t.gutterBottom,
        o.paragraph && t.paragraph
      ];
    }
  })(({ theme: e, ownerState: t }) => u({
    margin: 0
  }, t.variant === "inherit" && {
    font: "inherit"
  }, t.variant !== "inherit" && e.typography[t.variant], t.align !== "inherit" && {
    textAlign: t.align
  }, t.noWrap && {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  }, t.gutterBottom && {
    marginBottom: "0.35em"
  }, t.paragraph && {
    marginBottom: 16
  })), es = {
    h1: "h1",
    h2: "h2",
    h3: "h3",
    h4: "h4",
    h5: "h5",
    h6: "h6",
    subtitle1: "h6",
    subtitle2: "h6",
    body1: "p",
    body2: "p",
    inherit: "p"
  }, Bp = {
    primary: "primary.main",
    textPrimary: "text.primary",
    secondary: "secondary.main",
    textSecondary: "text.secondary",
    error: "error.main"
  }, Wp = (e) => Bp[e] || e, fe = Lp.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiTypography"
    }), r = Wp(n.color), a = ui(u({}, n, {
      color: r
    })), { align: s = "inherit", className: l, component: c, gutterBottom: d = false, noWrap: p = false, paragraph: f = false, variant: h = "body1", variantMapping: v = es } = a, m = K(a, Np), g = u({}, a, {
      align: s,
      color: r,
      className: l,
      component: c,
      gutterBottom: d,
      noWrap: p,
      paragraph: f,
      variant: h,
      variantMapping: v
    }), C = c || (f ? "p" : v[h] || es[h]) || "span", y = zp(g);
    return i.jsx(Fp, u({
      as: C,
      ref: o,
      ownerState: g,
      className: G(y.root, l)
    }, m));
  }), At = await I("react"), Dp = await I("react-dom");
  function Vp(e) {
    return typeof e == "function" ? e() : e;
  }
  const Up = At.forwardRef(function(t, o) {
    const { children: n, container: r, disablePortal: a = false } = t, [s, l] = At.useState(null), c = _e(At.isValidElement(n) ? Wo(n) : null, o);
    if (pt(() => {
      a || l(Vp(r) || document.body);
    }, [
      r,
      a
    ]), pt(() => {
      if (s && !a) return _r(o, s), () => {
        _r(o, null);
      };
    }, [
      o,
      s,
      a
    ]), a) {
      if (At.isValidElement(n)) {
        const d = {
          ref: c
        };
        return At.cloneElement(n, d);
      }
      return i.jsx(At.Fragment, {
        children: n
      });
    }
    return i.jsx(At.Fragment, {
      children: s && Dp.createPortal(n, s)
    });
  });
  await I("react");
  const Hp = Ge(i.jsx("path", {
    d: "M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"
  }), "Cancel");
  function Gp(e) {
    return te("MuiChip", e);
  }
  const ge = ee("MuiChip", [
    "root",
    "sizeSmall",
    "sizeMedium",
    "colorError",
    "colorInfo",
    "colorPrimary",
    "colorSecondary",
    "colorSuccess",
    "colorWarning",
    "disabled",
    "clickable",
    "clickableColorPrimary",
    "clickableColorSecondary",
    "deletable",
    "deletableColorPrimary",
    "deletableColorSecondary",
    "outlined",
    "filled",
    "outlinedPrimary",
    "outlinedSecondary",
    "filledPrimary",
    "filledSecondary",
    "avatar",
    "avatarSmall",
    "avatarMedium",
    "avatarColorPrimary",
    "avatarColorSecondary",
    "icon",
    "iconSmall",
    "iconMedium",
    "iconColorPrimary",
    "iconColorSecondary",
    "label",
    "labelSmall",
    "labelMedium",
    "deleteIcon",
    "deleteIconSmall",
    "deleteIconMedium",
    "deleteIconColorPrimary",
    "deleteIconColorSecondary",
    "deleteIconOutlinedColorPrimary",
    "deleteIconOutlinedColorSecondary",
    "deleteIconFilledColorPrimary",
    "deleteIconFilledColorSecondary",
    "focusVisible"
  ]), Kp = [
    "avatar",
    "className",
    "clickable",
    "color",
    "component",
    "deleteIcon",
    "disabled",
    "icon",
    "label",
    "onClick",
    "onDelete",
    "onKeyDown",
    "onKeyUp",
    "size",
    "variant",
    "tabIndex",
    "skipFocusWhenDisabled"
  ], yt = await I("react"), qp = (e) => {
    const { classes: t, disabled: o, size: n, color: r, iconColor: a, onDelete: s, clickable: l, variant: c } = e, d = {
      root: [
        "root",
        c,
        o && "disabled",
        `size${B(n)}`,
        `color${B(r)}`,
        l && "clickable",
        l && `clickableColor${B(r)}`,
        s && "deletable",
        s && `deletableColor${B(r)}`,
        `${c}${B(r)}`
      ],
      label: [
        "label",
        `label${B(n)}`
      ],
      avatar: [
        "avatar",
        `avatar${B(n)}`,
        `avatarColor${B(r)}`
      ],
      icon: [
        "icon",
        `icon${B(n)}`,
        `iconColor${B(a)}`
      ],
      deleteIcon: [
        "deleteIcon",
        `deleteIcon${B(n)}`,
        `deleteIconColor${B(r)}`,
        `deleteIcon${B(c)}Color${B(r)}`
      ]
    };
    return oe(d, Gp, t);
  }, Yp = W("div", {
    name: "MuiChip",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e, { color: n, iconColor: r, clickable: a, onDelete: s, size: l, variant: c } = o;
      return [
        {
          [`& .${ge.avatar}`]: t.avatar
        },
        {
          [`& .${ge.avatar}`]: t[`avatar${B(l)}`]
        },
        {
          [`& .${ge.avatar}`]: t[`avatarColor${B(n)}`]
        },
        {
          [`& .${ge.icon}`]: t.icon
        },
        {
          [`& .${ge.icon}`]: t[`icon${B(l)}`]
        },
        {
          [`& .${ge.icon}`]: t[`iconColor${B(r)}`]
        },
        {
          [`& .${ge.deleteIcon}`]: t.deleteIcon
        },
        {
          [`& .${ge.deleteIcon}`]: t[`deleteIcon${B(l)}`]
        },
        {
          [`& .${ge.deleteIcon}`]: t[`deleteIconColor${B(n)}`]
        },
        {
          [`& .${ge.deleteIcon}`]: t[`deleteIcon${B(c)}Color${B(n)}`]
        },
        t.root,
        t[`size${B(l)}`],
        t[`color${B(n)}`],
        a && t.clickable,
        a && n !== "default" && t[`clickableColor${B(n)})`],
        s && t.deletable,
        s && n !== "default" && t[`deletableColor${B(n)}`],
        t[c],
        t[`${c}${B(n)}`]
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    const o = e.palette.mode === "light" ? e.palette.grey[700] : e.palette.grey[300];
    return u({
      maxWidth: "100%",
      fontFamily: e.typography.fontFamily,
      fontSize: e.typography.pxToRem(13),
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      height: 32,
      color: (e.vars || e).palette.text.primary,
      backgroundColor: (e.vars || e).palette.action.selected,
      borderRadius: 32 / 2,
      whiteSpace: "nowrap",
      transition: e.transitions.create([
        "background-color",
        "box-shadow"
      ]),
      cursor: "unset",
      outline: 0,
      textDecoration: "none",
      border: 0,
      padding: 0,
      verticalAlign: "middle",
      boxSizing: "border-box",
      [`&.${ge.disabled}`]: {
        opacity: (e.vars || e).palette.action.disabledOpacity,
        pointerEvents: "none"
      },
      [`& .${ge.avatar}`]: {
        marginLeft: 5,
        marginRight: -6,
        width: 24,
        height: 24,
        color: e.vars ? e.vars.palette.Chip.defaultAvatarColor : o,
        fontSize: e.typography.pxToRem(12)
      },
      [`& .${ge.avatarColorPrimary}`]: {
        color: (e.vars || e).palette.primary.contrastText,
        backgroundColor: (e.vars || e).palette.primary.dark
      },
      [`& .${ge.avatarColorSecondary}`]: {
        color: (e.vars || e).palette.secondary.contrastText,
        backgroundColor: (e.vars || e).palette.secondary.dark
      },
      [`& .${ge.avatarSmall}`]: {
        marginLeft: 4,
        marginRight: -4,
        width: 18,
        height: 18,
        fontSize: e.typography.pxToRem(10)
      },
      [`& .${ge.icon}`]: u({
        marginLeft: 5,
        marginRight: -6
      }, t.size === "small" && {
        fontSize: 18,
        marginLeft: 4,
        marginRight: -4
      }, t.iconColor === t.color && u({
        color: e.vars ? e.vars.palette.Chip.defaultIconColor : o
      }, t.color !== "default" && {
        color: "inherit"
      })),
      [`& .${ge.deleteIcon}`]: u({
        WebkitTapHighlightColor: "transparent",
        color: e.vars ? `rgba(${e.vars.palette.text.primaryChannel} / 0.26)` : pe(e.palette.text.primary, 0.26),
        fontSize: 22,
        cursor: "pointer",
        margin: "0 5px 0 -6px",
        "&:hover": {
          color: e.vars ? `rgba(${e.vars.palette.text.primaryChannel} / 0.4)` : pe(e.palette.text.primary, 0.4)
        }
      }, t.size === "small" && {
        fontSize: 16,
        marginRight: 4,
        marginLeft: -4
      }, t.color !== "default" && {
        color: e.vars ? `rgba(${e.vars.palette[t.color].contrastTextChannel} / 0.7)` : pe(e.palette[t.color].contrastText, 0.7),
        "&:hover, &:active": {
          color: (e.vars || e).palette[t.color].contrastText
        }
      })
    }, t.size === "small" && {
      height: 24
    }, t.color !== "default" && {
      backgroundColor: (e.vars || e).palette[t.color].main,
      color: (e.vars || e).palette[t.color].contrastText
    }, t.onDelete && {
      [`&.${ge.focusVisible}`]: {
        backgroundColor: e.vars ? `rgba(${e.vars.palette.action.selectedChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.focusOpacity}))` : pe(e.palette.action.selected, e.palette.action.selectedOpacity + e.palette.action.focusOpacity)
      }
    }, t.onDelete && t.color !== "default" && {
      [`&.${ge.focusVisible}`]: {
        backgroundColor: (e.vars || e).palette[t.color].dark
      }
    });
  }, ({ theme: e, ownerState: t }) => u({}, t.clickable && {
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.action.selectedChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.hoverOpacity}))` : pe(e.palette.action.selected, e.palette.action.selectedOpacity + e.palette.action.hoverOpacity)
    },
    [`&.${ge.focusVisible}`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.action.selectedChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.focusOpacity}))` : pe(e.palette.action.selected, e.palette.action.selectedOpacity + e.palette.action.focusOpacity)
    },
    "&:active": {
      boxShadow: (e.vars || e).shadows[1]
    }
  }, t.clickable && t.color !== "default" && {
    [`&:hover, &.${ge.focusVisible}`]: {
      backgroundColor: (e.vars || e).palette[t.color].dark
    }
  }), ({ theme: e, ownerState: t }) => u({}, t.variant === "outlined" && {
    backgroundColor: "transparent",
    border: e.vars ? `1px solid ${e.vars.palette.Chip.defaultBorder}` : `1px solid ${e.palette.mode === "light" ? e.palette.grey[400] : e.palette.grey[700]}`,
    [`&.${ge.clickable}:hover`]: {
      backgroundColor: (e.vars || e).palette.action.hover
    },
    [`&.${ge.focusVisible}`]: {
      backgroundColor: (e.vars || e).palette.action.focus
    },
    [`& .${ge.avatar}`]: {
      marginLeft: 4
    },
    [`& .${ge.avatarSmall}`]: {
      marginLeft: 2
    },
    [`& .${ge.icon}`]: {
      marginLeft: 4
    },
    [`& .${ge.iconSmall}`]: {
      marginLeft: 2
    },
    [`& .${ge.deleteIcon}`]: {
      marginRight: 5
    },
    [`& .${ge.deleteIconSmall}`]: {
      marginRight: 3
    }
  }, t.variant === "outlined" && t.color !== "default" && {
    color: (e.vars || e).palette[t.color].main,
    border: `1px solid ${e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / 0.7)` : pe(e.palette[t.color].main, 0.7)}`,
    [`&.${ge.clickable}:hover`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : pe(e.palette[t.color].main, e.palette.action.hoverOpacity)
    },
    [`&.${ge.focusVisible}`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.focusOpacity})` : pe(e.palette[t.color].main, e.palette.action.focusOpacity)
    },
    [`& .${ge.deleteIcon}`]: {
      color: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / 0.7)` : pe(e.palette[t.color].main, 0.7),
      "&:hover, &:active": {
        color: (e.vars || e).palette[t.color].main
      }
    }
  })), Xp = W("span", {
    name: "MuiChip",
    slot: "Label",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e, { size: n } = o;
      return [
        t.label,
        t[`label${B(n)}`]
      ];
    }
  })(({ ownerState: e }) => u({
    overflow: "hidden",
    textOverflow: "ellipsis",
    paddingLeft: 12,
    paddingRight: 12,
    whiteSpace: "nowrap"
  }, e.variant === "outlined" && {
    paddingLeft: 11,
    paddingRight: 11
  }, e.size === "small" && {
    paddingLeft: 8,
    paddingRight: 8
  }, e.size === "small" && e.variant === "outlined" && {
    paddingLeft: 7,
    paddingRight: 7
  }));
  function ts(e) {
    return e.key === "Backspace" || e.key === "Delete";
  }
  const hn = yt.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiChip"
    }), { avatar: r, className: a, clickable: s, color: l = "default", component: c, deleteIcon: d, disabled: p = false, icon: f, label: h, onClick: v, onDelete: m, onKeyDown: g, onKeyUp: C, size: y = "medium", variant: $ = "filled", tabIndex: b, skipFocusWhenDisabled: x = false } = n, S = K(n, Kp), R = yt.useRef(null), k = _e(R, o), z = (U) => {
      U.stopPropagation(), m && m(U);
    }, j = (U) => {
      U.currentTarget === U.target && ts(U) && U.preventDefault(), g && g(U);
    }, O = (U) => {
      U.currentTarget === U.target && (m && ts(U) ? m(U) : U.key === "Escape" && R.current && R.current.blur()), C && C(U);
    }, F = s !== false && v ? true : s, N = F || m ? kt : c || "div", T = u({}, n, {
      component: N,
      disabled: p,
      size: y,
      color: l,
      iconColor: yt.isValidElement(f) && f.props.color || l,
      onDelete: !!m,
      clickable: F,
      variant: $
    }), M = qp(T), P = N === kt ? u({
      component: c || "div",
      focusVisibleClassName: M.focusVisible
    }, m && {
      disableRipple: true
    }) : {};
    let L = null;
    m && (L = d && yt.isValidElement(d) ? yt.cloneElement(d, {
      className: G(d.props.className, M.deleteIcon),
      onClick: z
    }) : i.jsx(Hp, {
      className: G(M.deleteIcon),
      onClick: z
    }));
    let A = null;
    r && yt.isValidElement(r) && (A = yt.cloneElement(r, {
      className: G(M.avatar, r.props.className)
    }));
    let _ = null;
    return f && yt.isValidElement(f) && (_ = yt.cloneElement(f, {
      className: G(M.icon, f.props.className)
    })), i.jsxs(Yp, u({
      as: N,
      className: G(M.root, a),
      disabled: F && p ? true : void 0,
      onClick: v,
      onKeyDown: j,
      onKeyUp: O,
      ref: k,
      tabIndex: x && p ? -1 : b,
      ownerState: T
    }, P, S, {
      children: [
        A || _,
        i.jsx(Xp, {
          className: G(M.label),
          ownerState: T,
          children: h
        }),
        L
      ]
    }));
  }), Zp = [
    "onChange",
    "maxRows",
    "minRows",
    "style",
    "value"
  ], Ct = await I("react");
  function Zo(e) {
    return parseInt(e, 10) || 0;
  }
  const Jp = {
    shadow: {
      visibility: "hidden",
      position: "absolute",
      overflow: "hidden",
      height: 0,
      top: 0,
      left: 0,
      transform: "translateZ(0)"
    }
  };
  function Qp(e) {
    for (const t in e) return false;
    return true;
  }
  function os(e) {
    return Qp(e) || e.outerHeightStyle === 0 && !e.overflowing;
  }
  const ef = Ct.forwardRef(function(t, o) {
    const { onChange: n, maxRows: r, minRows: a = 1, style: s, value: l } = t, c = K(t, Zp), { current: d } = Ct.useRef(l != null), p = Ct.useRef(null), f = _e(o, p), h = Ct.useRef(null), v = Ct.useRef(null), m = Ct.useCallback(() => {
      const b = p.current, x = v.current;
      if (!b || !x) return;
      const R = Ut(b).getComputedStyle(b);
      if (R.width === "0px") return {
        outerHeightStyle: 0,
        overflowing: false
      };
      x.style.width = R.width, x.value = b.value || t.placeholder || "x", x.value.slice(-1) === `
` && (x.value += " ");
      const k = R.boxSizing, z = Zo(R.paddingBottom) + Zo(R.paddingTop), j = Zo(R.borderBottomWidth) + Zo(R.borderTopWidth), O = x.scrollHeight;
      x.value = "x";
      const F = x.scrollHeight;
      let N = O;
      a && (N = Math.max(Number(a) * F, N)), r && (N = Math.min(Number(r) * F, N)), N = Math.max(N, F);
      const T = N + (k === "border-box" ? z + j : 0), M = Math.abs(N - O) <= 1;
      return {
        outerHeightStyle: T,
        overflowing: M
      };
    }, [
      r,
      a,
      t.placeholder
    ]), g = ht(() => {
      const b = p.current, x = m();
      if (!b || !x || os(x)) return false;
      const S = x.outerHeightStyle;
      return h.current != null && h.current !== S;
    }), C = Ct.useCallback(() => {
      const b = p.current, x = m();
      if (!b || !x || os(x)) return;
      const S = x.outerHeightStyle;
      h.current !== S && (h.current = S, b.style.height = `${S}px`), b.style.overflow = x.overflowing ? "hidden" : "";
    }, [
      m
    ]), y = Ct.useRef(-1);
    pt(() => {
      const b = bi(C), x = p == null ? void 0 : p.current;
      if (!x) return;
      const S = Ut(x);
      S.addEventListener("resize", b);
      let R;
      return typeof ResizeObserver < "u" && (R = new ResizeObserver(() => {
        g() && (R.unobserve(x), cancelAnimationFrame(y.current), C(), y.current = requestAnimationFrame(() => {
          R.observe(x);
        }));
      }), R.observe(x)), () => {
        b.clear(), cancelAnimationFrame(y.current), S.removeEventListener("resize", b), R && R.disconnect();
      };
    }, [
      m,
      C,
      g
    ]), pt(() => {
      C();
    });
    const $ = (b) => {
      d || C(), n && n(b);
    };
    return i.jsxs(Ct.Fragment, {
      children: [
        i.jsx("textarea", u({
          value: l,
          onChange: $,
          ref: f,
          rows: a,
          style: s
        }, c)),
        i.jsx("textarea", {
          "aria-hidden": true,
          className: t.className,
          readOnly: true,
          ref: v,
          tabIndex: -1,
          style: u({}, Jp.shadow, s, {
            paddingTop: 0,
            paddingBottom: 0
          })
        })
      ]
    });
  });
  function Co({ props: e, states: t, muiFormControl: o }) {
    return t.reduce((n, r) => (n[r] = e[r], o && typeof e[r] > "u" && (n[r] = o[r]), n), {});
  }
  const tf = await I("react"), ra = tf.createContext(void 0), of = await I("react");
  function Ht() {
    return of.useContext(ra);
  }
  await I("react");
  function nf(e) {
    return i.jsx(zc, u({}, e, {
      defaultTheme: ea,
      themeId: Wr
    }));
  }
  function ns(e) {
    return e != null && !(Array.isArray(e) && e.length === 0);
  }
  function Rn(e, t = false) {
    return e && (ns(e.value) && e.value !== "" || t && ns(e.defaultValue) && e.defaultValue !== "");
  }
  function rf(e) {
    return e.startAdornment;
  }
  function af(e) {
    return te("MuiInputBase", e);
  }
  const uo = ee("MuiInputBase", [
    "root",
    "formControl",
    "focused",
    "disabled",
    "adornedStart",
    "adornedEnd",
    "error",
    "sizeSmall",
    "multiline",
    "colorSecondary",
    "fullWidth",
    "hiddenLabel",
    "readOnly",
    "input",
    "inputSizeSmall",
    "inputMultiline",
    "inputTypeSearch",
    "inputAdornedStart",
    "inputAdornedEnd",
    "inputHiddenLabel"
  ]), sf = [
    "aria-describedby",
    "autoComplete",
    "autoFocus",
    "className",
    "color",
    "components",
    "componentsProps",
    "defaultValue",
    "disabled",
    "disableInjectingGlobalStyles",
    "endAdornment",
    "error",
    "fullWidth",
    "id",
    "inputComponent",
    "inputProps",
    "inputRef",
    "margin",
    "maxRows",
    "minRows",
    "multiline",
    "name",
    "onBlur",
    "onChange",
    "onClick",
    "onFocus",
    "onKeyDown",
    "onKeyUp",
    "placeholder",
    "readOnly",
    "renderSuffix",
    "rows",
    "size",
    "slotProps",
    "slots",
    "startAdornment",
    "type",
    "value"
  ], mt = await I("react"), Yn = (e, t) => {
    const { ownerState: o } = e;
    return [
      t.root,
      o.formControl && t.formControl,
      o.startAdornment && t.adornedStart,
      o.endAdornment && t.adornedEnd,
      o.error && t.error,
      o.size === "small" && t.sizeSmall,
      o.multiline && t.multiline,
      o.color && t[`color${B(o.color)}`],
      o.fullWidth && t.fullWidth,
      o.hiddenLabel && t.hiddenLabel
    ];
  }, Xn = (e, t) => {
    const { ownerState: o } = e;
    return [
      t.input,
      o.size === "small" && t.inputSizeSmall,
      o.multiline && t.inputMultiline,
      o.type === "search" && t.inputTypeSearch,
      o.startAdornment && t.inputAdornedStart,
      o.endAdornment && t.inputAdornedEnd,
      o.hiddenLabel && t.inputHiddenLabel
    ];
  }, lf = (e) => {
    const { classes: t, color: o, disabled: n, error: r, endAdornment: a, focused: s, formControl: l, fullWidth: c, hiddenLabel: d, multiline: p, readOnly: f, size: h, startAdornment: v, type: m } = e, g = {
      root: [
        "root",
        `color${B(o)}`,
        n && "disabled",
        r && "error",
        c && "fullWidth",
        s && "focused",
        l && "formControl",
        h && h !== "medium" && `size${B(h)}`,
        p && "multiline",
        v && "adornedStart",
        a && "adornedEnd",
        d && "hiddenLabel",
        f && "readOnly"
      ],
      input: [
        "input",
        n && "disabled",
        m === "search" && "inputTypeSearch",
        p && "inputMultiline",
        h === "small" && "inputSizeSmall",
        d && "inputHiddenLabel",
        v && "inputAdornedStart",
        a && "inputAdornedEnd",
        f && "readOnly"
      ]
    };
    return oe(g, af, t);
  }, Zn = W("div", {
    name: "MuiInputBase",
    slot: "Root",
    overridesResolver: Yn
  })(({ theme: e, ownerState: t }) => u({}, e.typography.body1, {
    color: (e.vars || e).palette.text.primary,
    lineHeight: "1.4375em",
    boxSizing: "border-box",
    position: "relative",
    cursor: "text",
    display: "inline-flex",
    alignItems: "center",
    [`&.${uo.disabled}`]: {
      color: (e.vars || e).palette.text.disabled,
      cursor: "default"
    }
  }, t.multiline && u({
    padding: "4px 0 5px"
  }, t.size === "small" && {
    paddingTop: 1
  }), t.fullWidth && {
    width: "100%"
  })), Jn = W("input", {
    name: "MuiInputBase",
    slot: "Input",
    overridesResolver: Xn
  })(({ theme: e, ownerState: t }) => {
    const o = e.palette.mode === "light", n = u({
      color: "currentColor"
    }, e.vars ? {
      opacity: e.vars.opacity.inputPlaceholder
    } : {
      opacity: o ? 0.42 : 0.5
    }, {
      transition: e.transitions.create("opacity", {
        duration: e.transitions.duration.shorter
      })
    }), r = {
      opacity: "0 !important"
    }, a = e.vars ? {
      opacity: e.vars.opacity.inputPlaceholder
    } : {
      opacity: o ? 0.42 : 0.5
    };
    return u({
      font: "inherit",
      letterSpacing: "inherit",
      color: "currentColor",
      padding: "4px 0 5px",
      border: 0,
      boxSizing: "content-box",
      background: "none",
      height: "1.4375em",
      margin: 0,
      WebkitTapHighlightColor: "transparent",
      display: "block",
      minWidth: 0,
      width: "100%",
      animationName: "mui-auto-fill-cancel",
      animationDuration: "10ms",
      "&::-webkit-input-placeholder": n,
      "&::-moz-placeholder": n,
      "&:-ms-input-placeholder": n,
      "&::-ms-input-placeholder": n,
      "&:focus": {
        outline: 0
      },
      "&:invalid": {
        boxShadow: "none"
      },
      "&::-webkit-search-decoration": {
        WebkitAppearance: "none"
      },
      [`label[data-shrink=false] + .${uo.formControl} &`]: {
        "&::-webkit-input-placeholder": r,
        "&::-moz-placeholder": r,
        "&:-ms-input-placeholder": r,
        "&::-ms-input-placeholder": r,
        "&:focus::-webkit-input-placeholder": a,
        "&:focus::-moz-placeholder": a,
        "&:focus:-ms-input-placeholder": a,
        "&:focus::-ms-input-placeholder": a
      },
      [`&.${uo.disabled}`]: {
        opacity: 1,
        WebkitTextFillColor: (e.vars || e).palette.text.disabled
      },
      "&:-webkit-autofill": {
        animationDuration: "5000s",
        animationName: "mui-auto-fill"
      }
    }, t.size === "small" && {
      paddingTop: 1
    }, t.multiline && {
      height: "auto",
      resize: "none",
      padding: 0,
      paddingTop: 0
    }, t.type === "search" && {
      MozAppearance: "textfield"
    });
  }), cf = i.jsx(nf, {
    styles: {
      "@keyframes mui-auto-fill": {
        from: {
          display: "block"
        }
      },
      "@keyframes mui-auto-fill-cancel": {
        from: {
          display: "block"
        }
      }
    }
  }), aa = mt.forwardRef(function(t, o) {
    var n;
    const r = ne({
      props: t,
      name: "MuiInputBase"
    }), { "aria-describedby": a, autoComplete: s, autoFocus: l, className: c, components: d = {}, componentsProps: p = {}, defaultValue: f, disabled: h, disableInjectingGlobalStyles: v, endAdornment: m, fullWidth: g = false, id: C, inputComponent: y = "input", inputProps: $ = {}, inputRef: b, maxRows: x, minRows: S, multiline: R = false, name: k, onBlur: z, onChange: j, onClick: O, onFocus: F, onKeyDown: N, onKeyUp: T, placeholder: M, readOnly: P, renderSuffix: L, rows: A, slotProps: _ = {}, slots: U = {}, startAdornment: Q, type: be = "text", value: ve } = r, ce = K(r, sf), Y = $.value != null ? $.value : ve, { current: H } = mt.useRef(Y != null), V = mt.useRef(), de = mt.useCallback((E) => {
    }, []), he = _e(V, b, $.ref, de), [me, Ie] = mt.useState(false), ae = Ht(), Se = Co({
      props: r,
      muiFormControl: ae,
      states: [
        "color",
        "disabled",
        "error",
        "hiddenLabel",
        "size",
        "required",
        "filled"
      ]
    });
    Se.focused = ae ? ae.focused : me, mt.useEffect(() => {
      !ae && h && me && (Ie(false), z && z());
    }, [
      ae,
      h,
      me,
      z
    ]);
    const J = ae && ae.onFilled, X = ae && ae.onEmpty, Z = mt.useCallback((E) => {
      Rn(E) ? J && J() : X && X();
    }, [
      J,
      X
    ]);
    pt(() => {
      H && Z({
        value: Y
      });
    }, [
      Y,
      Z,
      H
    ]);
    const Ne = (E) => {
      if (Se.disabled) {
        E.stopPropagation();
        return;
      }
      F && F(E), $.onFocus && $.onFocus(E), ae && ae.onFocus ? ae.onFocus(E) : Ie(true);
    }, je = (E) => {
      z && z(E), $.onBlur && $.onBlur(E), ae && ae.onBlur ? ae.onBlur(E) : Ie(false);
    }, Pe = (E, ...w) => {
      if (!H) {
        const q = E.target || V.current;
        if (q == null) throw new Error(Vt(1));
        Z({
          value: q.value
        });
      }
      $.onChange && $.onChange(E, ...w), j && j(E, ...w);
    };
    mt.useEffect(() => {
      Z(V.current);
    }, []);
    const We = (E) => {
      V.current && E.currentTarget === E.target && V.current.focus(), O && O(E);
    };
    let Ce = y, xe = $;
    R && Ce === "input" && (A ? xe = u({
      type: void 0,
      minRows: A,
      maxRows: A
    }, xe) : xe = u({
      type: void 0,
      maxRows: x,
      minRows: S
    }, xe), Ce = ef);
    const Ye = (E) => {
      Z(E.animationName === "mui-auto-fill-cancel" ? V.current : {
        value: "x"
      });
    };
    mt.useEffect(() => {
      ae && ae.setAdornedStart(!!Q);
    }, [
      ae,
      Q
    ]);
    const ze = u({}, r, {
      color: Se.color || "primary",
      disabled: Se.disabled,
      endAdornment: m,
      error: Se.error,
      focused: Se.focused,
      formControl: ae,
      fullWidth: g,
      hiddenLabel: Se.hiddenLabel,
      multiline: R,
      size: Se.size,
      startAdornment: Q,
      type: be
    }), Re = lf(ze), Xe = U.root || d.Root || Zn, tt = _.root || p.root || {}, De = U.input || d.Input || Jn;
    return xe = u({}, xe, (n = _.input) != null ? n : p.input), i.jsxs(mt.Fragment, {
      children: [
        !v && cf,
        i.jsxs(Xe, u({}, tt, !gt(Xe) && {
          ownerState: u({}, ze, tt.ownerState)
        }, {
          ref: o,
          onClick: We
        }, ce, {
          className: G(Re.root, tt.className, c, P && "MuiInputBase-readOnly"),
          children: [
            Q,
            i.jsx(ra.Provider, {
              value: null,
              children: i.jsx(De, u({
                ownerState: ze,
                "aria-invalid": Se.error,
                "aria-describedby": a,
                autoComplete: s,
                autoFocus: l,
                defaultValue: f,
                disabled: Se.disabled,
                id: C,
                onAnimationStart: Ye,
                name: k,
                placeholder: M,
                readOnly: P,
                required: Se.required,
                rows: A,
                value: Y,
                onKeyDown: N,
                onKeyUp: T,
                type: be
              }, xe, !gt(De) && {
                as: Ce,
                ownerState: u({}, ze, xe.ownerState)
              }, {
                ref: he,
                className: G(Re.input, xe.className, P && "MuiInputBase-readOnly"),
                onBlur: je,
                onChange: Pe,
                onFocus: Ne
              }))
            }),
            m,
            L ? L(u({}, Se, {
              startAdornment: Q
            })) : null
          ]
        }))
      ]
    });
  });
  function df(e) {
    return te("MuiInput", e);
  }
  const $o = u({}, uo, ee("MuiInput", [
    "root",
    "underline",
    "input"
  ]));
  function uf(e) {
    return te("MuiOutlinedInput", e);
  }
  const Et = u({}, uo, ee("MuiOutlinedInput", [
    "root",
    "notchedOutline",
    "input"
  ]));
  function pf(e) {
    return te("MuiFilledInput", e);
  }
  const Nt = u({}, uo, ee("MuiFilledInput", [
    "root",
    "underline",
    "input"
  ]));
  await I("react");
  const ff = Ge(i.jsx("path", {
    d: "M7 10l5 5 5-5z"
  }), "ArrowDropDown"), mf = [
    "addEndListener",
    "appear",
    "children",
    "easing",
    "in",
    "onEnter",
    "onEntered",
    "onEntering",
    "onExit",
    "onExited",
    "onExiting",
    "style",
    "timeout",
    "TransitionComponent"
  ], gr = await I("react"), hf = {
    entering: {
      opacity: 1
    },
    entered: {
      opacity: 1
    }
  }, Fi = gr.forwardRef(function(t, o) {
    const n = Hn(), r = {
      enter: n.transitions.duration.enteringScreen,
      exit: n.transitions.duration.leavingScreen
    }, { addEndListener: a, appear: s = true, children: l, easing: c, in: d, onEnter: p, onEntered: f, onEntering: h, onExit: v, onExited: m, onExiting: g, style: C, timeout: y = r, TransitionComponent: $ = ft } = t, b = K(t, mf), x = gr.useRef(null), S = _e(x, Wo(l), o), R = (M) => (P) => {
      if (M) {
        const L = x.current;
        P === void 0 ? M(L) : M(L, P);
      }
    }, k = R(h), z = R((M, P) => {
      Ni(M);
      const L = co({
        style: C,
        timeout: y,
        easing: c
      }, {
        mode: "enter"
      });
      M.style.webkitTransition = n.transitions.create("opacity", L), M.style.transition = n.transitions.create("opacity", L), p && p(M, P);
    }), j = R(f), O = R(g), F = R((M) => {
      const P = co({
        style: C,
        timeout: y,
        easing: c
      }, {
        mode: "exit"
      });
      M.style.webkitTransition = n.transitions.create("opacity", P), M.style.transition = n.transitions.create("opacity", P), v && v(M);
    }), N = R(m), T = (M) => {
      a && a(x.current, M);
    };
    return i.jsx($, u({
      appear: s,
      in: d,
      nodeRef: x,
      onEnter: z,
      onEntered: j,
      onEntering: k,
      onExit: F,
      onExited: N,
      onExiting: O,
      addEndListener: T,
      timeout: y
    }, b, {
      children: (M, P) => gr.cloneElement(l, u({
        style: u({
          opacity: 0,
          visibility: M === "exited" && !d ? "hidden" : void 0
        }, hf[M], C, l.props.style),
        ref: S
      }, P))
    }));
  });
  function gf(e) {
    return te("MuiBackdrop", e);
  }
  ee("MuiBackdrop", [
    "root",
    "invisible"
  ]);
  const bf = [
    "children",
    "className",
    "component",
    "components",
    "componentsProps",
    "invisible",
    "open",
    "slotProps",
    "slots",
    "TransitionComponent",
    "transitionDuration"
  ], vf = await I("react"), xf = (e) => {
    const { classes: t, invisible: o } = e;
    return oe({
      root: [
        "root",
        o && "invisible"
      ]
    }, gf, t);
  }, yf = W("div", {
    name: "MuiBackdrop",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        o.invisible && t.invisible
      ];
    }
  })(({ ownerState: e }) => u({
    position: "fixed",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    right: 0,
    bottom: 0,
    top: 0,
    left: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    WebkitTapHighlightColor: "transparent"
  }, e.invisible && {
    backgroundColor: "transparent"
  })), Bi = vf.forwardRef(function(t, o) {
    var n, r, a;
    const s = ne({
      props: t,
      name: "MuiBackdrop"
    }), { children: l, className: c, component: d = "div", components: p = {}, componentsProps: f = {}, invisible: h = false, open: v, slotProps: m = {}, slots: g = {}, TransitionComponent: C = Fi, transitionDuration: y } = s, $ = K(s, bf), b = u({}, s, {
      component: d,
      invisible: h
    }), x = xf(b), S = (n = m.root) != null ? n : f.root;
    return i.jsx(C, u({
      in: v,
      timeout: y
    }, $, {
      children: i.jsx(yf, u({
        "aria-hidden": true
      }, S, {
        as: (r = (a = g.root) != null ? a : p.Root) != null ? r : d,
        className: G(x.root, c, S == null ? void 0 : S.className),
        ownerState: u({}, b, S == null ? void 0 : S.ownerState),
        classes: x,
        ref: o,
        children: l
      }))
    }));
  });
  function Cf(e) {
    return te("MuiButton", e);
  }
  const Jo = ee("MuiButton", [
    "root",
    "text",
    "textInherit",
    "textPrimary",
    "textSecondary",
    "textSuccess",
    "textError",
    "textInfo",
    "textWarning",
    "outlined",
    "outlinedInherit",
    "outlinedPrimary",
    "outlinedSecondary",
    "outlinedSuccess",
    "outlinedError",
    "outlinedInfo",
    "outlinedWarning",
    "contained",
    "containedInherit",
    "containedPrimary",
    "containedSecondary",
    "containedSuccess",
    "containedError",
    "containedInfo",
    "containedWarning",
    "disableElevation",
    "focusVisible",
    "disabled",
    "colorInherit",
    "colorPrimary",
    "colorSecondary",
    "colorSuccess",
    "colorError",
    "colorInfo",
    "colorWarning",
    "textSizeSmall",
    "textSizeMedium",
    "textSizeLarge",
    "outlinedSizeSmall",
    "outlinedSizeMedium",
    "outlinedSizeLarge",
    "containedSizeSmall",
    "containedSizeMedium",
    "containedSizeLarge",
    "sizeMedium",
    "sizeSmall",
    "sizeLarge",
    "fullWidth",
    "startIcon",
    "endIcon",
    "icon",
    "iconSizeSmall",
    "iconSizeMedium",
    "iconSizeLarge"
  ]), Sf = await I("react"), Rf = Sf.createContext({}), $f = await I("react"), kf = $f.createContext(void 0), wf = [
    "children",
    "color",
    "component",
    "className",
    "disabled",
    "disableElevation",
    "disableFocusRipple",
    "endIcon",
    "focusVisibleClassName",
    "fullWidth",
    "size",
    "startIcon",
    "type",
    "variant"
  ], br = await I("react"), Pf = (e) => {
    const { color: t, disableElevation: o, fullWidth: n, size: r, variant: a, classes: s } = e, l = {
      root: [
        "root",
        a,
        `${a}${B(t)}`,
        `size${B(r)}`,
        `${a}Size${B(r)}`,
        `color${B(t)}`,
        o && "disableElevation",
        n && "fullWidth"
      ],
      label: [
        "label"
      ],
      startIcon: [
        "icon",
        "startIcon",
        `iconSize${B(r)}`
      ],
      endIcon: [
        "icon",
        "endIcon",
        `iconSize${B(r)}`
      ]
    }, c = oe(l, Cf, s);
    return u({}, s, c);
  }, Wi = (e) => u({}, e.size === "small" && {
    "& > *:nth-of-type(1)": {
      fontSize: 18
    }
  }, e.size === "medium" && {
    "& > *:nth-of-type(1)": {
      fontSize: 20
    }
  }, e.size === "large" && {
    "& > *:nth-of-type(1)": {
      fontSize: 22
    }
  }), Ef = W(kt, {
    shouldForwardProp: (e) => qe(e) || e === "classes",
    name: "MuiButton",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        t[o.variant],
        t[`${o.variant}${B(o.color)}`],
        t[`size${B(o.size)}`],
        t[`${o.variant}Size${B(o.size)}`],
        o.color === "inherit" && t.colorInherit,
        o.disableElevation && t.disableElevation,
        o.fullWidth && t.fullWidth
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    var o, n;
    const r = e.palette.mode === "light" ? e.palette.grey[300] : e.palette.grey[800], a = e.palette.mode === "light" ? e.palette.grey.A100 : e.palette.grey[700];
    return u({}, e.typography.button, {
      minWidth: 64,
      padding: "6px 16px",
      borderRadius: (e.vars || e).shape.borderRadius,
      transition: e.transitions.create([
        "background-color",
        "box-shadow",
        "border-color",
        "color"
      ], {
        duration: e.transitions.duration.short
      }),
      "&:hover": u({
        textDecoration: "none",
        backgroundColor: e.vars ? `rgba(${e.vars.palette.text.primaryChannel} / ${e.vars.palette.action.hoverOpacity})` : pe(e.palette.text.primary, e.palette.action.hoverOpacity),
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }, t.variant === "text" && t.color !== "inherit" && {
        backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : pe(e.palette[t.color].main, e.palette.action.hoverOpacity),
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }, t.variant === "outlined" && t.color !== "inherit" && {
        border: `1px solid ${(e.vars || e).palette[t.color].main}`,
        backgroundColor: e.vars ? `rgba(${e.vars.palette[t.color].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : pe(e.palette[t.color].main, e.palette.action.hoverOpacity),
        "@media (hover: none)": {
          backgroundColor: "transparent"
        }
      }, t.variant === "contained" && {
        backgroundColor: e.vars ? e.vars.palette.Button.inheritContainedHoverBg : a,
        boxShadow: (e.vars || e).shadows[4],
        "@media (hover: none)": {
          boxShadow: (e.vars || e).shadows[2],
          backgroundColor: (e.vars || e).palette.grey[300]
        }
      }, t.variant === "contained" && t.color !== "inherit" && {
        backgroundColor: (e.vars || e).palette[t.color].dark,
        "@media (hover: none)": {
          backgroundColor: (e.vars || e).palette[t.color].main
        }
      }),
      "&:active": u({}, t.variant === "contained" && {
        boxShadow: (e.vars || e).shadows[8]
      }),
      [`&.${Jo.focusVisible}`]: u({}, t.variant === "contained" && {
        boxShadow: (e.vars || e).shadows[6]
      }),
      [`&.${Jo.disabled}`]: u({
        color: (e.vars || e).palette.action.disabled
      }, t.variant === "outlined" && {
        border: `1px solid ${(e.vars || e).palette.action.disabledBackground}`
      }, t.variant === "contained" && {
        color: (e.vars || e).palette.action.disabled,
        boxShadow: (e.vars || e).shadows[0],
        backgroundColor: (e.vars || e).palette.action.disabledBackground
      })
    }, t.variant === "text" && {
      padding: "6px 8px"
    }, t.variant === "text" && t.color !== "inherit" && {
      color: (e.vars || e).palette[t.color].main
    }, t.variant === "outlined" && {
      padding: "5px 15px",
      border: "1px solid currentColor"
    }, t.variant === "outlined" && t.color !== "inherit" && {
      color: (e.vars || e).palette[t.color].main,
      border: e.vars ? `1px solid rgba(${e.vars.palette[t.color].mainChannel} / 0.5)` : `1px solid ${pe(e.palette[t.color].main, 0.5)}`
    }, t.variant === "contained" && {
      color: e.vars ? e.vars.palette.text.primary : (o = (n = e.palette).getContrastText) == null ? void 0 : o.call(n, e.palette.grey[300]),
      backgroundColor: e.vars ? e.vars.palette.Button.inheritContainedBg : r,
      boxShadow: (e.vars || e).shadows[2]
    }, t.variant === "contained" && t.color !== "inherit" && {
      color: (e.vars || e).palette[t.color].contrastText,
      backgroundColor: (e.vars || e).palette[t.color].main
    }, t.color === "inherit" && {
      color: "inherit",
      borderColor: "currentColor"
    }, t.size === "small" && t.variant === "text" && {
      padding: "4px 5px",
      fontSize: e.typography.pxToRem(13)
    }, t.size === "large" && t.variant === "text" && {
      padding: "8px 11px",
      fontSize: e.typography.pxToRem(15)
    }, t.size === "small" && t.variant === "outlined" && {
      padding: "3px 9px",
      fontSize: e.typography.pxToRem(13)
    }, t.size === "large" && t.variant === "outlined" && {
      padding: "7px 21px",
      fontSize: e.typography.pxToRem(15)
    }, t.size === "small" && t.variant === "contained" && {
      padding: "4px 10px",
      fontSize: e.typography.pxToRem(13)
    }, t.size === "large" && t.variant === "contained" && {
      padding: "8px 22px",
      fontSize: e.typography.pxToRem(15)
    }, t.fullWidth && {
      width: "100%"
    });
  }, ({ ownerState: e }) => e.disableElevation && {
    boxShadow: "none",
    "&:hover": {
      boxShadow: "none"
    },
    [`&.${Jo.focusVisible}`]: {
      boxShadow: "none"
    },
    "&:active": {
      boxShadow: "none"
    },
    [`&.${Jo.disabled}`]: {
      boxShadow: "none"
    }
  }), If = W("span", {
    name: "MuiButton",
    slot: "StartIcon",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.startIcon,
        t[`iconSize${B(o.size)}`]
      ];
    }
  })(({ ownerState: e }) => u({
    display: "inherit",
    marginRight: 8,
    marginLeft: -4
  }, e.size === "small" && {
    marginLeft: -2
  }, Wi(e))), Tf = W("span", {
    name: "MuiButton",
    slot: "EndIcon",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.endIcon,
        t[`iconSize${B(o.size)}`]
      ];
    }
  })(({ ownerState: e }) => u({
    display: "inherit",
    marginRight: -4,
    marginLeft: 8
  }, e.size === "small" && {
    marginRight: -2
  }, Wi(e))), ke = br.forwardRef(function(t, o) {
    const n = br.useContext(Rf), r = br.useContext(kf), a = bn(n, t), s = ne({
      props: a,
      name: "MuiButton"
    }), { children: l, color: c = "primary", component: d = "button", className: p, disabled: f = false, disableElevation: h = false, disableFocusRipple: v = false, endIcon: m, focusVisibleClassName: g, fullWidth: C = false, size: y = "medium", startIcon: $, type: b, variant: x = "text" } = s, S = K(s, wf), R = u({}, s, {
      color: c,
      component: d,
      disabled: f,
      disableElevation: h,
      disableFocusRipple: v,
      fullWidth: C,
      size: y,
      type: b,
      variant: x
    }), k = Pf(R), z = $ && i.jsx(If, {
      className: k.startIcon,
      ownerState: R,
      children: $
    }), j = m && i.jsx(Tf, {
      className: k.endIcon,
      ownerState: R,
      children: m
    }), O = r || "";
    return i.jsxs(Ef, u({
      ownerState: R,
      className: G(n.className, k.root, p, O),
      component: d,
      disabled: f,
      focusRipple: !v,
      focusVisibleClassName: G(k.focusVisible, g),
      ref: o,
      type: b
    }, S, {
      classes: k,
      children: [
        z,
        l,
        j
      ]
    }));
  });
  function Mf(e) {
    return te("PrivateSwitchBase", e);
  }
  ee("PrivateSwitchBase", [
    "root",
    "checked",
    "disabled",
    "input",
    "edgeStart",
    "edgeEnd"
  ]);
  const _f = [
    "autoFocus",
    "checked",
    "checkedIcon",
    "className",
    "defaultChecked",
    "disabled",
    "disableFocusRipple",
    "edge",
    "icon",
    "id",
    "inputProps",
    "inputRef",
    "name",
    "onBlur",
    "onChange",
    "onFocus",
    "readOnly",
    "required",
    "tabIndex",
    "type",
    "value"
  ], jf = await I("react"), Of = (e) => {
    const { classes: t, checked: o, disabled: n, edge: r } = e, a = {
      root: [
        "root",
        o && "checked",
        n && "disabled",
        r && `edge${B(r)}`
      ],
      input: [
        "input"
      ]
    };
    return oe(a, Mf, t);
  }, Af = W(kt, {
    name: "MuiSwitchBase"
  })(({ ownerState: e }) => u({
    padding: 9,
    borderRadius: "50%"
  }, e.edge === "start" && {
    marginLeft: e.size === "small" ? -3 : -12
  }, e.edge === "end" && {
    marginRight: e.size === "small" ? -3 : -12
  })), Nf = W("input", {
    name: "MuiSwitchBase",
    shouldForwardProp: qe
  })({
    cursor: "inherit",
    position: "absolute",
    opacity: 0,
    width: "100%",
    height: "100%",
    top: 0,
    left: 0,
    margin: 0,
    padding: 0,
    zIndex: 1
  }), Lf = jf.forwardRef(function(t, o) {
    const { autoFocus: n, checked: r, checkedIcon: a, className: s, defaultChecked: l, disabled: c, disableFocusRipple: d = false, edge: p = false, icon: f, id: h, inputProps: v, inputRef: m, name: g, onBlur: C, onChange: y, onFocus: $, readOnly: b, required: x = false, tabIndex: S, type: R, value: k } = t, z = K(t, _f), [j, O] = No({
      controlled: r,
      default: !!l,
      name: "SwitchBase",
      state: "checked"
    }), F = Ht(), N = (U) => {
      $ && $(U), F && F.onFocus && F.onFocus(U);
    }, T = (U) => {
      C && C(U), F && F.onBlur && F.onBlur(U);
    }, M = (U) => {
      if (U.nativeEvent.defaultPrevented) return;
      const Q = U.target.checked;
      O(Q), y && y(U, Q);
    };
    let P = c;
    F && typeof P > "u" && (P = F.disabled);
    const L = R === "checkbox" || R === "radio", A = u({}, t, {
      checked: j,
      disabled: P,
      disableFocusRipple: d,
      edge: p
    }), _ = Of(A);
    return i.jsxs(Af, u({
      component: "span",
      className: G(_.root, s),
      centerRipple: true,
      focusRipple: !d,
      disabled: P,
      tabIndex: null,
      role: void 0,
      onFocus: N,
      onBlur: T,
      ownerState: A,
      ref: o
    }, z, {
      children: [
        i.jsx(Nf, u({
          autoFocus: n,
          checked: r,
          defaultChecked: l,
          className: _.input,
          disabled: P,
          id: L ? h : void 0,
          name: g,
          onChange: M,
          readOnly: b,
          ref: m,
          required: x,
          ownerState: A,
          tabIndex: S,
          type: R
        }, R === "checkbox" && k === void 0 ? {} : {
          value: k
        }, v)),
        j ? a : f
      ]
    }));
  });
  function zf(e) {
    return te("MuiCircularProgress", e);
  }
  ee("MuiCircularProgress", [
    "root",
    "determinate",
    "indeterminate",
    "colorPrimary",
    "colorSecondary",
    "svg",
    "circle",
    "circleDeterminate",
    "circleIndeterminate",
    "circleDisableShrink"
  ]);
  const Ff = [
    "className",
    "color",
    "disableShrink",
    "size",
    "style",
    "thickness",
    "value",
    "variant"
  ];
  let Qn = (e) => e, rs, as, ss, is;
  const Bf = await I("react"), It = 44, Wf = vo(rs || (rs = Qn`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`)), Df = vo(as || (as = Qn`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -125px;
  }
`)), Vf = (e) => {
    const { classes: t, variant: o, color: n, disableShrink: r } = e, a = {
      root: [
        "root",
        o,
        `color${B(n)}`
      ],
      svg: [
        "svg"
      ],
      circle: [
        "circle",
        `circle${B(o)}`,
        r && "circleDisableShrink"
      ]
    };
    return oe(a, zf, t);
  }, Uf = W("span", {
    name: "MuiCircularProgress",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        t[o.variant],
        t[`color${B(o.color)}`]
      ];
    }
  })(({ ownerState: e, theme: t }) => u({
    display: "inline-block"
  }, e.variant === "determinate" && {
    transition: t.transitions.create("transform")
  }, e.color !== "inherit" && {
    color: (t.vars || t).palette[e.color].main
  }), ({ ownerState: e }) => e.variant === "indeterminate" && Br(ss || (ss = Qn`
      animation: ${0} 1.4s linear infinite;
    `), Wf)), Hf = W("svg", {
    name: "MuiCircularProgress",
    slot: "Svg",
    overridesResolver: (e, t) => t.svg
  })({
    display: "block"
  }), Gf = W("circle", {
    name: "MuiCircularProgress",
    slot: "Circle",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.circle,
        t[`circle${B(o.variant)}`],
        o.disableShrink && t.circleDisableShrink
      ];
    }
  })(({ ownerState: e, theme: t }) => u({
    stroke: "currentColor"
  }, e.variant === "determinate" && {
    transition: t.transitions.create("stroke-dashoffset")
  }, e.variant === "indeterminate" && {
    strokeDasharray: "80px, 200px",
    strokeDashoffset: 0
  }), ({ ownerState: e }) => e.variant === "indeterminate" && !e.disableShrink && Br(is || (is = Qn`
      animation: ${0} 1.4s ease-in-out infinite;
    `), Df)), Kf = Bf.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiCircularProgress"
    }), { className: r, color: a = "primary", disableShrink: s = false, size: l = 40, style: c, thickness: d = 3.6, value: p = 0, variant: f = "indeterminate" } = n, h = K(n, Ff), v = u({}, n, {
      color: a,
      disableShrink: s,
      size: l,
      thickness: d,
      value: p,
      variant: f
    }), m = Vf(v), g = {}, C = {}, y = {};
    if (f === "determinate") {
      const $ = 2 * Math.PI * ((It - d) / 2);
      g.strokeDasharray = $.toFixed(3), y["aria-valuenow"] = Math.round(p), g.strokeDashoffset = `${((100 - p) / 100 * $).toFixed(3)}px`, C.transform = "rotate(-90deg)";
    }
    return i.jsx(Uf, u({
      className: G(m.root, r),
      style: u({
        width: l,
        height: l
      }, C, c),
      ownerState: v,
      ref: o,
      role: "progressbar"
    }, y, h, {
      children: i.jsx(Hf, {
        className: m.svg,
        ownerState: v,
        viewBox: `${It / 2} ${It / 2} ${It} ${It}`,
        children: i.jsx(Gf, {
          className: m.circle,
          style: g,
          ownerState: v,
          cx: It,
          cy: It,
          r: (It - d) / 2,
          fill: "none",
          strokeWidth: d
        })
      })
    }));
  });
  function qf(e) {
    const t = Be(e);
    return t.body === e ? Ut(e).innerWidth > t.documentElement.clientWidth : e.scrollHeight > e.clientHeight;
  }
  function jo(e, t) {
    t ? e.setAttribute("aria-hidden", "true") : e.removeAttribute("aria-hidden");
  }
  function ls(e) {
    return parseInt(Ut(e).getComputedStyle(e).paddingRight, 10) || 0;
  }
  function Yf(e) {
    const o = [
      "TEMPLATE",
      "SCRIPT",
      "STYLE",
      "LINK",
      "MAP",
      "META",
      "NOSCRIPT",
      "PICTURE",
      "COL",
      "COLGROUP",
      "PARAM",
      "SLOT",
      "SOURCE",
      "TRACK"
    ].indexOf(e.tagName) !== -1, n = e.tagName === "INPUT" && e.getAttribute("type") === "hidden";
    return o || n;
  }
  function cs(e, t, o, n, r) {
    const a = [
      t,
      o,
      ...n
    ];
    [].forEach.call(e.children, (s) => {
      const l = a.indexOf(s) === -1, c = !Yf(s);
      l && c && jo(s, r);
    });
  }
  function vr(e, t) {
    let o = -1;
    return e.some((n, r) => t(n) ? (o = r, true) : false), o;
  }
  function Xf(e, t) {
    const o = [], n = e.container;
    if (!t.disableScrollLock) {
      if (qf(n)) {
        const s = xi(Be(n));
        o.push({
          value: n.style.paddingRight,
          property: "padding-right",
          el: n
        }), n.style.paddingRight = `${ls(n) + s}px`;
        const l = Be(n).querySelectorAll(".mui-fixed");
        [].forEach.call(l, (c) => {
          o.push({
            value: c.style.paddingRight,
            property: "padding-right",
            el: c
          }), c.style.paddingRight = `${ls(c) + s}px`;
        });
      }
      let a;
      if (n.parentNode instanceof DocumentFragment) a = Be(n).body;
      else {
        const s = n.parentElement, l = Ut(n);
        a = (s == null ? void 0 : s.nodeName) === "HTML" && l.getComputedStyle(s).overflowY === "scroll" ? s : n;
      }
      o.push({
        value: a.style.overflow,
        property: "overflow",
        el: a
      }, {
        value: a.style.overflowX,
        property: "overflow-x",
        el: a
      }, {
        value: a.style.overflowY,
        property: "overflow-y",
        el: a
      }), a.style.overflow = "hidden";
    }
    return () => {
      o.forEach(({ value: a, el: s, property: l }) => {
        a ? s.style.setProperty(l, a) : s.style.removeProperty(l);
      });
    };
  }
  function Zf(e) {
    const t = [];
    return [].forEach.call(e.children, (o) => {
      o.getAttribute("aria-hidden") === "true" && t.push(o);
    }), t;
  }
  class Jf {
    constructor() {
      this.containers = void 0, this.modals = void 0, this.modals = [], this.containers = [];
    }
    add(t, o) {
      let n = this.modals.indexOf(t);
      if (n !== -1) return n;
      n = this.modals.length, this.modals.push(t), t.modalRef && jo(t.modalRef, false);
      const r = Zf(o);
      cs(o, t.mount, t.modalRef, r, true);
      const a = vr(this.containers, (s) => s.container === o);
      return a !== -1 ? (this.containers[a].modals.push(t), n) : (this.containers.push({
        modals: [
          t
        ],
        container: o,
        restore: null,
        hiddenSiblings: r
      }), n);
    }
    mount(t, o) {
      const n = vr(this.containers, (a) => a.modals.indexOf(t) !== -1), r = this.containers[n];
      r.restore || (r.restore = Xf(r, o));
    }
    remove(t, o = true) {
      const n = this.modals.indexOf(t);
      if (n === -1) return n;
      const r = vr(this.containers, (s) => s.modals.indexOf(t) !== -1), a = this.containers[r];
      if (a.modals.splice(a.modals.indexOf(t), 1), this.modals.splice(n, 1), a.modals.length === 0) a.restore && a.restore(), t.modalRef && jo(t.modalRef, o), cs(a.container, t.mount, t.modalRef, a.hiddenSiblings, false), this.containers.splice(r, 1);
      else {
        const s = a.modals[a.modals.length - 1];
        s.modalRef && jo(s.modalRef, false);
      }
      return n;
    }
    isTopModal(t) {
      return this.modals.length > 0 && this.modals[this.modals.length - 1] === t;
    }
  }
  const Je = await I("react"), Qf = [
    "input",
    "select",
    "textarea",
    "a[href]",
    "button",
    "[tabindex]",
    "audio[controls]",
    "video[controls]",
    '[contenteditable]:not([contenteditable="false"])'
  ].join(",");
  function em(e) {
    const t = parseInt(e.getAttribute("tabindex") || "", 10);
    return Number.isNaN(t) ? e.contentEditable === "true" || (e.nodeName === "AUDIO" || e.nodeName === "VIDEO" || e.nodeName === "DETAILS") && e.getAttribute("tabindex") === null ? 0 : e.tabIndex : t;
  }
  function tm(e) {
    if (e.tagName !== "INPUT" || e.type !== "radio" || !e.name) return false;
    const t = (n) => e.ownerDocument.querySelector(`input[type="radio"]${n}`);
    let o = t(`[name="${e.name}"]:checked`);
    return o || (o = t(`[name="${e.name}"]`)), o !== e;
  }
  function om(e) {
    return !(e.disabled || e.tagName === "INPUT" && e.type === "hidden" || tm(e));
  }
  function nm(e) {
    const t = [], o = [];
    return Array.from(e.querySelectorAll(Qf)).forEach((n, r) => {
      const a = em(n);
      a === -1 || !om(n) || (a === 0 ? t.push(n) : o.push({
        documentOrder: r,
        tabIndex: a,
        node: n
      }));
    }), o.sort((n, r) => n.tabIndex === r.tabIndex ? n.documentOrder - r.documentOrder : n.tabIndex - r.tabIndex).map((n) => n.node).concat(t);
  }
  function rm() {
    return true;
  }
  function am(e) {
    const { children: t, disableAutoFocus: o = false, disableEnforceFocus: n = false, disableRestoreFocus: r = false, getTabbable: a = nm, isEnabled: s = rm, open: l } = e, c = Je.useRef(false), d = Je.useRef(null), p = Je.useRef(null), f = Je.useRef(null), h = Je.useRef(null), v = Je.useRef(false), m = Je.useRef(null), g = _e(Wo(t), m), C = Je.useRef(null);
    Je.useEffect(() => {
      !l || !m.current || (v.current = !o);
    }, [
      o,
      l
    ]), Je.useEffect(() => {
      if (!l || !m.current) return;
      const b = Be(m.current);
      return m.current.contains(b.activeElement) || (m.current.hasAttribute("tabIndex") || m.current.setAttribute("tabIndex", "-1"), v.current && m.current.focus()), () => {
        r || (f.current && f.current.focus && (c.current = true, f.current.focus()), f.current = null);
      };
    }, [
      l
    ]), Je.useEffect(() => {
      if (!l || !m.current) return;
      const b = Be(m.current), x = (k) => {
        C.current = k, !(n || !s() || k.key !== "Tab") && b.activeElement === m.current && k.shiftKey && (c.current = true, p.current && p.current.focus());
      }, S = () => {
        const k = m.current;
        if (k === null) return;
        if (!b.hasFocus() || !s() || c.current) {
          c.current = false;
          return;
        }
        if (k.contains(b.activeElement) || n && b.activeElement !== d.current && b.activeElement !== p.current) return;
        if (b.activeElement !== h.current) h.current = null;
        else if (h.current !== null) return;
        if (!v.current) return;
        let z = [];
        if ((b.activeElement === d.current || b.activeElement === p.current) && (z = a(m.current)), z.length > 0) {
          var j, O;
          const F = !!((j = C.current) != null && j.shiftKey && ((O = C.current) == null ? void 0 : O.key) === "Tab"), N = z[0], T = z[z.length - 1];
          typeof N != "string" && typeof T != "string" && (F ? T.focus() : N.focus());
        } else k.focus();
      };
      b.addEventListener("focusin", S), b.addEventListener("keydown", x, true);
      const R = setInterval(() => {
        b.activeElement && b.activeElement.tagName === "BODY" && S();
      }, 50);
      return () => {
        clearInterval(R), b.removeEventListener("focusin", S), b.removeEventListener("keydown", x, true);
      };
    }, [
      o,
      n,
      r,
      s,
      l,
      a
    ]);
    const y = (b) => {
      f.current === null && (f.current = b.relatedTarget), v.current = true, h.current = b.target;
      const x = t.props.onFocus;
      x && x(b);
    }, $ = (b) => {
      f.current === null && (f.current = b.relatedTarget), v.current = true;
    };
    return i.jsxs(Je.Fragment, {
      children: [
        i.jsx("div", {
          tabIndex: l ? 0 : -1,
          onFocus: $,
          ref: d,
          "data-testid": "sentinelStart"
        }),
        Je.cloneElement(t, {
          ref: g,
          onFocus: y
        }),
        i.jsx("div", {
          tabIndex: l ? 0 : -1,
          onFocus: $,
          ref: p,
          "data-testid": "sentinelEnd"
        })
      ]
    });
  }
  const Tt = await I("react");
  function sm(e) {
    return typeof e == "function" ? e() : e;
  }
  function im(e) {
    return e ? e.props.hasOwnProperty("in") : false;
  }
  const lm = new Jf();
  function cm(e) {
    const { container: t, disableEscapeKeyDown: o = false, disableScrollLock: n = false, manager: r = lm, closeAfterTransition: a = false, onTransitionEnter: s, onTransitionExited: l, children: c, onClose: d, open: p, rootRef: f } = e, h = Tt.useRef({}), v = Tt.useRef(null), m = Tt.useRef(null), g = _e(m, f), [C, y] = Tt.useState(!p), $ = im(c);
    let b = true;
    (e["aria-hidden"] === "false" || e["aria-hidden"] === false) && (b = false);
    const x = () => Be(v.current), S = () => (h.current.modalRef = m.current, h.current.mount = v.current, h.current), R = () => {
      r.mount(S(), {
        disableScrollLock: n
      }), m.current && (m.current.scrollTop = 0);
    }, k = ht(() => {
      const L = sm(t) || x().body;
      r.add(S(), L), m.current && R();
    }), z = Tt.useCallback(() => r.isTopModal(S()), [
      r
    ]), j = ht((L) => {
      v.current = L, L && (p && z() ? R() : m.current && jo(m.current, b));
    }), O = Tt.useCallback(() => {
      r.remove(S(), b);
    }, [
      b,
      r
    ]);
    Tt.useEffect(() => () => {
      O();
    }, [
      O
    ]), Tt.useEffect(() => {
      p ? k() : (!$ || !a) && O();
    }, [
      p,
      O,
      $,
      a,
      k
    ]);
    const F = (L) => (A) => {
      var _;
      (_ = L.onKeyDown) == null || _.call(L, A), !(A.key !== "Escape" || A.which === 229 || !z()) && (o || (A.stopPropagation(), d && d(A, "escapeKeyDown")));
    }, N = (L) => (A) => {
      var _;
      (_ = L.onClick) == null || _.call(L, A), A.target === A.currentTarget && d && d(A, "backdropClick");
    };
    return {
      getRootProps: (L = {}) => {
        const A = _o(e);
        delete A.onTransitionEnter, delete A.onTransitionExited;
        const _ = u({}, A, L);
        return u({
          role: "presentation"
        }, _, {
          onKeyDown: F(_),
          ref: g
        });
      },
      getBackdropProps: (L = {}) => {
        const A = L;
        return u({
          "aria-hidden": true
        }, A, {
          onClick: N(A),
          open: p
        });
      },
      getTransitionProps: () => {
        const L = () => {
          y(false), s && s();
        }, A = () => {
          y(true), l && l(), a && O();
        };
        return {
          onEnter: Ia(L, c == null ? void 0 : c.props.onEnter),
          onExited: Ia(A, c == null ? void 0 : c.props.onExited)
        };
      },
      rootRef: g,
      portalRef: j,
      isTopModal: z,
      exited: C,
      hasTransition: $
    };
  }
  function dm(e) {
    return te("MuiModal", e);
  }
  ee("MuiModal", [
    "root",
    "hidden",
    "backdrop"
  ]);
  const um = [
    "BackdropComponent",
    "BackdropProps",
    "classes",
    "className",
    "closeAfterTransition",
    "children",
    "container",
    "component",
    "components",
    "componentsProps",
    "disableAutoFocus",
    "disableEnforceFocus",
    "disableEscapeKeyDown",
    "disablePortal",
    "disableRestoreFocus",
    "disableScrollLock",
    "hideBackdrop",
    "keepMounted",
    "onBackdropClick",
    "onClose",
    "onTransitionEnter",
    "onTransitionExited",
    "open",
    "slotProps",
    "slots",
    "theme"
  ], ds = await I("react"), pm = (e) => {
    const { open: t, exited: o, classes: n } = e;
    return oe({
      root: [
        "root",
        !t && o && "hidden"
      ],
      backdrop: [
        "backdrop"
      ]
    }, dm, n);
  }, fm = W("div", {
    name: "MuiModal",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        !o.open && o.exited && t.hidden
      ];
    }
  })(({ theme: e, ownerState: t }) => u({
    position: "fixed",
    zIndex: (e.vars || e).zIndex.modal,
    right: 0,
    bottom: 0,
    top: 0,
    left: 0
  }, !t.open && t.exited && {
    visibility: "hidden"
  })), mm = W(Bi, {
    name: "MuiModal",
    slot: "Backdrop",
    overridesResolver: (e, t) => t.backdrop
  })({
    zIndex: -1
  }), Di = ds.forwardRef(function(t, o) {
    var n, r, a, s, l, c;
    const d = ne({
      name: "MuiModal",
      props: t
    }), { BackdropComponent: p = mm, BackdropProps: f, className: h, closeAfterTransition: v = false, children: m, container: g, component: C, components: y = {}, componentsProps: $ = {}, disableAutoFocus: b = false, disableEnforceFocus: x = false, disableEscapeKeyDown: S = false, disablePortal: R = false, disableRestoreFocus: k = false, disableScrollLock: z = false, hideBackdrop: j = false, keepMounted: O = false, onBackdropClick: F, open: N, slotProps: T, slots: M } = d, P = K(d, um), L = u({}, d, {
      closeAfterTransition: v,
      disableAutoFocus: b,
      disableEnforceFocus: x,
      disableEscapeKeyDown: S,
      disablePortal: R,
      disableRestoreFocus: k,
      disableScrollLock: z,
      hideBackdrop: j,
      keepMounted: O
    }), { getRootProps: A, getBackdropProps: _, getTransitionProps: U, portalRef: Q, isTopModal: be, exited: ve, hasTransition: ce } = cm(u({}, L, {
      rootRef: o
    })), Y = u({}, L, {
      exited: ve
    }), H = pm(Y), V = {};
    if (m.props.tabIndex === void 0 && (V.tabIndex = "-1"), ce) {
      const { onEnter: J, onExited: X } = U();
      V.onEnter = J, V.onExited = X;
    }
    const de = (n = (r = M == null ? void 0 : M.root) != null ? r : y.Root) != null ? n : fm, he = (a = (s = M == null ? void 0 : M.backdrop) != null ? s : y.Backdrop) != null ? a : p, me = (l = T == null ? void 0 : T.root) != null ? l : $.root, Ie = (c = T == null ? void 0 : T.backdrop) != null ? c : $.backdrop, ae = Ke({
      elementType: de,
      externalSlotProps: me,
      externalForwardedProps: P,
      getSlotProps: A,
      additionalProps: {
        ref: o,
        as: C
      },
      ownerState: Y,
      className: G(h, me == null ? void 0 : me.className, H == null ? void 0 : H.root, !Y.open && Y.exited && (H == null ? void 0 : H.hidden))
    }), Se = Ke({
      elementType: he,
      externalSlotProps: Ie,
      additionalProps: f,
      getSlotProps: (J) => _(u({}, J, {
        onClick: (X) => {
          F && F(X), J != null && J.onClick && J.onClick(X);
        }
      })),
      className: G(Ie == null ? void 0 : Ie.className, f == null ? void 0 : f.className, H == null ? void 0 : H.backdrop),
      ownerState: Y
    });
    return !O && !N && (!ce || ve) ? null : i.jsx(Up, {
      ref: Q,
      container: g,
      disablePortal: R,
      children: i.jsxs(de, u({}, ae, {
        children: [
          !j && p ? i.jsx(he, u({}, Se)) : null,
          i.jsx(am, {
            disableEnforceFocus: x,
            disableAutoFocus: b,
            disableRestoreFocus: k,
            isEnabled: be,
            open: N,
            children: ds.cloneElement(m, V)
          })
        ]
      }))
    });
  });
  function hm(e) {
    return te("MuiDialog", e);
  }
  const xr = ee("MuiDialog", [
    "root",
    "scrollPaper",
    "scrollBody",
    "container",
    "paper",
    "paperScrollPaper",
    "paperScrollBody",
    "paperWidthFalse",
    "paperWidthXs",
    "paperWidthSm",
    "paperWidthMd",
    "paperWidthLg",
    "paperWidthXl",
    "paperFullWidth",
    "paperFullScreen"
  ]), gm = await I("react"), Vi = gm.createContext({}), bm = [
    "aria-describedby",
    "aria-labelledby",
    "BackdropComponent",
    "BackdropProps",
    "children",
    "className",
    "disableEscapeKeyDown",
    "fullScreen",
    "fullWidth",
    "maxWidth",
    "onBackdropClick",
    "onClick",
    "onClose",
    "open",
    "PaperComponent",
    "PaperProps",
    "scroll",
    "TransitionComponent",
    "transitionDuration",
    "TransitionProps"
  ], yr = await I("react"), vm = W(Bi, {
    name: "MuiDialog",
    slot: "Backdrop",
    overrides: (e, t) => t.backdrop
  })({
    zIndex: -1
  }), xm = (e) => {
    const { classes: t, scroll: o, maxWidth: n, fullWidth: r, fullScreen: a } = e, s = {
      root: [
        "root"
      ],
      container: [
        "container",
        `scroll${B(o)}`
      ],
      paper: [
        "paper",
        `paperScroll${B(o)}`,
        `paperWidth${B(String(n))}`,
        r && "paperFullWidth",
        a && "paperFullScreen"
      ]
    };
    return oe(s, hm, t);
  }, ym = W(Di, {
    name: "MuiDialog",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })({
    "@media print": {
      position: "absolute !important"
    }
  }), Cm = W("div", {
    name: "MuiDialog",
    slot: "Container",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.container,
        t[`scroll${B(o.scroll)}`]
      ];
    }
  })(({ ownerState: e }) => u({
    height: "100%",
    "@media print": {
      height: "auto"
    },
    outline: 0
  }, e.scroll === "paper" && {
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }, e.scroll === "body" && {
    overflowY: "auto",
    overflowX: "hidden",
    textAlign: "center",
    "&::after": {
      content: '""',
      display: "inline-block",
      verticalAlign: "middle",
      height: "100%",
      width: "0"
    }
  })), Sm = W(Kn, {
    name: "MuiDialog",
    slot: "Paper",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.paper,
        t[`scrollPaper${B(o.scroll)}`],
        t[`paperWidth${B(String(o.maxWidth))}`],
        o.fullWidth && t.paperFullWidth,
        o.fullScreen && t.paperFullScreen
      ];
    }
  })(({ theme: e, ownerState: t }) => u({
    margin: 32,
    position: "relative",
    overflowY: "auto",
    "@media print": {
      overflowY: "visible",
      boxShadow: "none"
    }
  }, t.scroll === "paper" && {
    display: "flex",
    flexDirection: "column",
    maxHeight: "calc(100% - 64px)"
  }, t.scroll === "body" && {
    display: "inline-block",
    verticalAlign: "middle",
    textAlign: "left"
  }, !t.maxWidth && {
    maxWidth: "calc(100% - 64px)"
  }, t.maxWidth === "xs" && {
    maxWidth: e.breakpoints.unit === "px" ? Math.max(e.breakpoints.values.xs, 444) : `max(${e.breakpoints.values.xs}${e.breakpoints.unit}, 444px)`,
    [`&.${xr.paperScrollBody}`]: {
      [e.breakpoints.down(Math.max(e.breakpoints.values.xs, 444) + 32 * 2)]: {
        maxWidth: "calc(100% - 64px)"
      }
    }
  }, t.maxWidth && t.maxWidth !== "xs" && {
    maxWidth: `${e.breakpoints.values[t.maxWidth]}${e.breakpoints.unit}`,
    [`&.${xr.paperScrollBody}`]: {
      [e.breakpoints.down(e.breakpoints.values[t.maxWidth] + 32 * 2)]: {
        maxWidth: "calc(100% - 64px)"
      }
    }
  }, t.fullWidth && {
    width: "calc(100% - 64px)"
  }, t.fullScreen && {
    margin: 0,
    width: "100%",
    maxWidth: "100%",
    height: "100%",
    maxHeight: "none",
    borderRadius: 0,
    [`&.${xr.paperScrollBody}`]: {
      margin: 0,
      maxWidth: "100%"
    }
  })), po = yr.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiDialog"
    }), r = Hn(), a = {
      enter: r.transitions.duration.enteringScreen,
      exit: r.transitions.duration.leavingScreen
    }, { "aria-describedby": s, "aria-labelledby": l, BackdropComponent: c, BackdropProps: d, children: p, className: f, disableEscapeKeyDown: h = false, fullScreen: v = false, fullWidth: m = false, maxWidth: g = "sm", onBackdropClick: C, onClick: y, onClose: $, open: b, PaperComponent: x = Kn, PaperProps: S = {}, scroll: R = "paper", TransitionComponent: k = Fi, transitionDuration: z = a, TransitionProps: j } = n, O = K(n, bm), F = u({}, n, {
      disableEscapeKeyDown: h,
      fullScreen: v,
      fullWidth: m,
      maxWidth: g,
      scroll: R
    }), N = xm(F), T = yr.useRef(), M = (_) => {
      T.current = _.target === _.currentTarget;
    }, P = (_) => {
      y && y(_), T.current && (T.current = null, C && C(_), $ && $(_, "backdropClick"));
    }, L = Yr(l), A = yr.useMemo(() => ({
      titleId: L
    }), [
      L
    ]);
    return i.jsx(ym, u({
      className: G(N.root, f),
      closeAfterTransition: true,
      components: {
        Backdrop: vm
      },
      componentsProps: {
        backdrop: u({
          transitionDuration: z,
          as: c
        }, d)
      },
      disableEscapeKeyDown: h,
      onClose: $,
      open: b,
      ref: o,
      onClick: P,
      ownerState: F
    }, O, {
      children: i.jsx(k, u({
        appear: true,
        in: b,
        timeout: z,
        role: "presentation"
      }, j, {
        children: i.jsx(Cm, {
          className: G(N.container),
          onMouseDown: M,
          ownerState: F,
          children: i.jsx(Sm, u({
            as: x,
            elevation: 24,
            role: "dialog",
            "aria-describedby": s,
            "aria-labelledby": L
          }, S, {
            className: G(N.paper, S.className),
            ownerState: F,
            children: i.jsx(Vi.Provider, {
              value: A,
              children: p
            })
          }))
        })
      }))
    }));
  });
  function Rm(e) {
    return te("MuiDialogActions", e);
  }
  ee("MuiDialogActions", [
    "root",
    "spacing"
  ]);
  const $m = [
    "className",
    "disableSpacing"
  ], km = await I("react"), wm = (e) => {
    const { classes: t, disableSpacing: o } = e;
    return oe({
      root: [
        "root",
        !o && "spacing"
      ]
    }, Rm, t);
  }, Pm = W("div", {
    name: "MuiDialogActions",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        !o.disableSpacing && t.spacing
      ];
    }
  })(({ ownerState: e }) => u({
    display: "flex",
    alignItems: "center",
    padding: 8,
    justifyContent: "flex-end",
    flex: "0 0 auto"
  }, !e.disableSpacing && {
    "& > :not(style) ~ :not(style)": {
      marginLeft: 8
    }
  })), fo = km.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiDialogActions"
    }), { className: r, disableSpacing: a = false } = n, s = K(n, $m), l = u({}, n, {
      disableSpacing: a
    }), c = wm(l);
    return i.jsx(Pm, u({
      className: G(c.root, r),
      ownerState: l,
      ref: o
    }, s));
  });
  function Em(e) {
    return te("MuiDialogContent", e);
  }
  ee("MuiDialogContent", [
    "root",
    "dividers"
  ]);
  function Im(e) {
    return te("MuiDialogTitle", e);
  }
  const Tm = ee("MuiDialogTitle", [
    "root"
  ]), Mm = [
    "className",
    "dividers"
  ], _m = await I("react"), jm = (e) => {
    const { classes: t, dividers: o } = e;
    return oe({
      root: [
        "root",
        o && "dividers"
      ]
    }, Em, t);
  }, Om = W("div", {
    name: "MuiDialogContent",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        o.dividers && t.dividers
      ];
    }
  })(({ theme: e, ownerState: t }) => u({
    flex: "1 1 auto",
    WebkitOverflowScrolling: "touch",
    overflowY: "auto",
    padding: "20px 24px"
  }, t.dividers ? {
    padding: "16px 24px",
    borderTop: `1px solid ${(e.vars || e).palette.divider}`,
    borderBottom: `1px solid ${(e.vars || e).palette.divider}`
  } : {
    [`.${Tm.root} + &`]: {
      paddingTop: 0
    }
  })), mo = _m.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiDialogContent"
    }), { className: r, dividers: a = false } = n, s = K(n, Mm), l = u({}, n, {
      dividers: a
    }), c = jm(l);
    return i.jsx(Om, u({
      className: G(c.root, r),
      ownerState: l,
      ref: o
    }, s));
  }), Am = [
    "className",
    "id"
  ], us = await I("react"), Nm = (e) => {
    const { classes: t } = e;
    return oe({
      root: [
        "root"
      ]
    }, Im, t);
  }, Lm = W(fe, {
    name: "MuiDialogTitle",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })({
    padding: "16px 24px",
    flex: "0 0 auto"
  }), ho = us.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiDialogTitle"
    }), { className: r, id: a } = n, s = K(n, Am), l = n, c = Nm(l), { titleId: d = a } = us.useContext(Vi);
    return i.jsx(Lm, u({
      component: "h2",
      className: G(c.root, r),
      ownerState: l,
      ref: o,
      variant: "h6",
      id: a ?? d
    }, s));
  });
  function zm(e) {
    return te("MuiDivider", e);
  }
  const ps = ee("MuiDivider", [
    "root",
    "absolute",
    "fullWidth",
    "inset",
    "middle",
    "flexItem",
    "light",
    "vertical",
    "withChildren",
    "withChildrenVertical",
    "textAlignRight",
    "textAlignLeft",
    "wrapper",
    "wrapperVertical"
  ]), Fm = [
    "absolute",
    "children",
    "className",
    "component",
    "flexItem",
    "light",
    "orientation",
    "role",
    "textAlign",
    "variant"
  ], Bm = await I("react"), Wm = (e) => {
    const { absolute: t, children: o, classes: n, flexItem: r, light: a, orientation: s, textAlign: l, variant: c } = e;
    return oe({
      root: [
        "root",
        t && "absolute",
        c,
        a && "light",
        s === "vertical" && "vertical",
        r && "flexItem",
        o && "withChildren",
        o && s === "vertical" && "withChildrenVertical",
        l === "right" && s !== "vertical" && "textAlignRight",
        l === "left" && s !== "vertical" && "textAlignLeft"
      ],
      wrapper: [
        "wrapper",
        s === "vertical" && "wrapperVertical"
      ]
    }, zm, n);
  }, Dm = W("div", {
    name: "MuiDivider",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        o.absolute && t.absolute,
        t[o.variant],
        o.light && t.light,
        o.orientation === "vertical" && t.vertical,
        o.flexItem && t.flexItem,
        o.children && t.withChildren,
        o.children && o.orientation === "vertical" && t.withChildrenVertical,
        o.textAlign === "right" && o.orientation !== "vertical" && t.textAlignRight,
        o.textAlign === "left" && o.orientation !== "vertical" && t.textAlignLeft
      ];
    }
  })(({ theme: e, ownerState: t }) => u({
    margin: 0,
    flexShrink: 0,
    borderWidth: 0,
    borderStyle: "solid",
    borderColor: (e.vars || e).palette.divider,
    borderBottomWidth: "thin"
  }, t.absolute && {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%"
  }, t.light && {
    borderColor: e.vars ? `rgba(${e.vars.palette.dividerChannel} / 0.08)` : pe(e.palette.divider, 0.08)
  }, t.variant === "inset" && {
    marginLeft: 72
  }, t.variant === "middle" && t.orientation === "horizontal" && {
    marginLeft: e.spacing(2),
    marginRight: e.spacing(2)
  }, t.variant === "middle" && t.orientation === "vertical" && {
    marginTop: e.spacing(1),
    marginBottom: e.spacing(1)
  }, t.orientation === "vertical" && {
    height: "100%",
    borderBottomWidth: 0,
    borderRightWidth: "thin"
  }, t.flexItem && {
    alignSelf: "stretch",
    height: "auto"
  }), ({ ownerState: e }) => u({}, e.children && {
    display: "flex",
    whiteSpace: "nowrap",
    textAlign: "center",
    border: 0,
    borderTopStyle: "solid",
    borderLeftStyle: "solid",
    "&::before, &::after": {
      content: '""',
      alignSelf: "center"
    }
  }), ({ theme: e, ownerState: t }) => u({}, t.children && t.orientation !== "vertical" && {
    "&::before, &::after": {
      width: "100%",
      borderTop: `thin solid ${(e.vars || e).palette.divider}`,
      borderTopStyle: "inherit"
    }
  }), ({ theme: e, ownerState: t }) => u({}, t.children && t.orientation === "vertical" && {
    flexDirection: "column",
    "&::before, &::after": {
      height: "100%",
      borderLeft: `thin solid ${(e.vars || e).palette.divider}`,
      borderLeftStyle: "inherit"
    }
  }), ({ ownerState: e }) => u({}, e.textAlign === "right" && e.orientation !== "vertical" && {
    "&::before": {
      width: "90%"
    },
    "&::after": {
      width: "10%"
    }
  }, e.textAlign === "left" && e.orientation !== "vertical" && {
    "&::before": {
      width: "10%"
    },
    "&::after": {
      width: "90%"
    }
  })), Vm = W("span", {
    name: "MuiDivider",
    slot: "Wrapper",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.wrapper,
        o.orientation === "vertical" && t.wrapperVertical
      ];
    }
  })(({ theme: e, ownerState: t }) => u({
    display: "inline-block",
    paddingLeft: `calc(${e.spacing(1)} * 1.2)`,
    paddingRight: `calc(${e.spacing(1)} * 1.2)`
  }, t.orientation === "vertical" && {
    paddingTop: `calc(${e.spacing(1)} * 1.2)`,
    paddingBottom: `calc(${e.spacing(1)} * 1.2)`
  })), Ot = Bm.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiDivider"
    }), { absolute: r = false, children: a, className: s, component: l = a ? "div" : "hr", flexItem: c = false, light: d = false, orientation: p = "horizontal", role: f = l !== "hr" ? "separator" : void 0, textAlign: h = "center", variant: v = "fullWidth" } = n, m = K(n, Fm), g = u({}, n, {
      absolute: r,
      component: l,
      flexItem: c,
      light: d,
      orientation: p,
      role: f,
      textAlign: h,
      variant: v
    }), C = Wm(g);
    return i.jsx(Dm, u({
      as: l,
      className: G(C.root, s),
      role: f,
      ref: o,
      ownerState: g
    }, m, {
      children: a ? i.jsx(Vm, {
        className: C.wrapper,
        ownerState: g,
        children: a
      }) : null
    }));
  });
  Ot.muiSkipListHighlight = true;
  const Um = [
    "disableUnderline",
    "components",
    "componentsProps",
    "fullWidth",
    "hiddenLabel",
    "inputComponent",
    "multiline",
    "slotProps",
    "slots",
    "type"
  ], Hm = await I("react"), Gm = (e) => {
    const { classes: t, disableUnderline: o } = e, r = oe({
      root: [
        "root",
        !o && "underline"
      ],
      input: [
        "input"
      ]
    }, pf, t);
    return u({}, t, r);
  }, Km = W(Zn, {
    shouldForwardProp: (e) => qe(e) || e === "classes",
    name: "MuiFilledInput",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        ...Yn(e, t),
        !o.disableUnderline && t.underline
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    var o;
    const n = e.palette.mode === "light", r = n ? "rgba(0, 0, 0, 0.42)" : "rgba(255, 255, 255, 0.7)", a = n ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.09)", s = n ? "rgba(0, 0, 0, 0.09)" : "rgba(255, 255, 255, 0.13)", l = n ? "rgba(0, 0, 0, 0.12)" : "rgba(255, 255, 255, 0.12)";
    return u({
      position: "relative",
      backgroundColor: e.vars ? e.vars.palette.FilledInput.bg : a,
      borderTopLeftRadius: (e.vars || e).shape.borderRadius,
      borderTopRightRadius: (e.vars || e).shape.borderRadius,
      transition: e.transitions.create("background-color", {
        duration: e.transitions.duration.shorter,
        easing: e.transitions.easing.easeOut
      }),
      "&:hover": {
        backgroundColor: e.vars ? e.vars.palette.FilledInput.hoverBg : s,
        "@media (hover: none)": {
          backgroundColor: e.vars ? e.vars.palette.FilledInput.bg : a
        }
      },
      [`&.${Nt.focused}`]: {
        backgroundColor: e.vars ? e.vars.palette.FilledInput.bg : a
      },
      [`&.${Nt.disabled}`]: {
        backgroundColor: e.vars ? e.vars.palette.FilledInput.disabledBg : l
      }
    }, !t.disableUnderline && {
      "&::after": {
        borderBottom: `2px solid ${(o = (e.vars || e).palette[t.color || "primary"]) == null ? void 0 : o.main}`,
        left: 0,
        bottom: 0,
        content: '""',
        position: "absolute",
        right: 0,
        transform: "scaleX(0)",
        transition: e.transitions.create("transform", {
          duration: e.transitions.duration.shorter,
          easing: e.transitions.easing.easeOut
        }),
        pointerEvents: "none"
      },
      [`&.${Nt.focused}:after`]: {
        transform: "scaleX(1) translateX(0)"
      },
      [`&.${Nt.error}`]: {
        "&::before, &::after": {
          borderBottomColor: (e.vars || e).palette.error.main
        }
      },
      "&::before": {
        borderBottom: `1px solid ${e.vars ? `rgba(${e.vars.palette.common.onBackgroundChannel} / ${e.vars.opacity.inputUnderline})` : r}`,
        left: 0,
        bottom: 0,
        content: '"\\00a0"',
        position: "absolute",
        right: 0,
        transition: e.transitions.create("border-bottom-color", {
          duration: e.transitions.duration.shorter
        }),
        pointerEvents: "none"
      },
      [`&:hover:not(.${Nt.disabled}, .${Nt.error}):before`]: {
        borderBottom: `1px solid ${(e.vars || e).palette.text.primary}`
      },
      [`&.${Nt.disabled}:before`]: {
        borderBottomStyle: "dotted"
      }
    }, t.startAdornment && {
      paddingLeft: 12
    }, t.endAdornment && {
      paddingRight: 12
    }, t.multiline && u({
      padding: "25px 12px 8px"
    }, t.size === "small" && {
      paddingTop: 21,
      paddingBottom: 4
    }, t.hiddenLabel && {
      paddingTop: 16,
      paddingBottom: 17
    }, t.hiddenLabel && t.size === "small" && {
      paddingTop: 8,
      paddingBottom: 9
    }));
  }), qm = W(Jn, {
    name: "MuiFilledInput",
    slot: "Input",
    overridesResolver: Xn
  })(({ theme: e, ownerState: t }) => u({
    paddingTop: 25,
    paddingRight: 12,
    paddingBottom: 8,
    paddingLeft: 12
  }, !e.vars && {
    "&:-webkit-autofill": {
      WebkitBoxShadow: e.palette.mode === "light" ? null : "0 0 0 100px #266798 inset",
      WebkitTextFillColor: e.palette.mode === "light" ? null : "#fff",
      caretColor: e.palette.mode === "light" ? null : "#fff",
      borderTopLeftRadius: "inherit",
      borderTopRightRadius: "inherit"
    }
  }, e.vars && {
    "&:-webkit-autofill": {
      borderTopLeftRadius: "inherit",
      borderTopRightRadius: "inherit"
    },
    [e.getColorSchemeSelector("dark")]: {
      "&:-webkit-autofill": {
        WebkitBoxShadow: "0 0 0 100px #266798 inset",
        WebkitTextFillColor: "#fff",
        caretColor: "#fff"
      }
    }
  }, t.size === "small" && {
    paddingTop: 21,
    paddingBottom: 4
  }, t.hiddenLabel && {
    paddingTop: 16,
    paddingBottom: 17
  }, t.startAdornment && {
    paddingLeft: 0
  }, t.endAdornment && {
    paddingRight: 0
  }, t.hiddenLabel && t.size === "small" && {
    paddingTop: 8,
    paddingBottom: 9
  }, t.multiline && {
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    paddingRight: 0
  })), sa = Hm.forwardRef(function(t, o) {
    var n, r, a, s;
    const l = ne({
      props: t,
      name: "MuiFilledInput"
    }), { components: c = {}, componentsProps: d, fullWidth: p = false, inputComponent: f = "input", multiline: h = false, slotProps: v, slots: m = {}, type: g = "text" } = l, C = K(l, Um), y = u({}, l, {
      fullWidth: p,
      inputComponent: f,
      multiline: h,
      type: g
    }), $ = Gm(l), b = {
      root: {
        ownerState: y
      },
      input: {
        ownerState: y
      }
    }, x = v ?? d ? et(b, v ?? d) : b, S = (n = (r = m.root) != null ? r : c.Root) != null ? n : Km, R = (a = (s = m.input) != null ? s : c.Input) != null ? a : qm;
    return i.jsx(aa, u({
      slots: {
        root: S,
        input: R
      },
      componentsProps: x,
      fullWidth: p,
      inputComponent: f,
      multiline: h,
      ref: o,
      type: g
    }, C, {
      classes: $
    }));
  });
  sa.muiName = "Input";
  function Ym(e) {
    return te("MuiFormControl", e);
  }
  ee("MuiFormControl", [
    "root",
    "marginNone",
    "marginNormal",
    "marginDense",
    "fullWidth",
    "disabled"
  ]);
  const Xm = [
    "children",
    "className",
    "color",
    "component",
    "disabled",
    "error",
    "focused",
    "fullWidth",
    "hiddenLabel",
    "margin",
    "required",
    "size",
    "variant"
  ], Lt = await I("react"), Zm = (e) => {
    const { classes: t, margin: o, fullWidth: n } = e, r = {
      root: [
        "root",
        o !== "none" && `margin${B(o)}`,
        n && "fullWidth"
      ]
    };
    return oe(r, Ym, t);
  }, Jm = W("div", {
    name: "MuiFormControl",
    slot: "Root",
    overridesResolver: ({ ownerState: e }, t) => u({}, t.root, t[`margin${B(e.margin)}`], e.fullWidth && t.fullWidth)
  })(({ ownerState: e }) => u({
    display: "inline-flex",
    flexDirection: "column",
    position: "relative",
    minWidth: 0,
    padding: 0,
    margin: 0,
    border: 0,
    verticalAlign: "top"
  }, e.margin === "normal" && {
    marginTop: 16,
    marginBottom: 8
  }, e.margin === "dense" && {
    marginTop: 8,
    marginBottom: 4
  }, e.fullWidth && {
    width: "100%"
  })), Ui = Lt.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiFormControl"
    }), { children: r, className: a, color: s = "primary", component: l = "div", disabled: c = false, error: d = false, focused: p, fullWidth: f = false, hiddenLabel: h = false, margin: v = "none", required: m = false, size: g = "medium", variant: C = "outlined" } = n, y = K(n, Xm), $ = u({}, n, {
      color: s,
      component: l,
      disabled: c,
      error: d,
      fullWidth: f,
      hiddenLabel: h,
      margin: v,
      required: m,
      size: g,
      variant: C
    }), b = Zm($), [x, S] = Lt.useState(() => {
      let T = false;
      return r && Lt.Children.forEach(r, (M) => {
        if (!dn(M, [
          "Input",
          "Select"
        ])) return;
        const P = dn(M, [
          "Select"
        ]) ? M.props.input : M;
        P && rf(P.props) && (T = true);
      }), T;
    }), [R, k] = Lt.useState(() => {
      let T = false;
      return r && Lt.Children.forEach(r, (M) => {
        dn(M, [
          "Input",
          "Select"
        ]) && (Rn(M.props, true) || Rn(M.props.inputProps, true)) && (T = true);
      }), T;
    }), [z, j] = Lt.useState(false);
    c && z && j(false);
    const O = p !== void 0 && !c ? p : z;
    let F;
    const N = Lt.useMemo(() => ({
      adornedStart: x,
      setAdornedStart: S,
      color: s,
      disabled: c,
      error: d,
      filled: R,
      focused: O,
      fullWidth: f,
      hiddenLabel: h,
      size: g,
      onBlur: () => {
        j(false);
      },
      onEmpty: () => {
        k(false);
      },
      onFilled: () => {
        k(true);
      },
      onFocus: () => {
        j(true);
      },
      registerEffect: F,
      required: m,
      variant: C
    }), [
      x,
      s,
      c,
      d,
      R,
      O,
      f,
      h,
      F,
      m,
      g,
      C
    ]);
    return i.jsx(ra.Provider, {
      value: N,
      children: i.jsx(Jm, u({
        as: l,
        ownerState: $,
        className: G(b.root, a),
        ref: o
      }, y, {
        children: r
      }))
    });
  });
  function Qm(e) {
    return te("MuiFormHelperText", e);
  }
  const fs = ee("MuiFormHelperText", [
    "root",
    "error",
    "disabled",
    "sizeSmall",
    "sizeMedium",
    "contained",
    "focused",
    "filled",
    "required"
  ]);
  var ms;
  const eh = [
    "children",
    "className",
    "component",
    "disabled",
    "error",
    "filled",
    "focused",
    "margin",
    "required",
    "variant"
  ], th = await I("react"), oh = (e) => {
    const { classes: t, contained: o, size: n, disabled: r, error: a, filled: s, focused: l, required: c } = e, d = {
      root: [
        "root",
        r && "disabled",
        a && "error",
        n && `size${B(n)}`,
        o && "contained",
        l && "focused",
        s && "filled",
        c && "required"
      ]
    };
    return oe(d, Qm, t);
  }, nh = W("p", {
    name: "MuiFormHelperText",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        o.size && t[`size${B(o.size)}`],
        o.contained && t.contained,
        o.filled && t.filled
      ];
    }
  })(({ theme: e, ownerState: t }) => u({
    color: (e.vars || e).palette.text.secondary
  }, e.typography.caption, {
    textAlign: "left",
    marginTop: 3,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0,
    [`&.${fs.disabled}`]: {
      color: (e.vars || e).palette.text.disabled
    },
    [`&.${fs.error}`]: {
      color: (e.vars || e).palette.error.main
    }
  }, t.size === "small" && {
    marginTop: 4
  }, t.contained && {
    marginLeft: 14,
    marginRight: 14
  })), rh = th.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiFormHelperText"
    }), { children: r, className: a, component: s = "p" } = n, l = K(n, eh), c = Ht(), d = Co({
      props: n,
      muiFormControl: c,
      states: [
        "variant",
        "size",
        "disabled",
        "error",
        "filled",
        "focused",
        "required"
      ]
    }), p = u({}, n, {
      component: s,
      contained: d.variant === "filled" || d.variant === "outlined",
      variant: d.variant,
      size: d.size,
      disabled: d.disabled,
      error: d.error,
      filled: d.filled,
      focused: d.focused,
      required: d.required
    }), f = oh(p);
    return i.jsx(nh, u({
      as: s,
      ownerState: p,
      className: G(f.root, a),
      ref: o
    }, l, {
      children: r === " " ? ms || (ms = i.jsx("span", {
        className: "notranslate",
        children: "\u200B"
      })) : r
    }));
  });
  function ah(e) {
    return te("MuiFormLabel", e);
  }
  const Oo = ee("MuiFormLabel", [
    "root",
    "colorSecondary",
    "focused",
    "disabled",
    "error",
    "filled",
    "required",
    "asterisk"
  ]), sh = [
    "children",
    "className",
    "color",
    "component",
    "disabled",
    "error",
    "filled",
    "focused",
    "required"
  ], ih = await I("react"), lh = (e) => {
    const { classes: t, color: o, focused: n, disabled: r, error: a, filled: s, required: l } = e, c = {
      root: [
        "root",
        `color${B(o)}`,
        r && "disabled",
        a && "error",
        s && "filled",
        n && "focused",
        l && "required"
      ],
      asterisk: [
        "asterisk",
        a && "error"
      ]
    };
    return oe(c, ah, t);
  }, ch = W("label", {
    name: "MuiFormLabel",
    slot: "Root",
    overridesResolver: ({ ownerState: e }, t) => u({}, t.root, e.color === "secondary" && t.colorSecondary, e.filled && t.filled)
  })(({ theme: e, ownerState: t }) => u({
    color: (e.vars || e).palette.text.secondary
  }, e.typography.body1, {
    lineHeight: "1.4375em",
    padding: 0,
    position: "relative",
    [`&.${Oo.focused}`]: {
      color: (e.vars || e).palette[t.color].main
    },
    [`&.${Oo.disabled}`]: {
      color: (e.vars || e).palette.text.disabled
    },
    [`&.${Oo.error}`]: {
      color: (e.vars || e).palette.error.main
    }
  })), dh = W("span", {
    name: "MuiFormLabel",
    slot: "Asterisk",
    overridesResolver: (e, t) => t.asterisk
  })(({ theme: e }) => ({
    [`&.${Oo.error}`]: {
      color: (e.vars || e).palette.error.main
    }
  })), uh = ih.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiFormLabel"
    }), { children: r, className: a, component: s = "label" } = n, l = K(n, sh), c = Ht(), d = Co({
      props: n,
      muiFormControl: c,
      states: [
        "color",
        "required",
        "focused",
        "disabled",
        "error",
        "filled"
      ]
    }), p = u({}, n, {
      color: d.color || "primary",
      component: s,
      disabled: d.disabled,
      error: d.error,
      filled: d.filled,
      focused: d.focused,
      required: d.required
    }), f = lh(p);
    return i.jsxs(ch, u({
      as: s,
      ownerState: p,
      className: G(f.root, a),
      ref: o
    }, l, {
      children: [
        r,
        d.required && i.jsxs(dh, {
          ownerState: p,
          "aria-hidden": true,
          className: f.asterisk,
          children: [
            "\u2009",
            "*"
          ]
        })
      ]
    }));
  }), ph = [
    "addEndListener",
    "appear",
    "children",
    "easing",
    "in",
    "onEnter",
    "onEntered",
    "onEntering",
    "onExit",
    "onExited",
    "onExiting",
    "style",
    "timeout",
    "TransitionComponent"
  ], Qo = await I("react");
  function Fr(e) {
    return `scale(${e}, ${e ** 2})`;
  }
  const fh = {
    entering: {
      opacity: 1,
      transform: Fr(1)
    },
    entered: {
      opacity: 1,
      transform: "none"
    }
  }, Cr = typeof navigator < "u" && /^((?!chrome|android).)*(safari|mobile)/i.test(navigator.userAgent) && /(os |version\/)15(.|_)4/i.test(navigator.userAgent), Hi = Qo.forwardRef(function(t, o) {
    const { addEndListener: n, appear: r = true, children: a, easing: s, in: l, onEnter: c, onEntered: d, onEntering: p, onExit: f, onExited: h, onExiting: v, style: m, timeout: g = "auto", TransitionComponent: C = ft } = t, y = K(t, ph), $ = Xr(), b = Qo.useRef(), x = Hn(), S = Qo.useRef(null), R = _e(S, Wo(a), o), k = (P) => (L) => {
      if (P) {
        const A = S.current;
        L === void 0 ? P(A) : P(A, L);
      }
    }, z = k(p), j = k((P, L) => {
      Ni(P);
      const { duration: A, delay: _, easing: U } = co({
        style: m,
        timeout: g,
        easing: s
      }, {
        mode: "enter"
      });
      let Q;
      g === "auto" ? (Q = x.transitions.getAutoHeightDuration(P.clientHeight), b.current = Q) : Q = A, P.style.transition = [
        x.transitions.create("opacity", {
          duration: Q,
          delay: _
        }),
        x.transitions.create("transform", {
          duration: Cr ? Q : Q * 0.666,
          delay: _,
          easing: U
        })
      ].join(","), c && c(P, L);
    }), O = k(d), F = k(v), N = k((P) => {
      const { duration: L, delay: A, easing: _ } = co({
        style: m,
        timeout: g,
        easing: s
      }, {
        mode: "exit"
      });
      let U;
      g === "auto" ? (U = x.transitions.getAutoHeightDuration(P.clientHeight), b.current = U) : U = L, P.style.transition = [
        x.transitions.create("opacity", {
          duration: U,
          delay: A
        }),
        x.transitions.create("transform", {
          duration: Cr ? U : U * 0.666,
          delay: Cr ? A : A || U * 0.333,
          easing: _
        })
      ].join(","), P.style.opacity = 0, P.style.transform = Fr(0.75), f && f(P);
    }), T = k(h), M = (P) => {
      g === "auto" && $.start(b.current || 0, P), n && n(S.current, P);
    };
    return i.jsx(C, u({
      appear: r,
      in: l,
      nodeRef: S,
      onEnter: j,
      onEntered: O,
      onEntering: z,
      onExit: N,
      onExited: T,
      onExiting: F,
      addEndListener: M,
      timeout: g === "auto" ? null : g
    }, y, {
      children: (P, L) => Qo.cloneElement(a, u({
        style: u({
          opacity: 0,
          transform: Fr(0.75),
          visibility: P === "exited" && !l ? "hidden" : void 0
        }, fh[P], m, a.props.style),
        ref: R
      }, L))
    }));
  });
  Hi.muiSupportAuto = true;
  const mh = [
    "disableUnderline",
    "components",
    "componentsProps",
    "fullWidth",
    "inputComponent",
    "multiline",
    "slotProps",
    "slots",
    "type"
  ], hh = await I("react"), gh = (e) => {
    const { classes: t, disableUnderline: o } = e, r = oe({
      root: [
        "root",
        !o && "underline"
      ],
      input: [
        "input"
      ]
    }, df, t);
    return u({}, t, r);
  }, bh = W(Zn, {
    shouldForwardProp: (e) => qe(e) || e === "classes",
    name: "MuiInput",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        ...Yn(e, t),
        !o.disableUnderline && t.underline
      ];
    }
  })(({ theme: e, ownerState: t }) => {
    let n = e.palette.mode === "light" ? "rgba(0, 0, 0, 0.42)" : "rgba(255, 255, 255, 0.7)";
    return e.vars && (n = `rgba(${e.vars.palette.common.onBackgroundChannel} / ${e.vars.opacity.inputUnderline})`), u({
      position: "relative"
    }, t.formControl && {
      "label + &": {
        marginTop: 16
      }
    }, !t.disableUnderline && {
      "&::after": {
        borderBottom: `2px solid ${(e.vars || e).palette[t.color].main}`,
        left: 0,
        bottom: 0,
        content: '""',
        position: "absolute",
        right: 0,
        transform: "scaleX(0)",
        transition: e.transitions.create("transform", {
          duration: e.transitions.duration.shorter,
          easing: e.transitions.easing.easeOut
        }),
        pointerEvents: "none"
      },
      [`&.${$o.focused}:after`]: {
        transform: "scaleX(1) translateX(0)"
      },
      [`&.${$o.error}`]: {
        "&::before, &::after": {
          borderBottomColor: (e.vars || e).palette.error.main
        }
      },
      "&::before": {
        borderBottom: `1px solid ${n}`,
        left: 0,
        bottom: 0,
        content: '"\\00a0"',
        position: "absolute",
        right: 0,
        transition: e.transitions.create("border-bottom-color", {
          duration: e.transitions.duration.shorter
        }),
        pointerEvents: "none"
      },
      [`&:hover:not(.${$o.disabled}, .${$o.error}):before`]: {
        borderBottom: `2px solid ${(e.vars || e).palette.text.primary}`,
        "@media (hover: none)": {
          borderBottom: `1px solid ${n}`
        }
      },
      [`&.${$o.disabled}:before`]: {
        borderBottomStyle: "dotted"
      }
    });
  }), vh = W(Jn, {
    name: "MuiInput",
    slot: "Input",
    overridesResolver: Xn
  })({}), ia = hh.forwardRef(function(t, o) {
    var n, r, a, s;
    const l = ne({
      props: t,
      name: "MuiInput"
    }), { disableUnderline: c, components: d = {}, componentsProps: p, fullWidth: f = false, inputComponent: h = "input", multiline: v = false, slotProps: m, slots: g = {}, type: C = "text" } = l, y = K(l, mh), $ = gh(l), x = {
      root: {
        ownerState: {
          disableUnderline: c
        }
      }
    }, S = m ?? p ? et(m ?? p, x) : x, R = (n = (r = g.root) != null ? r : d.Root) != null ? n : bh, k = (a = (s = g.input) != null ? s : d.Input) != null ? a : vh;
    return i.jsx(aa, u({
      slots: {
        root: R,
        input: k
      },
      slotProps: S,
      fullWidth: f,
      inputComponent: h,
      multiline: v,
      ref: o,
      type: C
    }, y, {
      classes: $
    }));
  });
  ia.muiName = "Input";
  function xh(e) {
    return te("MuiInputLabel", e);
  }
  ee("MuiInputLabel", [
    "root",
    "focused",
    "disabled",
    "error",
    "required",
    "asterisk",
    "formControl",
    "sizeSmall",
    "shrink",
    "animated",
    "standard",
    "filled",
    "outlined"
  ]);
  const yh = [
    "disableAnimation",
    "margin",
    "shrink",
    "variant",
    "className"
  ], Ch = await I("react"), Sh = (e) => {
    const { classes: t, formControl: o, size: n, shrink: r, disableAnimation: a, variant: s, required: l } = e, c = {
      root: [
        "root",
        o && "formControl",
        !a && "animated",
        r && "shrink",
        n && n !== "normal" && `size${B(n)}`,
        s
      ],
      asterisk: [
        l && "asterisk"
      ]
    }, d = oe(c, xh, t);
    return u({}, t, d);
  }, Rh = W(uh, {
    shouldForwardProp: (e) => qe(e) || e === "classes",
    name: "MuiInputLabel",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        {
          [`& .${Oo.asterisk}`]: t.asterisk
        },
        t.root,
        o.formControl && t.formControl,
        o.size === "small" && t.sizeSmall,
        o.shrink && t.shrink,
        !o.disableAnimation && t.animated,
        o.focused && t.focused,
        t[o.variant]
      ];
    }
  })(({ theme: e, ownerState: t }) => u({
    display: "block",
    transformOrigin: "top left",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%"
  }, t.formControl && {
    position: "absolute",
    left: 0,
    top: 0,
    transform: "translate(0, 20px) scale(1)"
  }, t.size === "small" && {
    transform: "translate(0, 17px) scale(1)"
  }, t.shrink && {
    transform: "translate(0, -1.5px) scale(0.75)",
    transformOrigin: "top left",
    maxWidth: "133%"
  }, !t.disableAnimation && {
    transition: e.transitions.create([
      "color",
      "transform",
      "max-width"
    ], {
      duration: e.transitions.duration.shorter,
      easing: e.transitions.easing.easeOut
    })
  }, t.variant === "filled" && u({
    zIndex: 1,
    pointerEvents: "none",
    transform: "translate(12px, 16px) scale(1)",
    maxWidth: "calc(100% - 24px)"
  }, t.size === "small" && {
    transform: "translate(12px, 13px) scale(1)"
  }, t.shrink && u({
    userSelect: "none",
    pointerEvents: "auto",
    transform: "translate(12px, 7px) scale(0.75)",
    maxWidth: "calc(133% - 24px)"
  }, t.size === "small" && {
    transform: "translate(12px, 4px) scale(0.75)"
  })), t.variant === "outlined" && u({
    zIndex: 1,
    pointerEvents: "none",
    transform: "translate(14px, 16px) scale(1)",
    maxWidth: "calc(100% - 24px)"
  }, t.size === "small" && {
    transform: "translate(14px, 9px) scale(1)"
  }, t.shrink && {
    userSelect: "none",
    pointerEvents: "auto",
    maxWidth: "calc(133% - 32px)",
    transform: "translate(14px, -9px) scale(0.75)"
  }))), Gi = Ch.forwardRef(function(t, o) {
    const n = ne({
      name: "MuiInputLabel",
      props: t
    }), { disableAnimation: r = false, shrink: a, className: s } = n, l = K(n, yh), c = Ht();
    let d = a;
    typeof d > "u" && c && (d = c.filled || c.focused || c.adornedStart);
    const p = Co({
      props: n,
      muiFormControl: c,
      states: [
        "size",
        "variant",
        "required",
        "focused"
      ]
    }), f = u({}, n, {
      disableAnimation: r,
      formControl: c,
      shrink: d,
      size: p.size,
      variant: p.variant,
      required: p.required,
      focused: p.focused
    }), h = Sh(f);
    return i.jsx(Rh, u({
      "data-shrink": d,
      ownerState: f,
      ref: o,
      className: G(h.root, s)
    }, l, {
      classes: h
    }));
  }), $h = await I("react"), bt = $h.createContext({});
  function kh(e) {
    return te("MuiList", e);
  }
  ee("MuiList", [
    "root",
    "padding",
    "dense",
    "subheader"
  ]);
  const wh = [
    "children",
    "className",
    "component",
    "dense",
    "disablePadding",
    "subheader"
  ], hs = await I("react"), Ph = (e) => {
    const { classes: t, disablePadding: o, dense: n, subheader: r } = e;
    return oe({
      root: [
        "root",
        !o && "padding",
        n && "dense",
        r && "subheader"
      ]
    }, kh, t);
  }, Eh = W("ul", {
    name: "MuiList",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        !o.disablePadding && t.padding,
        o.dense && t.dense,
        o.subheader && t.subheader
      ];
    }
  })(({ ownerState: e }) => u({
    listStyle: "none",
    margin: 0,
    padding: 0,
    position: "relative"
  }, !e.disablePadding && {
    paddingTop: 8,
    paddingBottom: 8
  }, e.subheader && {
    paddingTop: 0
  })), la = hs.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiList"
    }), { children: r, className: a, component: s = "ul", dense: l = false, disablePadding: c = false, subheader: d } = n, p = K(n, wh), f = hs.useMemo(() => ({
      dense: l
    }), [
      l
    ]), h = u({}, n, {
      component: s,
      dense: l,
      disablePadding: c
    }), v = Ph(h);
    return i.jsx(bt.Provider, {
      value: f,
      children: i.jsxs(Eh, u({
        as: s,
        className: G(v.root, a),
        ref: o,
        ownerState: h
      }, p, {
        children: [
          d,
          r
        ]
      }))
    });
  });
  function Ih(e) {
    return te("MuiListItem", e);
  }
  const ao = ee("MuiListItem", [
    "root",
    "container",
    "focusVisible",
    "dense",
    "alignItemsFlexStart",
    "disabled",
    "divider",
    "gutters",
    "padding",
    "button",
    "secondaryAction",
    "selected"
  ]);
  function Th(e) {
    return te("MuiListItemButton", e);
  }
  const so = ee("MuiListItemButton", [
    "root",
    "focusVisible",
    "dense",
    "alignItemsFlexStart",
    "disabled",
    "divider",
    "gutters",
    "selected"
  ]), Mh = [
    "alignItems",
    "autoFocus",
    "component",
    "children",
    "dense",
    "disableGutters",
    "divider",
    "focusVisibleClassName",
    "selected",
    "className"
  ], en = await I("react"), _h = (e, t) => {
    const { ownerState: o } = e;
    return [
      t.root,
      o.dense && t.dense,
      o.alignItems === "flex-start" && t.alignItemsFlexStart,
      o.divider && t.divider,
      !o.disableGutters && t.gutters
    ];
  }, jh = (e) => {
    const { alignItems: t, classes: o, dense: n, disabled: r, disableGutters: a, divider: s, selected: l } = e, d = oe({
      root: [
        "root",
        n && "dense",
        !a && "gutters",
        s && "divider",
        r && "disabled",
        t === "flex-start" && "alignItemsFlexStart",
        l && "selected"
      ]
    }, Th, o);
    return u({}, o, d);
  }, Oh = W(kt, {
    shouldForwardProp: (e) => qe(e) || e === "classes",
    name: "MuiListItemButton",
    slot: "Root",
    overridesResolver: _h
  })(({ theme: e, ownerState: t }) => u({
    display: "flex",
    flexGrow: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    position: "relative",
    textDecoration: "none",
    minWidth: 0,
    boxSizing: "border-box",
    textAlign: "left",
    paddingTop: 8,
    paddingBottom: 8,
    transition: e.transitions.create("background-color", {
      duration: e.transitions.duration.shortest
    }),
    "&:hover": {
      textDecoration: "none",
      backgroundColor: (e.vars || e).palette.action.hover,
      "@media (hover: none)": {
        backgroundColor: "transparent"
      }
    },
    [`&.${so.selected}`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / ${e.vars.palette.action.selectedOpacity})` : pe(e.palette.primary.main, e.palette.action.selectedOpacity),
      [`&.${so.focusVisible}`]: {
        backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.focusOpacity}))` : pe(e.palette.primary.main, e.palette.action.selectedOpacity + e.palette.action.focusOpacity)
      }
    },
    [`&.${so.selected}:hover`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.hoverOpacity}))` : pe(e.palette.primary.main, e.palette.action.selectedOpacity + e.palette.action.hoverOpacity),
      "@media (hover: none)": {
        backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / ${e.vars.palette.action.selectedOpacity})` : pe(e.palette.primary.main, e.palette.action.selectedOpacity)
      }
    },
    [`&.${so.focusVisible}`]: {
      backgroundColor: (e.vars || e).palette.action.focus
    },
    [`&.${so.disabled}`]: {
      opacity: (e.vars || e).palette.action.disabledOpacity
    }
  }, t.divider && {
    borderBottom: `1px solid ${(e.vars || e).palette.divider}`,
    backgroundClip: "padding-box"
  }, t.alignItems === "flex-start" && {
    alignItems: "flex-start"
  }, !t.disableGutters && {
    paddingLeft: 16,
    paddingRight: 16
  }, t.dense && {
    paddingTop: 4,
    paddingBottom: 4
  })), Ah = en.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiListItemButton"
    }), { alignItems: r = "center", autoFocus: a = false, component: s = "div", children: l, dense: c = false, disableGutters: d = false, divider: p = false, focusVisibleClassName: f, selected: h = false, className: v } = n, m = K(n, Mh), g = en.useContext(bt), C = en.useMemo(() => ({
      dense: c || g.dense || false,
      alignItems: r,
      disableGutters: d
    }), [
      r,
      g.dense,
      c,
      d
    ]), y = en.useRef(null);
    pt(() => {
      a && y.current && y.current.focus();
    }, [
      a
    ]);
    const $ = u({}, n, {
      alignItems: r,
      dense: C.dense,
      disableGutters: d,
      divider: p,
      selected: h
    }), b = jh($), x = _e(y, o);
    return i.jsx(bt.Provider, {
      value: C,
      children: i.jsx(Oh, u({
        ref: x,
        href: m.href || m.to,
        component: (m.href || m.to) && s === "div" ? "button" : s,
        focusVisibleClassName: G(b.focusVisible, f),
        ownerState: $,
        className: G(b.root, v)
      }, m, {
        classes: b,
        children: l
      }))
    });
  });
  function Nh(e) {
    return te("MuiListItemSecondaryAction", e);
  }
  ee("MuiListItemSecondaryAction", [
    "root",
    "disableGutters"
  ]);
  const Lh = [
    "className"
  ], gs = await I("react"), zh = (e) => {
    const { disableGutters: t, classes: o } = e;
    return oe({
      root: [
        "root",
        t && "disableGutters"
      ]
    }, Nh, o);
  }, Fh = W("div", {
    name: "MuiListItemSecondaryAction",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        o.disableGutters && t.disableGutters
      ];
    }
  })(({ ownerState: e }) => u({
    position: "absolute",
    right: 16,
    top: "50%",
    transform: "translateY(-50%)"
  }, e.disableGutters && {
    right: 0
  })), ca = gs.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiListItemSecondaryAction"
    }), { className: r } = n, a = K(n, Lh), s = gs.useContext(bt), l = u({}, n, {
      disableGutters: s.disableGutters
    }), c = zh(l);
    return i.jsx(Fh, u({
      className: G(c.root, r),
      ownerState: l,
      ref: o
    }, a));
  });
  ca.muiName = "ListItemSecondaryAction";
  const Bh = [
    "className"
  ], Wh = [
    "alignItems",
    "autoFocus",
    "button",
    "children",
    "className",
    "component",
    "components",
    "componentsProps",
    "ContainerComponent",
    "ContainerProps",
    "dense",
    "disabled",
    "disableGutters",
    "disablePadding",
    "divider",
    "focusVisibleClassName",
    "secondaryAction",
    "selected",
    "slotProps",
    "slots"
  ], ko = await I("react"), Dh = (e, t) => {
    const { ownerState: o } = e;
    return [
      t.root,
      o.dense && t.dense,
      o.alignItems === "flex-start" && t.alignItemsFlexStart,
      o.divider && t.divider,
      !o.disableGutters && t.gutters,
      !o.disablePadding && t.padding,
      o.button && t.button,
      o.hasSecondaryAction && t.secondaryAction
    ];
  }, Vh = (e) => {
    const { alignItems: t, button: o, classes: n, dense: r, disabled: a, disableGutters: s, disablePadding: l, divider: c, hasSecondaryAction: d, selected: p } = e;
    return oe({
      root: [
        "root",
        r && "dense",
        !s && "gutters",
        !l && "padding",
        c && "divider",
        a && "disabled",
        o && "button",
        t === "flex-start" && "alignItemsFlexStart",
        d && "secondaryAction",
        p && "selected"
      ],
      container: [
        "container"
      ]
    }, Ih, n);
  }, Uh = W("div", {
    name: "MuiListItem",
    slot: "Root",
    overridesResolver: Dh
  })(({ theme: e, ownerState: t }) => u({
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    position: "relative",
    textDecoration: "none",
    width: "100%",
    boxSizing: "border-box",
    textAlign: "left"
  }, !t.disablePadding && u({
    paddingTop: 8,
    paddingBottom: 8
  }, t.dense && {
    paddingTop: 4,
    paddingBottom: 4
  }, !t.disableGutters && {
    paddingLeft: 16,
    paddingRight: 16
  }, !!t.secondaryAction && {
    paddingRight: 48
  }), !!t.secondaryAction && {
    [`& > .${so.root}`]: {
      paddingRight: 48
    }
  }, {
    [`&.${ao.focusVisible}`]: {
      backgroundColor: (e.vars || e).palette.action.focus
    },
    [`&.${ao.selected}`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / ${e.vars.palette.action.selectedOpacity})` : pe(e.palette.primary.main, e.palette.action.selectedOpacity),
      [`&.${ao.focusVisible}`]: {
        backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.focusOpacity}))` : pe(e.palette.primary.main, e.palette.action.selectedOpacity + e.palette.action.focusOpacity)
      }
    },
    [`&.${ao.disabled}`]: {
      opacity: (e.vars || e).palette.action.disabledOpacity
    }
  }, t.alignItems === "flex-start" && {
    alignItems: "flex-start"
  }, t.divider && {
    borderBottom: `1px solid ${(e.vars || e).palette.divider}`,
    backgroundClip: "padding-box"
  }, t.button && {
    transition: e.transitions.create("background-color", {
      duration: e.transitions.duration.shortest
    }),
    "&:hover": {
      textDecoration: "none",
      backgroundColor: (e.vars || e).palette.action.hover,
      "@media (hover: none)": {
        backgroundColor: "transparent"
      }
    },
    [`&.${ao.selected}:hover`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.hoverOpacity}))` : pe(e.palette.primary.main, e.palette.action.selectedOpacity + e.palette.action.hoverOpacity),
      "@media (hover: none)": {
        backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / ${e.vars.palette.action.selectedOpacity})` : pe(e.palette.primary.main, e.palette.action.selectedOpacity)
      }
    }
  }, t.hasSecondaryAction && {
    paddingRight: 48
  })), Hh = W("li", {
    name: "MuiListItem",
    slot: "Container",
    overridesResolver: (e, t) => t.container
  })({
    position: "relative"
  }), Gh = ko.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiListItem"
    }), { alignItems: r = "center", autoFocus: a = false, button: s = false, children: l, className: c, component: d, components: p = {}, componentsProps: f = {}, ContainerComponent: h = "li", ContainerProps: { className: v } = {}, dense: m = false, disabled: g = false, disableGutters: C = false, disablePadding: y = false, divider: $ = false, focusVisibleClassName: b, secondaryAction: x, selected: S = false, slotProps: R = {}, slots: k = {} } = n, z = K(n.ContainerProps, Bh), j = K(n, Wh), O = ko.useContext(bt), F = ko.useMemo(() => ({
      dense: m || O.dense || false,
      alignItems: r,
      disableGutters: C
    }), [
      r,
      O.dense,
      m,
      C
    ]), N = ko.useRef(null);
    pt(() => {
      a && N.current && N.current.focus();
    }, [
      a
    ]);
    const T = ko.Children.toArray(l), M = T.length && dn(T[T.length - 1], [
      "ListItemSecondaryAction"
    ]), P = u({}, n, {
      alignItems: r,
      autoFocus: a,
      button: s,
      dense: F.dense,
      disabled: g,
      disableGutters: C,
      disablePadding: y,
      divider: $,
      hasSecondaryAction: M,
      selected: S
    }), L = Vh(P), A = _e(N, o), _ = k.root || p.Root || Uh, U = R.root || f.root || {}, Q = u({
      className: G(L.root, U.className, c),
      disabled: g
    }, j);
    let be = d || "li";
    return s && (Q.component = d || "div", Q.focusVisibleClassName = G(ao.focusVisible, b), be = kt), M ? (be = !Q.component && !d ? "div" : be, h === "li" && (be === "li" ? be = "div" : Q.component === "li" && (Q.component = "div")), i.jsx(bt.Provider, {
      value: F,
      children: i.jsxs(Hh, u({
        as: h,
        className: G(L.container, v),
        ref: A,
        ownerState: P
      }, z, {
        children: [
          i.jsx(_, u({}, U, !gt(_) && {
            as: be,
            ownerState: u({}, P, U.ownerState)
          }, Q, {
            children: T
          })),
          T.pop()
        ]
      }))
    })) : i.jsx(bt.Provider, {
      value: F,
      children: i.jsxs(_, u({}, U, {
        as: be,
        ref: A
      }, !gt(_) && {
        ownerState: u({}, P, U.ownerState)
      }, Q, {
        children: [
          T,
          x && i.jsx(ca, {
            children: x
          })
        ]
      }))
    });
  }), bs = ee("MuiListItemIcon", [
    "root",
    "alignItemsFlexStart"
  ]);
  function Kh(e) {
    return te("MuiListItemText", e);
  }
  const $n = ee("MuiListItemText", [
    "root",
    "multiline",
    "dense",
    "inset",
    "primary",
    "secondary"
  ]), qh = [
    "children",
    "className",
    "disableTypography",
    "inset",
    "primary",
    "primaryTypographyProps",
    "secondary",
    "secondaryTypographyProps"
  ], vs = await I("react"), Yh = (e) => {
    const { classes: t, inset: o, primary: n, secondary: r, dense: a } = e;
    return oe({
      root: [
        "root",
        o && "inset",
        a && "dense",
        n && r && "multiline"
      ],
      primary: [
        "primary"
      ],
      secondary: [
        "secondary"
      ]
    }, Kh, t);
  }, Xh = W("div", {
    name: "MuiListItemText",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        {
          [`& .${$n.primary}`]: t.primary
        },
        {
          [`& .${$n.secondary}`]: t.secondary
        },
        t.root,
        o.inset && t.inset,
        o.primary && o.secondary && t.multiline,
        o.dense && t.dense
      ];
    }
  })(({ ownerState: e }) => u({
    flex: "1 1 auto",
    minWidth: 0,
    marginTop: 4,
    marginBottom: 4
  }, e.primary && e.secondary && {
    marginTop: 6,
    marginBottom: 6
  }, e.inset && {
    paddingLeft: 56
  })), Ki = vs.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiListItemText"
    }), { children: r, className: a, disableTypography: s = false, inset: l = false, primary: c, primaryTypographyProps: d, secondary: p, secondaryTypographyProps: f } = n, h = K(n, qh), { dense: v } = vs.useContext(bt);
    let m = c ?? r, g = p;
    const C = u({}, n, {
      disableTypography: s,
      inset: l,
      primary: !!m,
      secondary: !!g,
      dense: v
    }), y = Yh(C);
    return m != null && m.type !== fe && !s && (m = i.jsx(fe, u({
      variant: v ? "body2" : "body1",
      className: y.primary,
      component: d != null && d.variant ? void 0 : "span",
      display: "block"
    }, d, {
      children: m
    }))), g != null && g.type !== fe && !s && (g = i.jsx(fe, u({
      variant: "body2",
      className: y.secondary,
      color: "text.secondary",
      display: "block"
    }, f, {
      children: g
    }))), i.jsxs(Xh, u({
      className: G(y.root, a),
      ownerState: C,
      ref: o
    }, h, {
      children: [
        m,
        g
      ]
    }));
  }), Zh = [
    "actions",
    "autoFocus",
    "autoFocusItem",
    "children",
    "className",
    "disabledItemsFocusable",
    "disableListWrap",
    "onKeyDown",
    "variant"
  ], Mt = await I("react");
  function Sr(e, t, o) {
    return e === t ? e.firstChild : t && t.nextElementSibling ? t.nextElementSibling : o ? null : e.firstChild;
  }
  function xs(e, t, o) {
    return e === t ? o ? e.firstChild : e.lastChild : t && t.previousElementSibling ? t.previousElementSibling : o ? null : e.lastChild;
  }
  function qi(e, t) {
    if (t === void 0) return true;
    let o = e.innerText;
    return o === void 0 && (o = e.textContent), o = o.trim().toLowerCase(), o.length === 0 ? false : t.repeating ? o[0] === t.keys[0] : o.indexOf(t.keys.join("")) === 0;
  }
  function wo(e, t, o, n, r, a) {
    let s = false, l = r(e, t, t ? o : false);
    for (; l; ) {
      if (l === e.firstChild) {
        if (s) return false;
        s = true;
      }
      const c = n ? false : l.disabled || l.getAttribute("aria-disabled") === "true";
      if (!l.hasAttribute("tabindex") || !qi(l, a) || c) l = r(e, l, o);
      else return l.focus(), true;
    }
    return false;
  }
  const Jh = Mt.forwardRef(function(t, o) {
    const { actions: n, autoFocus: r = false, autoFocusItem: a = false, children: s, className: l, disabledItemsFocusable: c = false, disableListWrap: d = false, onKeyDown: p, variant: f = "selectedMenu" } = t, h = K(t, Zh), v = Mt.useRef(null), m = Mt.useRef({
      keys: [],
      repeating: true,
      previousKeyMatched: true,
      lastTime: null
    });
    pt(() => {
      r && v.current.focus();
    }, [
      r
    ]), Mt.useImperativeHandle(n, () => ({
      adjustStyleForScrollbar: (b, { direction: x }) => {
        const S = !v.current.style.width;
        if (b.clientHeight < v.current.clientHeight && S) {
          const R = `${xi(Be(b))}px`;
          v.current.style[x === "rtl" ? "paddingLeft" : "paddingRight"] = R, v.current.style.width = `calc(100% + ${R})`;
        }
        return v.current;
      }
    }), []);
    const g = (b) => {
      const x = v.current, S = b.key, R = Be(x).activeElement;
      if (S === "ArrowDown") b.preventDefault(), wo(x, R, d, c, Sr);
      else if (S === "ArrowUp") b.preventDefault(), wo(x, R, d, c, xs);
      else if (S === "Home") b.preventDefault(), wo(x, null, d, c, Sr);
      else if (S === "End") b.preventDefault(), wo(x, null, d, c, xs);
      else if (S.length === 1) {
        const k = m.current, z = S.toLowerCase(), j = performance.now();
        k.keys.length > 0 && (j - k.lastTime > 500 ? (k.keys = [], k.repeating = true, k.previousKeyMatched = true) : k.repeating && z !== k.keys[0] && (k.repeating = false)), k.lastTime = j, k.keys.push(z);
        const O = R && !k.repeating && qi(R, k);
        k.previousKeyMatched && (O || wo(x, R, false, c, Sr, k)) ? b.preventDefault() : k.previousKeyMatched = false;
      }
      p && p(b);
    }, C = _e(v, o);
    let y = -1;
    Mt.Children.forEach(s, (b, x) => {
      if (!Mt.isValidElement(b)) {
        y === x && (y += 1, y >= s.length && (y = -1));
        return;
      }
      b.props.disabled || (f === "selectedMenu" && b.props.selected || y === -1) && (y = x), y === x && (b.props.disabled || b.props.muiSkipListHighlight || b.type.muiSkipListHighlight) && (y += 1, y >= s.length && (y = -1));
    });
    const $ = Mt.Children.map(s, (b, x) => {
      if (x === y) {
        const S = {};
        return a && (S.autoFocus = true), b.props.tabIndex === void 0 && f === "selectedMenu" && (S.tabIndex = 0), Mt.cloneElement(b, S);
      }
      return b;
    });
    return i.jsx(la, u({
      role: "menu",
      ref: C,
      className: l,
      onKeyDown: g,
      tabIndex: r ? 0 : -1
    }, h, {
      children: $
    }));
  });
  function Qh(e) {
    return te("MuiPopover", e);
  }
  ee("MuiPopover", [
    "root",
    "paper"
  ]);
  const eg = [
    "onEntering"
  ], tg = [
    "action",
    "anchorEl",
    "anchorOrigin",
    "anchorPosition",
    "anchorReference",
    "children",
    "className",
    "container",
    "elevation",
    "marginThreshold",
    "open",
    "PaperProps",
    "slots",
    "slotProps",
    "transformOrigin",
    "TransitionComponent",
    "transitionDuration",
    "TransitionProps",
    "disableScrollLock"
  ], og = [
    "slotProps"
  ], dt = await I("react");
  function ys(e, t) {
    let o = 0;
    return typeof t == "number" ? o = t : t === "center" ? o = e.height / 2 : t === "bottom" && (o = e.height), o;
  }
  function Cs(e, t) {
    let o = 0;
    return typeof t == "number" ? o = t : t === "center" ? o = e.width / 2 : t === "right" && (o = e.width), o;
  }
  function Ss(e) {
    return [
      e.horizontal,
      e.vertical
    ].map((t) => typeof t == "number" ? `${t}px` : t).join(" ");
  }
  function Rr(e) {
    return typeof e == "function" ? e() : e;
  }
  const ng = (e) => {
    const { classes: t } = e;
    return oe({
      root: [
        "root"
      ],
      paper: [
        "paper"
      ]
    }, Qh, t);
  }, rg = W(Di, {
    name: "MuiPopover",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })({}), Yi = W(Kn, {
    name: "MuiPopover",
    slot: "Paper",
    overridesResolver: (e, t) => t.paper
  })({
    position: "absolute",
    overflowY: "auto",
    overflowX: "hidden",
    minWidth: 16,
    minHeight: 16,
    maxWidth: "calc(100% - 32px)",
    maxHeight: "calc(100% - 32px)",
    outline: 0
  }), ag = dt.forwardRef(function(t, o) {
    var n, r, a;
    const s = ne({
      props: t,
      name: "MuiPopover"
    }), { action: l, anchorEl: c, anchorOrigin: d = {
      vertical: "top",
      horizontal: "left"
    }, anchorPosition: p, anchorReference: f = "anchorEl", children: h, className: v, container: m, elevation: g = 8, marginThreshold: C = 16, open: y, PaperProps: $ = {}, slots: b, slotProps: x, transformOrigin: S = {
      vertical: "top",
      horizontal: "left"
    }, TransitionComponent: R = Hi, transitionDuration: k = "auto", TransitionProps: { onEntering: z } = {}, disableScrollLock: j = false } = s, O = K(s.TransitionProps, eg), F = K(s, tg), N = (n = x == null ? void 0 : x.paper) != null ? n : $, T = dt.useRef(), M = _e(T, N.ref), P = u({}, s, {
      anchorOrigin: d,
      anchorReference: f,
      elevation: g,
      marginThreshold: C,
      externalPaperSlotProps: N,
      transformOrigin: S,
      TransitionComponent: R,
      transitionDuration: k,
      TransitionProps: O
    }), L = ng(P), A = dt.useCallback(() => {
      if (f === "anchorPosition") return p;
      const J = Rr(c), Z = (J && J.nodeType === 1 ? J : Be(T.current).body).getBoundingClientRect();
      return {
        top: Z.top + ys(Z, d.vertical),
        left: Z.left + Cs(Z, d.horizontal)
      };
    }, [
      c,
      d.horizontal,
      d.vertical,
      p,
      f
    ]), _ = dt.useCallback((J) => ({
      vertical: ys(J, S.vertical),
      horizontal: Cs(J, S.horizontal)
    }), [
      S.horizontal,
      S.vertical
    ]), U = dt.useCallback((J) => {
      const X = {
        width: J.offsetWidth,
        height: J.offsetHeight
      }, Z = _(X);
      if (f === "none") return {
        top: null,
        left: null,
        transformOrigin: Ss(Z)
      };
      const Ne = A();
      let je = Ne.top - Z.vertical, Pe = Ne.left - Z.horizontal;
      const We = je + X.height, Ce = Pe + X.width, xe = Ut(Rr(c)), Ye = xe.innerHeight - C, ze = xe.innerWidth - C;
      if (C !== null && je < C) {
        const Re = je - C;
        je -= Re, Z.vertical += Re;
      } else if (C !== null && We > Ye) {
        const Re = We - Ye;
        je -= Re, Z.vertical += Re;
      }
      if (C !== null && Pe < C) {
        const Re = Pe - C;
        Pe -= Re, Z.horizontal += Re;
      } else if (Ce > ze) {
        const Re = Ce - ze;
        Pe -= Re, Z.horizontal += Re;
      }
      return {
        top: `${Math.round(je)}px`,
        left: `${Math.round(Pe)}px`,
        transformOrigin: Ss(Z)
      };
    }, [
      c,
      f,
      A,
      _,
      C
    ]), [Q, be] = dt.useState(y), ve = dt.useCallback(() => {
      const J = T.current;
      if (!J) return;
      const X = U(J);
      X.top !== null && (J.style.top = X.top), X.left !== null && (J.style.left = X.left), J.style.transformOrigin = X.transformOrigin, be(true);
    }, [
      U
    ]);
    dt.useEffect(() => (j && window.addEventListener("scroll", ve), () => window.removeEventListener("scroll", ve)), [
      c,
      j,
      ve
    ]);
    const ce = (J, X) => {
      z && z(J, X), ve();
    }, Y = () => {
      be(false);
    };
    dt.useEffect(() => {
      y && ve();
    }), dt.useImperativeHandle(l, () => y ? {
      updatePosition: () => {
        ve();
      }
    } : null, [
      y,
      ve
    ]), dt.useEffect(() => {
      if (!y) return;
      const J = bi(() => {
        ve();
      }), X = Ut(c);
      return X.addEventListener("resize", J), () => {
        J.clear(), X.removeEventListener("resize", J);
      };
    }, [
      c,
      y,
      ve
    ]);
    let H = k;
    k === "auto" && !R.muiSupportAuto && (H = void 0);
    const V = m || (c ? Be(Rr(c)).body : void 0), de = (r = b == null ? void 0 : b.root) != null ? r : rg, he = (a = b == null ? void 0 : b.paper) != null ? a : Yi, me = Ke({
      elementType: he,
      externalSlotProps: u({}, N, {
        style: Q ? N.style : u({}, N.style, {
          opacity: 0
        })
      }),
      additionalProps: {
        elevation: g,
        ref: M
      },
      ownerState: P,
      className: G(L.paper, N == null ? void 0 : N.className)
    }), Ie = Ke({
      elementType: de,
      externalSlotProps: (x == null ? void 0 : x.root) || {},
      externalForwardedProps: F,
      additionalProps: {
        ref: o,
        slotProps: {
          backdrop: {
            invisible: true
          }
        },
        container: V,
        open: y
      },
      ownerState: P,
      className: G(L.root, v)
    }), { slotProps: ae } = Ie, Se = K(Ie, og);
    return i.jsx(de, u({}, Se, !gt(de) && {
      slotProps: ae,
      disableScrollLock: j
    }, {
      children: i.jsx(R, u({
        appear: true,
        in: y,
        onEntering: ce,
        onExited: Y,
        timeout: H
      }, O, {
        children: i.jsx(he, u({}, me, {
          children: h
        }))
      }))
    }));
  });
  function sg(e) {
    return te("MuiMenu", e);
  }
  ee("MuiMenu", [
    "root",
    "paper",
    "list"
  ]);
  const ig = [
    "onEntering"
  ], lg = [
    "autoFocus",
    "children",
    "className",
    "disableAutoFocusItem",
    "MenuListProps",
    "onClose",
    "open",
    "PaperProps",
    "PopoverClasses",
    "transitionDuration",
    "TransitionProps",
    "variant",
    "slots",
    "slotProps"
  ], tn = await I("react"), cg = {
    vertical: "top",
    horizontal: "right"
  }, dg = {
    vertical: "top",
    horizontal: "left"
  }, ug = (e) => {
    const { classes: t } = e;
    return oe({
      root: [
        "root"
      ],
      paper: [
        "paper"
      ],
      list: [
        "list"
      ]
    }, sg, t);
  }, pg = W(ag, {
    shouldForwardProp: (e) => qe(e) || e === "classes",
    name: "MuiMenu",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })({}), fg = W(Yi, {
    name: "MuiMenu",
    slot: "Paper",
    overridesResolver: (e, t) => t.paper
  })({
    maxHeight: "calc(100% - 96px)",
    WebkitOverflowScrolling: "touch"
  }), mg = W(Jh, {
    name: "MuiMenu",
    slot: "List",
    overridesResolver: (e, t) => t.list
  })({
    outline: 0
  }), hg = tn.forwardRef(function(t, o) {
    var n, r;
    const a = ne({
      props: t,
      name: "MuiMenu"
    }), { autoFocus: s = true, children: l, className: c, disableAutoFocusItem: d = false, MenuListProps: p = {}, onClose: f, open: h, PaperProps: v = {}, PopoverClasses: m, transitionDuration: g = "auto", TransitionProps: { onEntering: C } = {}, variant: y = "selectedMenu", slots: $ = {}, slotProps: b = {} } = a, x = K(a.TransitionProps, ig), S = K(a, lg), R = $i(), k = u({}, a, {
      autoFocus: s,
      disableAutoFocusItem: d,
      MenuListProps: p,
      onEntering: C,
      PaperProps: v,
      transitionDuration: g,
      TransitionProps: x,
      variant: y
    }), z = ug(k), j = s && !d && h, O = tn.useRef(null), F = (_, U) => {
      O.current && O.current.adjustStyleForScrollbar(_, {
        direction: R ? "rtl" : "ltr"
      }), C && C(_, U);
    }, N = (_) => {
      _.key === "Tab" && (_.preventDefault(), f && f(_, "tabKeyDown"));
    };
    let T = -1;
    tn.Children.map(l, (_, U) => {
      tn.isValidElement(_) && (_.props.disabled || (y === "selectedMenu" && _.props.selected || T === -1) && (T = U));
    });
    const M = (n = $.paper) != null ? n : fg, P = (r = b.paper) != null ? r : v, L = Ke({
      elementType: $.root,
      externalSlotProps: b.root,
      ownerState: k,
      className: [
        z.root,
        c
      ]
    }), A = Ke({
      elementType: M,
      externalSlotProps: P,
      ownerState: k,
      className: z.paper
    });
    return i.jsx(pg, u({
      onClose: f,
      anchorOrigin: {
        vertical: "bottom",
        horizontal: R ? "right" : "left"
      },
      transformOrigin: R ? cg : dg,
      slots: {
        paper: M,
        root: $.root
      },
      slotProps: {
        root: L,
        paper: A
      },
      open: h,
      ref: o,
      transitionDuration: g,
      TransitionProps: u({
        onEntering: F
      }, x),
      ownerState: k
    }, S, {
      classes: m,
      children: i.jsx(mg, u({
        onKeyDown: N,
        actions: O,
        autoFocus: s && (T === -1 || d),
        autoFocusItem: j,
        variant: y
      }, p, {
        className: G(z.list, p.className),
        children: l
      }))
    }));
  });
  function gg(e) {
    return te("MuiMenuItem", e);
  }
  const Po = ee("MuiMenuItem", [
    "root",
    "focusVisible",
    "dense",
    "disabled",
    "divider",
    "gutters",
    "selected"
  ]), bg = [
    "autoFocus",
    "component",
    "dense",
    "divider",
    "disableGutters",
    "focusVisibleClassName",
    "role",
    "tabIndex",
    "className"
  ], on = await I("react"), vg = (e, t) => {
    const { ownerState: o } = e;
    return [
      t.root,
      o.dense && t.dense,
      o.divider && t.divider,
      !o.disableGutters && t.gutters
    ];
  }, xg = (e) => {
    const { disabled: t, dense: o, divider: n, disableGutters: r, selected: a, classes: s } = e, c = oe({
      root: [
        "root",
        o && "dense",
        t && "disabled",
        !r && "gutters",
        n && "divider",
        a && "selected"
      ]
    }, gg, s);
    return u({}, s, c);
  }, yg = W(kt, {
    shouldForwardProp: (e) => qe(e) || e === "classes",
    name: "MuiMenuItem",
    slot: "Root",
    overridesResolver: vg
  })(({ theme: e, ownerState: t }) => u({}, e.typography.body1, {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    position: "relative",
    textDecoration: "none",
    minHeight: 48,
    paddingTop: 6,
    paddingBottom: 6,
    boxSizing: "border-box",
    whiteSpace: "nowrap"
  }, !t.disableGutters && {
    paddingLeft: 16,
    paddingRight: 16
  }, t.divider && {
    borderBottom: `1px solid ${(e.vars || e).palette.divider}`,
    backgroundClip: "padding-box"
  }, {
    "&:hover": {
      textDecoration: "none",
      backgroundColor: (e.vars || e).palette.action.hover,
      "@media (hover: none)": {
        backgroundColor: "transparent"
      }
    },
    [`&.${Po.selected}`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / ${e.vars.palette.action.selectedOpacity})` : pe(e.palette.primary.main, e.palette.action.selectedOpacity),
      [`&.${Po.focusVisible}`]: {
        backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.focusOpacity}))` : pe(e.palette.primary.main, e.palette.action.selectedOpacity + e.palette.action.focusOpacity)
      }
    },
    [`&.${Po.selected}:hover`]: {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / calc(${e.vars.palette.action.selectedOpacity} + ${e.vars.palette.action.hoverOpacity}))` : pe(e.palette.primary.main, e.palette.action.selectedOpacity + e.palette.action.hoverOpacity),
      "@media (hover: none)": {
        backgroundColor: e.vars ? `rgba(${e.vars.palette.primary.mainChannel} / ${e.vars.palette.action.selectedOpacity})` : pe(e.palette.primary.main, e.palette.action.selectedOpacity)
      }
    },
    [`&.${Po.focusVisible}`]: {
      backgroundColor: (e.vars || e).palette.action.focus
    },
    [`&.${Po.disabled}`]: {
      opacity: (e.vars || e).palette.action.disabledOpacity
    },
    [`& + .${ps.root}`]: {
      marginTop: e.spacing(1),
      marginBottom: e.spacing(1)
    },
    [`& + .${ps.inset}`]: {
      marginLeft: 52
    },
    [`& .${$n.root}`]: {
      marginTop: 0,
      marginBottom: 0
    },
    [`& .${$n.inset}`]: {
      paddingLeft: 36
    },
    [`& .${bs.root}`]: {
      minWidth: 36
    }
  }, !t.dense && {
    [e.breakpoints.up("sm")]: {
      minHeight: "auto"
    }
  }, t.dense && u({
    minHeight: 32,
    paddingTop: 4,
    paddingBottom: 4
  }, e.typography.body2, {
    [`& .${bs.root} svg`]: {
      fontSize: "1.25rem"
    }
  }))), Cg = on.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiMenuItem"
    }), { autoFocus: r = false, component: a = "li", dense: s = false, divider: l = false, disableGutters: c = false, focusVisibleClassName: d, role: p = "menuitem", tabIndex: f, className: h } = n, v = K(n, bg), m = on.useContext(bt), g = on.useMemo(() => ({
      dense: s || m.dense || false,
      disableGutters: c
    }), [
      m.dense,
      s,
      c
    ]), C = on.useRef(null);
    pt(() => {
      r && C.current && C.current.focus();
    }, [
      r
    ]);
    const y = u({}, n, {
      dense: g.dense,
      divider: l,
      disableGutters: c
    }), $ = xg(n), b = _e(C, o);
    let x;
    return n.disabled || (x = f !== void 0 ? f : -1), i.jsx(bt.Provider, {
      value: g,
      children: i.jsx(yg, u({
        ref: b,
        role: p,
        tabIndex: x,
        component: a,
        focusVisibleClassName: G($.focusVisible, d),
        className: G($.root, h)
      }, v, {
        ownerState: y,
        classes: $
      }))
    });
  });
  function Sg(e) {
    return te("MuiNativeSelect", e);
  }
  const da = ee("MuiNativeSelect", [
    "root",
    "select",
    "multiple",
    "filled",
    "outlined",
    "standard",
    "disabled",
    "icon",
    "iconOpen",
    "iconFilled",
    "iconOutlined",
    "iconStandard",
    "nativeInput",
    "error"
  ]), Rg = [
    "className",
    "disabled",
    "error",
    "IconComponent",
    "inputRef",
    "variant"
  ], Rs = await I("react"), $g = (e) => {
    const { classes: t, variant: o, disabled: n, multiple: r, open: a, error: s } = e, l = {
      select: [
        "select",
        o,
        n && "disabled",
        r && "multiple",
        s && "error"
      ],
      icon: [
        "icon",
        `icon${B(o)}`,
        a && "iconOpen",
        n && "disabled"
      ]
    };
    return oe(l, Sg, t);
  }, Xi = ({ ownerState: e, theme: t }) => u({
    MozAppearance: "none",
    WebkitAppearance: "none",
    userSelect: "none",
    borderRadius: 0,
    cursor: "pointer",
    "&:focus": u({}, t.vars ? {
      backgroundColor: `rgba(${t.vars.palette.common.onBackgroundChannel} / 0.05)`
    } : {
      backgroundColor: t.palette.mode === "light" ? "rgba(0, 0, 0, 0.05)" : "rgba(255, 255, 255, 0.05)"
    }, {
      borderRadius: 0
    }),
    "&::-ms-expand": {
      display: "none"
    },
    [`&.${da.disabled}`]: {
      cursor: "default"
    },
    "&[multiple]": {
      height: "auto"
    },
    "&:not([multiple]) option, &:not([multiple]) optgroup": {
      backgroundColor: (t.vars || t).palette.background.paper
    },
    "&&&": {
      paddingRight: 24,
      minWidth: 16
    }
  }, e.variant === "filled" && {
    "&&&": {
      paddingRight: 32
    }
  }, e.variant === "outlined" && {
    borderRadius: (t.vars || t).shape.borderRadius,
    "&:focus": {
      borderRadius: (t.vars || t).shape.borderRadius
    },
    "&&&": {
      paddingRight: 32
    }
  }), kg = W("select", {
    name: "MuiNativeSelect",
    slot: "Select",
    shouldForwardProp: qe,
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.select,
        t[o.variant],
        o.error && t.error,
        {
          [`&.${da.multiple}`]: t.multiple
        }
      ];
    }
  })(Xi), Zi = ({ ownerState: e, theme: t }) => u({
    position: "absolute",
    right: 0,
    top: "calc(50% - .5em)",
    pointerEvents: "none",
    color: (t.vars || t).palette.action.active,
    [`&.${da.disabled}`]: {
      color: (t.vars || t).palette.action.disabled
    }
  }, e.open && {
    transform: "rotate(180deg)"
  }, e.variant === "filled" && {
    right: 7
  }, e.variant === "outlined" && {
    right: 7
  }), wg = W("svg", {
    name: "MuiNativeSelect",
    slot: "Icon",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.icon,
        o.variant && t[`icon${B(o.variant)}`],
        o.open && t.iconOpen
      ];
    }
  })(Zi), Pg = Rs.forwardRef(function(t, o) {
    const { className: n, disabled: r, error: a, IconComponent: s, inputRef: l, variant: c = "standard" } = t, d = K(t, Rg), p = u({}, t, {
      disabled: r,
      variant: c,
      error: a
    }), f = $g(p);
    return i.jsxs(Rs.Fragment, {
      children: [
        i.jsx(kg, u({
          ownerState: p,
          className: G(f.select, n),
          disabled: r,
          ref: l || o
        }, d)),
        t.multiple ? null : i.jsx(wg, {
          as: s,
          ownerState: p,
          className: f.icon
        })
      ]
    });
  });
  var $s;
  const Eg = [
    "children",
    "classes",
    "className",
    "label",
    "notched"
  ];
  await I("react");
  const Ig = W("fieldset", {
    name: "MuiNotchedOutlined",
    shouldForwardProp: qe
  })({
    textAlign: "left",
    position: "absolute",
    bottom: 0,
    right: 0,
    top: -5,
    left: 0,
    margin: 0,
    padding: "0 8px",
    pointerEvents: "none",
    borderRadius: "inherit",
    borderStyle: "solid",
    borderWidth: 1,
    overflow: "hidden",
    minWidth: "0%"
  }), Tg = W("legend", {
    name: "MuiNotchedOutlined",
    shouldForwardProp: qe
  })(({ ownerState: e, theme: t }) => u({
    float: "unset",
    width: "auto",
    overflow: "hidden"
  }, !e.withLabel && {
    padding: 0,
    lineHeight: "11px",
    transition: t.transitions.create("width", {
      duration: 150,
      easing: t.transitions.easing.easeOut
    })
  }, e.withLabel && u({
    display: "block",
    padding: 0,
    height: 11,
    fontSize: "0.75em",
    visibility: "hidden",
    maxWidth: 0.01,
    transition: t.transitions.create("max-width", {
      duration: 50,
      easing: t.transitions.easing.easeOut
    }),
    whiteSpace: "nowrap",
    "& > span": {
      paddingLeft: 5,
      paddingRight: 5,
      display: "inline-block",
      opacity: 0,
      visibility: "visible"
    }
  }, e.notched && {
    maxWidth: "100%",
    transition: t.transitions.create("max-width", {
      duration: 100,
      easing: t.transitions.easing.easeOut,
      delay: 50
    })
  })));
  function Mg(e) {
    const { className: t, label: o, notched: n } = e, r = K(e, Eg), a = o != null && o !== "", s = u({}, e, {
      notched: n,
      withLabel: a
    });
    return i.jsx(Ig, u({
      "aria-hidden": true,
      className: t,
      ownerState: s
    }, r, {
      children: i.jsx(Tg, {
        ownerState: s,
        children: a ? i.jsx("span", {
          children: o
        }) : $s || ($s = i.jsx("span", {
          className: "notranslate",
          children: "\u200B"
        }))
      })
    }));
  }
  const _g = [
    "components",
    "fullWidth",
    "inputComponent",
    "label",
    "multiline",
    "notched",
    "slots",
    "type"
  ], ks = await I("react"), jg = (e) => {
    const { classes: t } = e, n = oe({
      root: [
        "root"
      ],
      notchedOutline: [
        "notchedOutline"
      ],
      input: [
        "input"
      ]
    }, uf, t);
    return u({}, t, n);
  }, Og = W(Zn, {
    shouldForwardProp: (e) => qe(e) || e === "classes",
    name: "MuiOutlinedInput",
    slot: "Root",
    overridesResolver: Yn
  })(({ theme: e, ownerState: t }) => {
    const o = e.palette.mode === "light" ? "rgba(0, 0, 0, 0.23)" : "rgba(255, 255, 255, 0.23)";
    return u({
      position: "relative",
      borderRadius: (e.vars || e).shape.borderRadius,
      [`&:hover .${Et.notchedOutline}`]: {
        borderColor: (e.vars || e).palette.text.primary
      },
      "@media (hover: none)": {
        [`&:hover .${Et.notchedOutline}`]: {
          borderColor: e.vars ? `rgba(${e.vars.palette.common.onBackgroundChannel} / 0.23)` : o
        }
      },
      [`&.${Et.focused} .${Et.notchedOutline}`]: {
        borderColor: (e.vars || e).palette[t.color].main,
        borderWidth: 2
      },
      [`&.${Et.error} .${Et.notchedOutline}`]: {
        borderColor: (e.vars || e).palette.error.main
      },
      [`&.${Et.disabled} .${Et.notchedOutline}`]: {
        borderColor: (e.vars || e).palette.action.disabled
      }
    }, t.startAdornment && {
      paddingLeft: 14
    }, t.endAdornment && {
      paddingRight: 14
    }, t.multiline && u({
      padding: "16.5px 14px"
    }, t.size === "small" && {
      padding: "8.5px 14px"
    }));
  }), Ag = W(Mg, {
    name: "MuiOutlinedInput",
    slot: "NotchedOutline",
    overridesResolver: (e, t) => t.notchedOutline
  })(({ theme: e }) => {
    const t = e.palette.mode === "light" ? "rgba(0, 0, 0, 0.23)" : "rgba(255, 255, 255, 0.23)";
    return {
      borderColor: e.vars ? `rgba(${e.vars.palette.common.onBackgroundChannel} / 0.23)` : t
    };
  }), Ng = W(Jn, {
    name: "MuiOutlinedInput",
    slot: "Input",
    overridesResolver: Xn
  })(({ theme: e, ownerState: t }) => u({
    padding: "16.5px 14px"
  }, !e.vars && {
    "&:-webkit-autofill": {
      WebkitBoxShadow: e.palette.mode === "light" ? null : "0 0 0 100px #266798 inset",
      WebkitTextFillColor: e.palette.mode === "light" ? null : "#fff",
      caretColor: e.palette.mode === "light" ? null : "#fff",
      borderRadius: "inherit"
    }
  }, e.vars && {
    "&:-webkit-autofill": {
      borderRadius: "inherit"
    },
    [e.getColorSchemeSelector("dark")]: {
      "&:-webkit-autofill": {
        WebkitBoxShadow: "0 0 0 100px #266798 inset",
        WebkitTextFillColor: "#fff",
        caretColor: "#fff"
      }
    }
  }, t.size === "small" && {
    padding: "8.5px 14px"
  }, t.multiline && {
    padding: 0
  }, t.startAdornment && {
    paddingLeft: 0
  }, t.endAdornment && {
    paddingRight: 0
  })), ua = ks.forwardRef(function(t, o) {
    var n, r, a, s, l;
    const c = ne({
      props: t,
      name: "MuiOutlinedInput"
    }), { components: d = {}, fullWidth: p = false, inputComponent: f = "input", label: h, multiline: v = false, notched: m, slots: g = {}, type: C = "text" } = c, y = K(c, _g), $ = jg(c), b = Ht(), x = Co({
      props: c,
      muiFormControl: b,
      states: [
        "color",
        "disabled",
        "error",
        "focused",
        "hiddenLabel",
        "size",
        "required"
      ]
    }), S = u({}, c, {
      color: x.color || "primary",
      disabled: x.disabled,
      error: x.error,
      focused: x.focused,
      formControl: b,
      fullWidth: p,
      hiddenLabel: x.hiddenLabel,
      multiline: v,
      size: x.size,
      type: C
    }), R = (n = (r = g.root) != null ? r : d.Root) != null ? n : Og, k = (a = (s = g.input) != null ? s : d.Input) != null ? a : Ng;
    return i.jsx(aa, u({
      slots: {
        root: R,
        input: k
      },
      renderSuffix: (z) => i.jsx(Ag, {
        ownerState: S,
        className: $.notchedOutline,
        label: h != null && h !== "" && x.required ? l || (l = i.jsxs(ks.Fragment, {
          children: [
            h,
            "\u2009",
            "*"
          ]
        })) : h,
        notched: typeof m < "u" ? m : !!(z.startAdornment || z.filled || z.focused)
      }),
      fullWidth: p,
      inputComponent: f,
      multiline: v,
      ref: o,
      type: C
    }, y, {
      classes: u({}, $, {
        notchedOutline: null
      })
    }));
  });
  ua.muiName = "Input";
  function Lg(e) {
    return te("MuiSelect", e);
  }
  const Eo = ee("MuiSelect", [
    "root",
    "select",
    "multiple",
    "filled",
    "outlined",
    "standard",
    "disabled",
    "focused",
    "icon",
    "iconOpen",
    "iconFilled",
    "iconOutlined",
    "iconStandard",
    "nativeInput",
    "error"
  ]);
  var ws;
  const zg = [
    "aria-describedby",
    "aria-label",
    "autoFocus",
    "autoWidth",
    "children",
    "className",
    "defaultOpen",
    "defaultValue",
    "disabled",
    "displayEmpty",
    "error",
    "IconComponent",
    "inputRef",
    "labelId",
    "MenuProps",
    "multiple",
    "name",
    "onBlur",
    "onChange",
    "onClose",
    "onFocus",
    "onOpen",
    "open",
    "readOnly",
    "renderValue",
    "SelectDisplayProps",
    "tabIndex",
    "type",
    "value",
    "variant"
  ], Ue = await I("react"), Fg = W("div", {
    name: "MuiSelect",
    slot: "Select",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        {
          [`&.${Eo.select}`]: t.select
        },
        {
          [`&.${Eo.select}`]: t[o.variant]
        },
        {
          [`&.${Eo.error}`]: t.error
        },
        {
          [`&.${Eo.multiple}`]: t.multiple
        }
      ];
    }
  })(Xi, {
    [`&.${Eo.select}`]: {
      height: "auto",
      minHeight: "1.4375em",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
      overflow: "hidden"
    }
  }), Bg = W("svg", {
    name: "MuiSelect",
    slot: "Icon",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.icon,
        o.variant && t[`icon${B(o.variant)}`],
        o.open && t.iconOpen
      ];
    }
  })(Zi), Wg = W("input", {
    shouldForwardProp: (e) => Gn(e) && e !== "classes",
    name: "MuiSelect",
    slot: "NativeInput",
    overridesResolver: (e, t) => t.nativeInput
  })({
    bottom: 0,
    left: 0,
    position: "absolute",
    opacity: 0,
    pointerEvents: "none",
    width: "100%",
    boxSizing: "border-box"
  });
  function Ps(e, t) {
    return typeof t == "object" && t !== null ? e === t : String(e) === String(t);
  }
  function Dg(e) {
    return e == null || typeof e == "string" && !e.trim();
  }
  const Vg = (e) => {
    const { classes: t, variant: o, disabled: n, multiple: r, open: a, error: s } = e, l = {
      select: [
        "select",
        o,
        n && "disabled",
        r && "multiple",
        s && "error"
      ],
      icon: [
        "icon",
        `icon${B(o)}`,
        a && "iconOpen",
        n && "disabled"
      ],
      nativeInput: [
        "nativeInput"
      ]
    };
    return oe(l, Lg, t);
  }, Ug = Ue.forwardRef(function(t, o) {
    var n;
    const { "aria-describedby": r, "aria-label": a, autoFocus: s, autoWidth: l, children: c, className: d, defaultOpen: p, defaultValue: f, disabled: h, displayEmpty: v, error: m = false, IconComponent: g, inputRef: C, labelId: y, MenuProps: $ = {}, multiple: b, name: x, onBlur: S, onChange: R, onClose: k, onFocus: z, onOpen: j, open: O, readOnly: F, renderValue: N, SelectDisplayProps: T = {}, tabIndex: M, value: P, variant: L = "standard" } = t, A = K(t, zg), [_, U] = No({
      controlled: P,
      default: f,
      name: "Select"
    }), [Q, be] = No({
      controlled: O,
      default: p,
      name: "Select"
    }), ve = Ue.useRef(null), ce = Ue.useRef(null), [Y, H] = Ue.useState(null), { current: V } = Ue.useRef(O != null), [de, he] = Ue.useState(), me = _e(o, C), Ie = Ue.useCallback((D) => {
      ce.current = D, D && H(D);
    }, []), ae = Y == null ? void 0 : Y.parentNode;
    Ue.useImperativeHandle(me, () => ({
      focus: () => {
        ce.current.focus();
      },
      node: ve.current,
      value: _
    }), [
      _
    ]), Ue.useEffect(() => {
      p && Q && Y && !V && (he(l ? null : ae.clientWidth), ce.current.focus());
    }, [
      Y,
      l
    ]), Ue.useEffect(() => {
      s && ce.current.focus();
    }, [
      s
    ]), Ue.useEffect(() => {
      if (!y) return;
      const D = Be(ce.current).getElementById(y);
      if (D) {
        const ie = () => {
          getSelection().isCollapsed && ce.current.focus();
        };
        return D.addEventListener("click", ie), () => {
          D.removeEventListener("click", ie);
        };
      }
    }, [
      y
    ]);
    const Se = (D, ie) => {
      D ? j && j(ie) : k && k(ie), V || (he(l ? null : ae.clientWidth), be(D));
    }, J = (D) => {
      D.button === 0 && (D.preventDefault(), ce.current.focus(), Se(true, D));
    }, X = (D) => {
      Se(false, D);
    }, Z = Ue.Children.toArray(c), Ne = (D) => {
      const ie = Z.find(($e) => $e.props.value === D.target.value);
      ie !== void 0 && (U(ie.props.value), R && R(D, ie));
    }, je = (D) => (ie) => {
      let $e;
      if (ie.currentTarget.hasAttribute("tabindex")) {
        if (b) {
          $e = Array.isArray(_) ? _.slice() : [];
          const ue = _.indexOf(D.props.value);
          ue === -1 ? $e.push(D.props.value) : $e.splice(ue, 1);
        } else $e = D.props.value;
        if (D.props.onClick && D.props.onClick(ie), _ !== $e && (U($e), R)) {
          const ue = ie.nativeEvent || ie, Ve = new ue.constructor(ue.type, ue);
          Object.defineProperty(Ve, "target", {
            writable: true,
            value: {
              value: $e,
              name: x
            }
          }), R(Ve, D);
        }
        b || Se(false, ie);
      }
    }, Pe = (D) => {
      F || [
        " ",
        "ArrowUp",
        "ArrowDown",
        "Enter"
      ].indexOf(D.key) !== -1 && (D.preventDefault(), Se(true, D));
    }, We = Y !== null && Q, Ce = (D) => {
      !We && S && (Object.defineProperty(D, "target", {
        writable: true,
        value: {
          value: _,
          name: x
        }
      }), S(D));
    };
    delete A["aria-invalid"];
    let xe, Ye;
    const ze = [];
    let Re = false;
    (Rn({
      value: _
    }) || v) && (N ? xe = N(_) : Re = true);
    const Xe = Z.map((D) => {
      if (!Ue.isValidElement(D)) return null;
      let ie;
      if (b) {
        if (!Array.isArray(_)) throw new Error(Vt(2));
        ie = _.some(($e) => Ps($e, D.props.value)), ie && Re && ze.push(D.props.children);
      } else ie = Ps(_, D.props.value), ie && Re && (Ye = D.props.children);
      return Ue.cloneElement(D, {
        "aria-selected": ie ? "true" : "false",
        onClick: je(D),
        onKeyUp: ($e) => {
          $e.key === " " && $e.preventDefault(), D.props.onKeyUp && D.props.onKeyUp($e);
        },
        role: "option",
        selected: ie,
        value: void 0,
        "data-value": D.props.value
      });
    });
    Re && (b ? ze.length === 0 ? xe = null : xe = ze.reduce((D, ie, $e) => (D.push(ie), $e < ze.length - 1 && D.push(", "), D), []) : xe = Ye);
    let tt = de;
    !l && V && Y && (tt = ae.clientWidth);
    let De;
    typeof M < "u" ? De = M : De = h ? null : 0;
    const E = T.id || (x ? `mui-component-select-${x}` : void 0), w = u({}, t, {
      variant: L,
      value: _,
      open: We,
      error: m
    }), q = Vg(w), re = u({}, $.PaperProps, (n = $.slotProps) == null ? void 0 : n.paper), se = Yr();
    return i.jsxs(Ue.Fragment, {
      children: [
        i.jsx(Fg, u({
          ref: Ie,
          tabIndex: De,
          role: "combobox",
          "aria-controls": se,
          "aria-disabled": h ? "true" : void 0,
          "aria-expanded": We ? "true" : "false",
          "aria-haspopup": "listbox",
          "aria-label": a,
          "aria-labelledby": [
            y,
            E
          ].filter(Boolean).join(" ") || void 0,
          "aria-describedby": r,
          onKeyDown: Pe,
          onMouseDown: h || F ? null : J,
          onBlur: Ce,
          onFocus: z
        }, T, {
          ownerState: w,
          className: G(T.className, q.select, d),
          id: E,
          children: Dg(xe) ? ws || (ws = i.jsx("span", {
            className: "notranslate",
            children: "\u200B"
          })) : xe
        })),
        i.jsx(Wg, u({
          "aria-invalid": m,
          value: Array.isArray(_) ? _.join(",") : _,
          name: x,
          ref: ve,
          "aria-hidden": true,
          onChange: Ne,
          tabIndex: -1,
          disabled: h,
          className: q.nativeInput,
          autoFocus: s,
          ownerState: w
        }, A)),
        i.jsx(Bg, {
          as: g,
          className: q.icon,
          ownerState: w
        }),
        i.jsx(hg, u({
          id: `menu-${x || ""}`,
          anchorEl: ae,
          open: We,
          onClose: X,
          anchorOrigin: {
            vertical: "bottom",
            horizontal: "center"
          },
          transformOrigin: {
            vertical: "top",
            horizontal: "center"
          }
        }, $, {
          MenuListProps: u({
            "aria-labelledby": y,
            role: "listbox",
            "aria-multiselectable": b ? "true" : void 0,
            disableListWrap: true,
            id: se
          }, $.MenuListProps),
          slotProps: u({}, $.slotProps, {
            paper: u({}, re, {
              style: u({
                minWidth: tt
              }, re != null ? re.style : null)
            })
          }),
          children: Xe
        }))
      ]
    });
  }), Hg = [
    "autoWidth",
    "children",
    "classes",
    "className",
    "defaultOpen",
    "displayEmpty",
    "IconComponent",
    "id",
    "input",
    "inputProps",
    "label",
    "labelId",
    "MenuProps",
    "multiple",
    "native",
    "onClose",
    "onOpen",
    "open",
    "renderValue",
    "SelectDisplayProps",
    "variant"
  ], Gg = [
    "root"
  ], $r = await I("react"), Kg = (e) => {
    const { classes: t } = e;
    return t;
  }, pa = {
    name: "MuiSelect",
    overridesResolver: (e, t) => t.root,
    shouldForwardProp: (e) => qe(e) && e !== "variant",
    slot: "Root"
  }, qg = W(ia, pa)(""), Yg = W(ua, pa)(""), Xg = W(sa, pa)(""), fa = $r.forwardRef(function(t, o) {
    const n = ne({
      name: "MuiSelect",
      props: t
    }), { autoWidth: r = false, children: a, classes: s = {}, className: l, defaultOpen: c = false, displayEmpty: d = false, IconComponent: p = ff, id: f, input: h, inputProps: v, label: m, labelId: g, MenuProps: C, multiple: y = false, native: $ = false, onClose: b, onOpen: x, open: S, renderValue: R, SelectDisplayProps: k, variant: z = "outlined" } = n, j = K(n, Hg), O = $ ? Pg : Ug, F = Ht(), N = Co({
      props: n,
      muiFormControl: F,
      states: [
        "variant",
        "error"
      ]
    }), T = N.variant || z, M = u({}, n, {
      variant: T,
      classes: s
    }), P = Kg(M), L = K(P, Gg), A = h || {
      standard: i.jsx(qg, {
        ownerState: M
      }),
      outlined: i.jsx(Yg, {
        label: m,
        ownerState: M
      }),
      filled: i.jsx(Xg, {
        ownerState: M
      })
    }[T], _ = _e(o, Wo(A));
    return i.jsx($r.Fragment, {
      children: $r.cloneElement(A, u({
        inputComponent: O,
        inputProps: u({
          children: a,
          error: N.error,
          IconComponent: p,
          variant: T,
          type: void 0,
          multiple: y
        }, $ ? {
          id: f
        } : {
          autoWidth: r,
          defaultOpen: c,
          displayEmpty: d,
          labelId: g,
          MenuProps: C,
          onClose: b,
          onOpen: x,
          open: S,
          renderValue: R,
          SelectDisplayProps: u({
            id: f
          }, k)
        }, v, {
          classes: v ? et(L, v.classes) : L
        }, h ? h.props.inputProps : {})
      }, (y && $ || d) && T === "outlined" ? {
        notched: true
      } : {}, {
        ref: _,
        className: G(A.props.className, l, P.root)
      }, !h && {
        variant: T
      }, j))
    });
  });
  fa.muiName = "Select";
  function Zg(e, t, o = (n, r) => n === r) {
    return e.length === t.length && e.every((n, r) => o(n, t[r]));
  }
  const ut = await I("react"), Jg = 2;
  function Ji(e, t) {
    return e - t;
  }
  function Es(e, t) {
    var o;
    const { index: n } = (o = e.reduce((r, a, s) => {
      const l = Math.abs(t - a);
      return r === null || l < r.distance || l === r.distance ? {
        distance: l,
        index: s
      } : r;
    }, null)) != null ? o : {};
    return n;
  }
  function nn(e, t) {
    if (t.current !== void 0 && e.changedTouches) {
      const o = e;
      for (let n = 0; n < o.changedTouches.length; n += 1) {
        const r = o.changedTouches[n];
        if (r.identifier === t.current) return {
          x: r.clientX,
          y: r.clientY
        };
      }
      return false;
    }
    return {
      x: e.clientX,
      y: e.clientY
    };
  }
  function kn(e, t, o) {
    return (e - t) * 100 / (o - t);
  }
  function Qg(e, t, o) {
    return (o - t) * e + t;
  }
  function eb(e) {
    if (Math.abs(e) < 1) {
      const o = e.toExponential().split("e-"), n = o[0].split(".")[1];
      return (n ? n.length : 0) + parseInt(o[1], 10);
    }
    const t = e.toString().split(".")[1];
    return t ? t.length : 0;
  }
  function tb(e, t, o) {
    const n = Math.round((e - o) / t) * t + o;
    return Number(n.toFixed(eb(t)));
  }
  function Is({ values: e, newValue: t, index: o }) {
    const n = e.slice();
    return n[o] = t, n.sort(Ji);
  }
  function rn({ sliderRef: e, activeIndex: t, setActive: o }) {
    var n, r;
    const a = Be(e.current);
    if (!((n = e.current) != null && n.contains(a.activeElement)) || Number(a == null || (r = a.activeElement) == null ? void 0 : r.getAttribute("data-index")) !== t) {
      var s;
      (s = e.current) == null || s.querySelector(`[type="range"][data-index="${t}"]`).focus();
    }
    o && o(t);
  }
  function an(e, t) {
    return typeof e == "number" && typeof t == "number" ? e === t : typeof e == "object" && typeof t == "object" ? Zg(e, t) : false;
  }
  const ob = {
    horizontal: {
      offset: (e) => ({
        left: `${e}%`
      }),
      leap: (e) => ({
        width: `${e}%`
      })
    },
    "horizontal-reverse": {
      offset: (e) => ({
        right: `${e}%`
      }),
      leap: (e) => ({
        width: `${e}%`
      })
    },
    vertical: {
      offset: (e) => ({
        bottom: `${e}%`
      }),
      leap: (e) => ({
        height: `${e}%`
      })
    }
  }, nb = (e) => e;
  let sn;
  function Ts() {
    return sn === void 0 && (typeof CSS < "u" && typeof CSS.supports == "function" ? sn = CSS.supports("touch-action", "none") : sn = true), sn;
  }
  function rb(e) {
    const { "aria-labelledby": t, defaultValue: o, disabled: n = false, disableSwap: r = false, isRtl: a = false, marks: s = false, max: l = 100, min: c = 0, name: d, onChange: p, onChangeCommitted: f, orientation: h = "horizontal", rootRef: v, scale: m = nb, step: g = 1, shiftStep: C = 10, tabIndex: y, value: $ } = e, b = ut.useRef(void 0), [x, S] = ut.useState(-1), [R, k] = ut.useState(-1), [z, j] = ut.useState(false), O = ut.useRef(0), [F, N] = No({
      controlled: $,
      default: o ?? c,
      name: "Slider"
    }), T = p && ((E, w, q) => {
      const re = E.nativeEvent || E, se = new re.constructor(re.type, re);
      Object.defineProperty(se, "target", {
        writable: true,
        value: {
          value: w,
          name: d
        }
      }), p(se, w, q);
    }), M = Array.isArray(F);
    let P = M ? F.slice().sort(Ji) : [
      F
    ];
    P = P.map((E) => E == null ? c : no(E, c, l));
    const L = s === true && g !== null ? [
      ...Array(Math.floor((l - c) / g) + 1)
    ].map((E, w) => ({
      value: c + g * w
    })) : s || [], A = L.map((E) => E.value), { isFocusVisibleRef: _, onBlur: U, onFocus: Q, ref: be } = vi(), [ve, ce] = ut.useState(-1), Y = ut.useRef(null), H = _e(be, Y), V = _e(v, H), de = (E) => (w) => {
      var q;
      const re = Number(w.currentTarget.getAttribute("data-index"));
      Q(w), _.current === true && ce(re), k(re), E == null || (q = E.onFocus) == null || q.call(E, w);
    }, he = (E) => (w) => {
      var q;
      U(), _.current === false && ce(-1), k(-1), E == null || (q = E.onBlur) == null || q.call(E, w);
    }, me = (E, w) => {
      const q = Number(E.currentTarget.getAttribute("data-index")), re = P[q], se = A.indexOf(re);
      let D = w;
      if (L && g == null) {
        const ie = A[A.length - 1];
        D > ie ? D = ie : D < A[0] ? D = A[0] : D = D < re ? A[se - 1] : A[se + 1];
      }
      if (D = no(D, c, l), M) {
        r && (D = no(D, P[q - 1] || -1 / 0, P[q + 1] || 1 / 0));
        const ie = D;
        D = Is({
          values: P,
          newValue: D,
          index: q
        });
        let $e = q;
        r || ($e = D.indexOf(ie)), rn({
          sliderRef: Y,
          activeIndex: $e
        });
      }
      N(D), ce(q), T && !an(D, F) && T(E, D, q), f && f(E, D);
    }, Ie = (E) => (w) => {
      var q;
      if (g !== null) {
        const re = Number(w.currentTarget.getAttribute("data-index")), se = P[re];
        let D = null;
        (w.key === "ArrowLeft" || w.key === "ArrowDown") && w.shiftKey || w.key === "PageDown" ? D = Math.max(se - C, c) : ((w.key === "ArrowRight" || w.key === "ArrowUp") && w.shiftKey || w.key === "PageUp") && (D = Math.min(se + C, l)), D !== null && (me(w, D), w.preventDefault());
      }
      E == null || (q = E.onKeyDown) == null || q.call(E, w);
    };
    pt(() => {
      if (n && Y.current.contains(document.activeElement)) {
        var E;
        (E = document.activeElement) == null || E.blur();
      }
    }, [
      n
    ]), n && x !== -1 && S(-1), n && ve !== -1 && ce(-1);
    const ae = (E) => (w) => {
      var q;
      (q = E.onChange) == null || q.call(E, w), me(w, w.target.valueAsNumber);
    }, Se = ut.useRef(void 0);
    let J = h;
    a && h === "horizontal" && (J += "-reverse");
    const X = ({ finger: E, move: w = false }) => {
      const { current: q } = Y, { width: re, height: se, bottom: D, left: ie } = q.getBoundingClientRect();
      let $e;
      J.indexOf("vertical") === 0 ? $e = (D - E.y) / se : $e = (E.x - ie) / re, J.indexOf("-reverse") !== -1 && ($e = 1 - $e);
      let ue;
      if (ue = Qg($e, c, l), g) ue = tb(ue, g, c);
      else {
        const Gt = Es(A, ue);
        ue = A[Gt];
      }
      ue = no(ue, c, l);
      let Ve = 0;
      if (M) {
        w ? Ve = Se.current : Ve = Es(P, ue), r && (ue = no(ue, P[Ve - 1] || -1 / 0, P[Ve + 1] || 1 / 0));
        const Gt = ue;
        ue = Is({
          values: P,
          newValue: ue,
          index: Ve
        }), r && w || (Ve = ue.indexOf(Gt), Se.current = Ve);
      }
      return {
        newValue: ue,
        activeIndex: Ve
      };
    }, Z = ht((E) => {
      const w = nn(E, b);
      if (!w) return;
      if (O.current += 1, E.type === "mousemove" && E.buttons === 0) {
        Ne(E);
        return;
      }
      const { newValue: q, activeIndex: re } = X({
        finger: w,
        move: true
      });
      rn({
        sliderRef: Y,
        activeIndex: re,
        setActive: S
      }), N(q), !z && O.current > Jg && j(true), T && !an(q, F) && T(E, q, re);
    }), Ne = ht((E) => {
      const w = nn(E, b);
      if (j(false), !w) return;
      const { newValue: q } = X({
        finger: w,
        move: true
      });
      S(-1), E.type === "touchend" && k(-1), f && f(E, q), b.current = void 0, Pe();
    }), je = ht((E) => {
      if (n) return;
      Ts() || E.preventDefault();
      const w = E.changedTouches[0];
      w != null && (b.current = w.identifier);
      const q = nn(E, b);
      if (q !== false) {
        const { newValue: se, activeIndex: D } = X({
          finger: q
        });
        rn({
          sliderRef: Y,
          activeIndex: D,
          setActive: S
        }), N(se), T && !an(se, F) && T(E, se, D);
      }
      O.current = 0;
      const re = Be(Y.current);
      re.addEventListener("touchmove", Z, {
        passive: true
      }), re.addEventListener("touchend", Ne, {
        passive: true
      });
    }), Pe = ut.useCallback(() => {
      const E = Be(Y.current);
      E.removeEventListener("mousemove", Z), E.removeEventListener("mouseup", Ne), E.removeEventListener("touchmove", Z), E.removeEventListener("touchend", Ne);
    }, [
      Ne,
      Z
    ]);
    ut.useEffect(() => {
      const { current: E } = Y;
      return E.addEventListener("touchstart", je, {
        passive: Ts()
      }), () => {
        E.removeEventListener("touchstart", je), Pe();
      };
    }, [
      Pe,
      je
    ]), ut.useEffect(() => {
      n && Pe();
    }, [
      n,
      Pe
    ]);
    const We = (E) => (w) => {
      var q;
      if ((q = E.onMouseDown) == null || q.call(E, w), n || w.defaultPrevented || w.button !== 0) return;
      w.preventDefault();
      const re = nn(w, b);
      if (re !== false) {
        const { newValue: D, activeIndex: ie } = X({
          finger: re
        });
        rn({
          sliderRef: Y,
          activeIndex: ie,
          setActive: S
        }), N(D), T && !an(D, F) && T(w, D, ie);
      }
      O.current = 0;
      const se = Be(Y.current);
      se.addEventListener("mousemove", Z, {
        passive: true
      }), se.addEventListener("mouseup", Ne);
    }, Ce = kn(M ? P[0] : c, c, l), xe = kn(P[P.length - 1], c, l) - Ce, Ye = (E = {}) => {
      const w = _o(E), q = {
        onMouseDown: We(w || {})
      }, re = u({}, w, q);
      return u({}, E, {
        ref: V
      }, re);
    }, ze = (E) => (w) => {
      var q;
      (q = E.onMouseOver) == null || q.call(E, w);
      const re = Number(w.currentTarget.getAttribute("data-index"));
      k(re);
    }, Re = (E) => (w) => {
      var q;
      (q = E.onMouseLeave) == null || q.call(E, w), k(-1);
    };
    return {
      active: x,
      axis: J,
      axisProps: ob,
      dragging: z,
      focusedThumbIndex: ve,
      getHiddenInputProps: (E = {}) => {
        var w;
        const q = _o(E), re = {
          onChange: ae(q || {}),
          onFocus: de(q || {}),
          onBlur: he(q || {}),
          onKeyDown: Ie(q || {})
        }, se = u({}, q, re);
        return u({
          tabIndex: y,
          "aria-labelledby": t,
          "aria-orientation": h,
          "aria-valuemax": m(l),
          "aria-valuemin": m(c),
          name: d,
          type: "range",
          min: e.min,
          max: e.max,
          step: e.step === null && e.marks ? "any" : (w = e.step) != null ? w : void 0,
          disabled: n
        }, E, se, {
          style: u({}, ud, {
            direction: a ? "rtl" : "ltr",
            width: "100%",
            height: "100%"
          })
        });
      },
      getRootProps: Ye,
      getThumbProps: (E = {}) => {
        const w = _o(E), q = {
          onMouseOver: ze(w || {}),
          onMouseLeave: Re(w || {})
        };
        return u({}, E, w, q);
      },
      marks: L,
      open: R,
      range: M,
      rootRef: V,
      trackLeap: xe,
      trackOffset: Ce,
      values: P,
      getThumbStyle: (E) => ({
        pointerEvents: x !== -1 && x !== E ? "none" : void 0
      })
    };
  }
  const ab = (e) => !e || !gt(e);
  function sb(e) {
    return te("MuiSlider", e);
  }
  const st = ee("MuiSlider", [
    "root",
    "active",
    "colorPrimary",
    "colorSecondary",
    "colorError",
    "colorInfo",
    "colorSuccess",
    "colorWarning",
    "disabled",
    "dragging",
    "focusVisible",
    "mark",
    "markActive",
    "marked",
    "markLabel",
    "markLabelActive",
    "rail",
    "sizeSmall",
    "thumb",
    "thumbColorPrimary",
    "thumbColorSecondary",
    "thumbColorError",
    "thumbColorSuccess",
    "thumbColorInfo",
    "thumbColorWarning",
    "track",
    "trackInverted",
    "trackFalse",
    "thumbSizeSmall",
    "valueLabel",
    "valueLabelOpen",
    "valueLabelCircle",
    "valueLabelLabel",
    "vertical"
  ]), Ms = await I("react"), ib = (e) => {
    const { open: t } = e;
    return {
      offset: G(t && st.valueLabelOpen),
      circle: st.valueLabelCircle,
      label: st.valueLabelLabel
    };
  };
  function lb(e) {
    const { children: t, className: o, value: n } = e, r = ib(e);
    return t ? Ms.cloneElement(t, {
      className: G(t.props.className)
    }, i.jsxs(Ms.Fragment, {
      children: [
        t.props.children,
        i.jsx("span", {
          className: G(r.offset, o),
          "aria-hidden": true,
          children: i.jsx("span", {
            className: r.circle,
            children: i.jsx("span", {
              className: r.label,
              children: n
            })
          })
        })
      ]
    })) : null;
  }
  const cb = [
    "aria-label",
    "aria-valuetext",
    "aria-labelledby",
    "component",
    "components",
    "componentsProps",
    "color",
    "classes",
    "className",
    "disableSwap",
    "disabled",
    "getAriaLabel",
    "getAriaValueText",
    "marks",
    "max",
    "min",
    "name",
    "onChange",
    "onChangeCommitted",
    "orientation",
    "shiftStep",
    "size",
    "step",
    "scale",
    "slotProps",
    "slots",
    "tabIndex",
    "track",
    "value",
    "valueLabelDisplay",
    "valueLabelFormat"
  ], _s = await I("react");
  function js(e) {
    return e;
  }
  const db = W("span", {
    name: "MuiSlider",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        t[`color${B(o.color)}`],
        o.size !== "medium" && t[`size${B(o.size)}`],
        o.marked && t.marked,
        o.orientation === "vertical" && t.vertical,
        o.track === "inverted" && t.trackInverted,
        o.track === false && t.trackFalse
      ];
    }
  })(({ theme: e }) => {
    var t;
    return {
      borderRadius: 12,
      boxSizing: "content-box",
      display: "inline-block",
      position: "relative",
      cursor: "pointer",
      touchAction: "none",
      WebkitTapHighlightColor: "transparent",
      "@media print": {
        colorAdjust: "exact"
      },
      [`&.${st.disabled}`]: {
        pointerEvents: "none",
        cursor: "default",
        color: (e.vars || e).palette.grey[400]
      },
      [`&.${st.dragging}`]: {
        [`& .${st.thumb}, & .${st.track}`]: {
          transition: "none"
        }
      },
      variants: [
        ...Object.keys(((t = e.vars) != null ? t : e).palette).filter((o) => {
          var n;
          return ((n = e.vars) != null ? n : e).palette[o].main;
        }).map((o) => ({
          props: {
            color: o
          },
          style: {
            color: (e.vars || e).palette[o].main
          }
        })),
        {
          props: {
            orientation: "horizontal"
          },
          style: {
            height: 4,
            width: "100%",
            padding: "13px 0",
            "@media (pointer: coarse)": {
              padding: "20px 0"
            }
          }
        },
        {
          props: {
            orientation: "horizontal",
            size: "small"
          },
          style: {
            height: 2
          }
        },
        {
          props: {
            orientation: "horizontal",
            marked: true
          },
          style: {
            marginBottom: 20
          }
        },
        {
          props: {
            orientation: "vertical"
          },
          style: {
            height: "100%",
            width: 4,
            padding: "0 13px",
            "@media (pointer: coarse)": {
              padding: "0 20px"
            }
          }
        },
        {
          props: {
            orientation: "vertical",
            size: "small"
          },
          style: {
            width: 2
          }
        },
        {
          props: {
            orientation: "vertical",
            marked: true
          },
          style: {
            marginRight: 44
          }
        }
      ]
    };
  }), ub = W("span", {
    name: "MuiSlider",
    slot: "Rail",
    overridesResolver: (e, t) => t.rail
  })({
    display: "block",
    position: "absolute",
    borderRadius: "inherit",
    backgroundColor: "currentColor",
    opacity: 0.38,
    variants: [
      {
        props: {
          orientation: "horizontal"
        },
        style: {
          width: "100%",
          height: "inherit",
          top: "50%",
          transform: "translateY(-50%)"
        }
      },
      {
        props: {
          orientation: "vertical"
        },
        style: {
          height: "100%",
          width: "inherit",
          left: "50%",
          transform: "translateX(-50%)"
        }
      },
      {
        props: {
          track: "inverted"
        },
        style: {
          opacity: 1
        }
      }
    ]
  }), pb = W("span", {
    name: "MuiSlider",
    slot: "Track",
    overridesResolver: (e, t) => t.track
  })(({ theme: e }) => {
    var t;
    return {
      display: "block",
      position: "absolute",
      borderRadius: "inherit",
      border: "1px solid currentColor",
      backgroundColor: "currentColor",
      transition: e.transitions.create([
        "left",
        "width",
        "bottom",
        "height"
      ], {
        duration: e.transitions.duration.shortest
      }),
      variants: [
        {
          props: {
            size: "small"
          },
          style: {
            border: "none"
          }
        },
        {
          props: {
            orientation: "horizontal"
          },
          style: {
            height: "inherit",
            top: "50%",
            transform: "translateY(-50%)"
          }
        },
        {
          props: {
            orientation: "vertical"
          },
          style: {
            width: "inherit",
            left: "50%",
            transform: "translateX(-50%)"
          }
        },
        {
          props: {
            track: false
          },
          style: {
            display: "none"
          }
        },
        ...Object.keys(((t = e.vars) != null ? t : e).palette).filter((o) => {
          var n;
          return ((n = e.vars) != null ? n : e).palette[o].main;
        }).map((o) => ({
          props: {
            color: o,
            track: "inverted"
          },
          style: u({}, e.vars ? {
            backgroundColor: e.vars.palette.Slider[`${o}Track`],
            borderColor: e.vars.palette.Slider[`${o}Track`]
          } : u({
            backgroundColor: xn(e.palette[o].main, 0.62),
            borderColor: xn(e.palette[o].main, 0.62)
          }, e.applyStyles("dark", {
            backgroundColor: vn(e.palette[o].main, 0.5)
          }), e.applyStyles("dark", {
            borderColor: vn(e.palette[o].main, 0.5)
          })))
        }))
      ]
    };
  }), fb = W("span", {
    name: "MuiSlider",
    slot: "Thumb",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.thumb,
        t[`thumbColor${B(o.color)}`],
        o.size !== "medium" && t[`thumbSize${B(o.size)}`]
      ];
    }
  })(({ theme: e }) => {
    var t;
    return {
      position: "absolute",
      width: 20,
      height: 20,
      boxSizing: "border-box",
      borderRadius: "50%",
      outline: 0,
      backgroundColor: "currentColor",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: e.transitions.create([
        "box-shadow",
        "left",
        "bottom"
      ], {
        duration: e.transitions.duration.shortest
      }),
      "&::before": {
        position: "absolute",
        content: '""',
        borderRadius: "inherit",
        width: "100%",
        height: "100%",
        boxShadow: (e.vars || e).shadows[2]
      },
      "&::after": {
        position: "absolute",
        content: '""',
        borderRadius: "50%",
        width: 42,
        height: 42,
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)"
      },
      [`&.${st.disabled}`]: {
        "&:hover": {
          boxShadow: "none"
        }
      },
      variants: [
        {
          props: {
            size: "small"
          },
          style: {
            width: 12,
            height: 12,
            "&::before": {
              boxShadow: "none"
            }
          }
        },
        {
          props: {
            orientation: "horizontal"
          },
          style: {
            top: "50%",
            transform: "translate(-50%, -50%)"
          }
        },
        {
          props: {
            orientation: "vertical"
          },
          style: {
            left: "50%",
            transform: "translate(-50%, 50%)"
          }
        },
        ...Object.keys(((t = e.vars) != null ? t : e).palette).filter((o) => {
          var n;
          return ((n = e.vars) != null ? n : e).palette[o].main;
        }).map((o) => ({
          props: {
            color: o
          },
          style: {
            [`&:hover, &.${st.focusVisible}`]: u({}, e.vars ? {
              boxShadow: `0px 0px 0px 8px rgba(${e.vars.palette[o].mainChannel} / 0.16)`
            } : {
              boxShadow: `0px 0px 0px 8px ${pe(e.palette[o].main, 0.16)}`
            }, {
              "@media (hover: none)": {
                boxShadow: "none"
              }
            }),
            [`&.${st.active}`]: u({}, e.vars ? {
              boxShadow: `0px 0px 0px 14px rgba(${e.vars.palette[o].mainChannel} / 0.16)`
            } : {
              boxShadow: `0px 0px 0px 14px ${pe(e.palette[o].main, 0.16)}`
            })
          }
        }))
      ]
    };
  }), mb = W(lb, {
    name: "MuiSlider",
    slot: "ValueLabel",
    overridesResolver: (e, t) => t.valueLabel
  })(({ theme: e }) => u({
    zIndex: 1,
    whiteSpace: "nowrap"
  }, e.typography.body2, {
    fontWeight: 500,
    transition: e.transitions.create([
      "transform"
    ], {
      duration: e.transitions.duration.shortest
    }),
    position: "absolute",
    backgroundColor: (e.vars || e).palette.grey[600],
    borderRadius: 2,
    color: (e.vars || e).palette.common.white,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0.25rem 0.75rem",
    variants: [
      {
        props: {
          orientation: "horizontal"
        },
        style: {
          transform: "translateY(-100%) scale(0)",
          top: "-10px",
          transformOrigin: "bottom center",
          "&::before": {
            position: "absolute",
            content: '""',
            width: 8,
            height: 8,
            transform: "translate(-50%, 50%) rotate(45deg)",
            backgroundColor: "inherit",
            bottom: 0,
            left: "50%"
          },
          [`&.${st.valueLabelOpen}`]: {
            transform: "translateY(-100%) scale(1)"
          }
        }
      },
      {
        props: {
          orientation: "vertical"
        },
        style: {
          transform: "translateY(-50%) scale(0)",
          right: "30px",
          top: "50%",
          transformOrigin: "right center",
          "&::before": {
            position: "absolute",
            content: '""',
            width: 8,
            height: 8,
            transform: "translate(-50%, -50%) rotate(45deg)",
            backgroundColor: "inherit",
            right: -8,
            top: "50%"
          },
          [`&.${st.valueLabelOpen}`]: {
            transform: "translateY(-50%) scale(1)"
          }
        }
      },
      {
        props: {
          size: "small"
        },
        style: {
          fontSize: e.typography.pxToRem(12),
          padding: "0.25rem 0.5rem"
        }
      },
      {
        props: {
          orientation: "vertical",
          size: "small"
        },
        style: {
          right: "20px"
        }
      }
    ]
  })), hb = W("span", {
    name: "MuiSlider",
    slot: "Mark",
    shouldForwardProp: (e) => Gn(e) && e !== "markActive",
    overridesResolver: (e, t) => {
      const { markActive: o } = e;
      return [
        t.mark,
        o && t.markActive
      ];
    }
  })(({ theme: e }) => ({
    position: "absolute",
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: "currentColor",
    variants: [
      {
        props: {
          orientation: "horizontal"
        },
        style: {
          top: "50%",
          transform: "translate(-1px, -50%)"
        }
      },
      {
        props: {
          orientation: "vertical"
        },
        style: {
          left: "50%",
          transform: "translate(-50%, 1px)"
        }
      },
      {
        props: {
          markActive: true
        },
        style: {
          backgroundColor: (e.vars || e).palette.background.paper,
          opacity: 0.8
        }
      }
    ]
  })), gb = W("span", {
    name: "MuiSlider",
    slot: "MarkLabel",
    shouldForwardProp: (e) => Gn(e) && e !== "markLabelActive",
    overridesResolver: (e, t) => t.markLabel
  })(({ theme: e }) => u({}, e.typography.body2, {
    color: (e.vars || e).palette.text.secondary,
    position: "absolute",
    whiteSpace: "nowrap",
    variants: [
      {
        props: {
          orientation: "horizontal"
        },
        style: {
          top: 30,
          transform: "translateX(-50%)",
          "@media (pointer: coarse)": {
            top: 40
          }
        }
      },
      {
        props: {
          orientation: "vertical"
        },
        style: {
          left: 36,
          transform: "translateY(50%)",
          "@media (pointer: coarse)": {
            left: 44
          }
        }
      },
      {
        props: {
          markLabelActive: true
        },
        style: {
          color: (e.vars || e).palette.text.primary
        }
      }
    ]
  })), bb = (e) => {
    const { disabled: t, dragging: o, marked: n, orientation: r, track: a, classes: s, color: l, size: c } = e, d = {
      root: [
        "root",
        t && "disabled",
        o && "dragging",
        n && "marked",
        r === "vertical" && "vertical",
        a === "inverted" && "trackInverted",
        a === false && "trackFalse",
        l && `color${B(l)}`,
        c && `size${B(c)}`
      ],
      rail: [
        "rail"
      ],
      track: [
        "track"
      ],
      mark: [
        "mark"
      ],
      markActive: [
        "markActive"
      ],
      markLabel: [
        "markLabel"
      ],
      markLabelActive: [
        "markLabelActive"
      ],
      valueLabel: [
        "valueLabel"
      ],
      thumb: [
        "thumb",
        t && "disabled",
        c && `thumbSize${B(c)}`,
        l && `thumbColor${B(l)}`
      ],
      active: [
        "active"
      ],
      disabled: [
        "disabled"
      ],
      focusVisible: [
        "focusVisible"
      ]
    };
    return oe(d, sb, s);
  }, vb = ({ children: e }) => e, Dt = _s.forwardRef(function(t, o) {
    var n, r, a, s, l, c, d, p, f, h, v, m, g, C, y, $, b, x, S, R, k, z, j, O;
    const F = ne({
      props: t,
      name: "MuiSlider"
    }), N = $i(), { "aria-label": T, "aria-valuetext": M, "aria-labelledby": P, component: L = "span", components: A = {}, componentsProps: _ = {}, color: U = "primary", classes: Q, className: be, disableSwap: ve = false, disabled: ce = false, getAriaLabel: Y, getAriaValueText: H, marks: V = false, max: de = 100, min: he = 0, orientation: me = "horizontal", shiftStep: Ie = 10, size: ae = "medium", step: Se = 1, scale: J = js, slotProps: X, slots: Z, track: Ne = "normal", valueLabelDisplay: je = "off", valueLabelFormat: Pe = js } = F, We = K(F, cb), Ce = u({}, F, {
      isRtl: N,
      max: de,
      min: he,
      classes: Q,
      disabled: ce,
      disableSwap: ve,
      orientation: me,
      marks: V,
      color: U,
      size: ae,
      step: Se,
      shiftStep: Ie,
      scale: J,
      track: Ne,
      valueLabelDisplay: je,
      valueLabelFormat: Pe
    }), { axisProps: xe, getRootProps: Ye, getHiddenInputProps: ze, getThumbProps: Re, open: Xe, active: tt, axis: De, focusedThumbIndex: E, range: w, dragging: q, marks: re, values: se, trackOffset: D, trackLeap: ie, getThumbStyle: $e } = rb(u({}, Ce, {
      rootRef: o
    }));
    Ce.marked = re.length > 0 && re.some((Le) => Le.label), Ce.dragging = q, Ce.focusedThumbIndex = E;
    const ue = bb(Ce), Ve = (n = (r = Z == null ? void 0 : Z.root) != null ? r : A.Root) != null ? n : db, Gt = (a = (s = Z == null ? void 0 : Z.rail) != null ? s : A.Rail) != null ? a : ub, ma = (l = (c = Z == null ? void 0 : Z.track) != null ? c : A.Track) != null ? l : pb, ha = (d = (p = Z == null ? void 0 : Z.thumb) != null ? p : A.Thumb) != null ? d : fb, ga = (f = (h = Z == null ? void 0 : Z.valueLabel) != null ? h : A.ValueLabel) != null ? f : mb, er = (v = (m = Z == null ? void 0 : Z.mark) != null ? m : A.Mark) != null ? v : hb, tr = (g = (C = Z == null ? void 0 : Z.markLabel) != null ? C : A.MarkLabel) != null ? g : gb, ba = (y = ($ = Z == null ? void 0 : Z.input) != null ? $ : A.Input) != null ? y : "input", or = (b = X == null ? void 0 : X.root) != null ? b : _.root, el = (x = X == null ? void 0 : X.rail) != null ? x : _.rail, nr = (S = X == null ? void 0 : X.track) != null ? S : _.track, rr = (R = X == null ? void 0 : X.thumb) != null ? R : _.thumb, ar = (k = X == null ? void 0 : X.valueLabel) != null ? k : _.valueLabel, tl = (z = X == null ? void 0 : X.mark) != null ? z : _.mark, ol = (j = X == null ? void 0 : X.markLabel) != null ? j : _.markLabel, nl = (O = X == null ? void 0 : X.input) != null ? O : _.input, rl = Ke({
      elementType: Ve,
      getSlotProps: Ye,
      externalSlotProps: or,
      externalForwardedProps: We,
      additionalProps: u({}, ab(Ve) && {
        as: L
      }),
      ownerState: u({}, Ce, or == null ? void 0 : or.ownerState),
      className: [
        ue.root,
        be
      ]
    }), al = Ke({
      elementType: Gt,
      externalSlotProps: el,
      ownerState: Ce,
      className: ue.rail
    }), sl = Ke({
      elementType: ma,
      externalSlotProps: nr,
      additionalProps: {
        style: u({}, xe[De].offset(D), xe[De].leap(ie))
      },
      ownerState: u({}, Ce, nr == null ? void 0 : nr.ownerState),
      className: ue.track
    }), sr = Ke({
      elementType: ha,
      getSlotProps: Re,
      externalSlotProps: rr,
      ownerState: u({}, Ce, rr == null ? void 0 : rr.ownerState),
      className: ue.thumb
    }), il = Ke({
      elementType: ga,
      externalSlotProps: ar,
      ownerState: u({}, Ce, ar == null ? void 0 : ar.ownerState),
      className: ue.valueLabel
    }), ir = Ke({
      elementType: er,
      externalSlotProps: tl,
      ownerState: Ce,
      className: ue.mark
    }), lr = Ke({
      elementType: tr,
      externalSlotProps: ol,
      ownerState: Ce,
      className: ue.markLabel
    }), ll = Ke({
      elementType: ba,
      getSlotProps: ze,
      externalSlotProps: nl,
      ownerState: Ce
    });
    return i.jsxs(Ve, u({}, rl, {
      children: [
        i.jsx(Gt, u({}, al)),
        i.jsx(ma, u({}, sl)),
        re.filter((Le) => Le.value >= he && Le.value <= de).map((Le, Fe) => {
          const cr = kn(Le.value, he, de), Vo = xe[De].offset(cr);
          let vt;
          return Ne === false ? vt = se.indexOf(Le.value) !== -1 : vt = Ne === "normal" && (w ? Le.value >= se[0] && Le.value <= se[se.length - 1] : Le.value <= se[0]) || Ne === "inverted" && (w ? Le.value <= se[0] || Le.value >= se[se.length - 1] : Le.value >= se[0]), i.jsxs(_s.Fragment, {
            children: [
              i.jsx(er, u({
                "data-index": Fe
              }, ir, !gt(er) && {
                markActive: vt
              }, {
                style: u({}, Vo, ir.style),
                className: G(ir.className, vt && ue.markActive)
              })),
              Le.label != null ? i.jsx(tr, u({
                "aria-hidden": true,
                "data-index": Fe
              }, lr, !gt(tr) && {
                markLabelActive: vt
              }, {
                style: u({}, Vo, lr.style),
                className: G(ue.markLabel, lr.className, vt && ue.markLabelActive),
                children: Le.label
              })) : null
            ]
          }, Fe);
        }),
        se.map((Le, Fe) => {
          const cr = kn(Le, he, de), Vo = xe[De].offset(cr), vt = je === "off" ? vb : ga;
          return i.jsx(vt, u({}, !gt(vt) && {
            valueLabelFormat: Pe,
            valueLabelDisplay: je,
            value: typeof Pe == "function" ? Pe(J(Le), Fe) : Pe,
            index: Fe,
            open: Xe === Fe || tt === Fe || je === "on",
            disabled: ce
          }, il, {
            children: i.jsx(ha, u({
              "data-index": Fe
            }, sr, {
              className: G(ue.thumb, sr.className, tt === Fe && ue.active, E === Fe && ue.focusVisible),
              style: u({}, Vo, $e(Fe), sr.style),
              children: i.jsx(ba, u({
                "data-index": Fe,
                "aria-label": Y ? Y(Fe) : T,
                "aria-valuenow": J(Le),
                "aria-labelledby": P,
                "aria-valuetext": H ? H(J(Le), Fe) : M,
                value: se[Fe]
              }, ll))
            }))
          }), Fe);
        })
      ]
    }));
  });
  function xb(e) {
    return te("MuiSwitch", e);
  }
  const He = ee("MuiSwitch", [
    "root",
    "edgeStart",
    "edgeEnd",
    "switchBase",
    "colorPrimary",
    "colorSecondary",
    "sizeSmall",
    "sizeMedium",
    "checked",
    "disabled",
    "input",
    "thumb",
    "track"
  ]), yb = [
    "className",
    "color",
    "edge",
    "size",
    "sx"
  ], Cb = await I("react"), Sb = (e) => {
    const { classes: t, edge: o, size: n, color: r, checked: a, disabled: s } = e, l = {
      root: [
        "root",
        o && `edge${B(o)}`,
        `size${B(n)}`
      ],
      switchBase: [
        "switchBase",
        `color${B(r)}`,
        a && "checked",
        s && "disabled"
      ],
      thumb: [
        "thumb"
      ],
      track: [
        "track"
      ],
      input: [
        "input"
      ]
    }, c = oe(l, xb, t);
    return u({}, t, c);
  }, Rb = W("span", {
    name: "MuiSwitch",
    slot: "Root",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.root,
        o.edge && t[`edge${B(o.edge)}`],
        t[`size${B(o.size)}`]
      ];
    }
  })({
    display: "inline-flex",
    width: 34 + 12 * 2,
    height: 14 + 12 * 2,
    overflow: "hidden",
    padding: 12,
    boxSizing: "border-box",
    position: "relative",
    flexShrink: 0,
    zIndex: 0,
    verticalAlign: "middle",
    "@media print": {
      colorAdjust: "exact"
    },
    variants: [
      {
        props: {
          edge: "start"
        },
        style: {
          marginLeft: -8
        }
      },
      {
        props: {
          edge: "end"
        },
        style: {
          marginRight: -8
        }
      },
      {
        props: {
          size: "small"
        },
        style: {
          width: 40,
          height: 24,
          padding: 7,
          [`& .${He.thumb}`]: {
            width: 16,
            height: 16
          },
          [`& .${He.switchBase}`]: {
            padding: 4,
            [`&.${He.checked}`]: {
              transform: "translateX(16px)"
            }
          }
        }
      }
    ]
  }), $b = W(Lf, {
    name: "MuiSwitch",
    slot: "SwitchBase",
    overridesResolver: (e, t) => {
      const { ownerState: o } = e;
      return [
        t.switchBase,
        {
          [`& .${He.input}`]: t.input
        },
        o.color !== "default" && t[`color${B(o.color)}`]
      ];
    }
  })(({ theme: e }) => ({
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 1,
    color: e.vars ? e.vars.palette.Switch.defaultColor : `${e.palette.mode === "light" ? e.palette.common.white : e.palette.grey[300]}`,
    transition: e.transitions.create([
      "left",
      "transform"
    ], {
      duration: e.transitions.duration.shortest
    }),
    [`&.${He.checked}`]: {
      transform: "translateX(20px)"
    },
    [`&.${He.disabled}`]: {
      color: e.vars ? e.vars.palette.Switch.defaultDisabledColor : `${e.palette.mode === "light" ? e.palette.grey[100] : e.palette.grey[600]}`
    },
    [`&.${He.checked} + .${He.track}`]: {
      opacity: 0.5
    },
    [`&.${He.disabled} + .${He.track}`]: {
      opacity: e.vars ? e.vars.opacity.switchTrackDisabled : `${e.palette.mode === "light" ? 0.12 : 0.2}`
    },
    [`& .${He.input}`]: {
      left: "-100%",
      width: "300%"
    }
  }), ({ theme: e }) => ({
    "&:hover": {
      backgroundColor: e.vars ? `rgba(${e.vars.palette.action.activeChannel} / ${e.vars.palette.action.hoverOpacity})` : pe(e.palette.action.active, e.palette.action.hoverOpacity),
      "@media (hover: none)": {
        backgroundColor: "transparent"
      }
    },
    variants: [
      ...Object.entries(e.palette).filter(([, t]) => t.main && t.light).map(([t]) => ({
        props: {
          color: t
        },
        style: {
          [`&.${He.checked}`]: {
            color: (e.vars || e).palette[t].main,
            "&:hover": {
              backgroundColor: e.vars ? `rgba(${e.vars.palette[t].mainChannel} / ${e.vars.palette.action.hoverOpacity})` : pe(e.palette[t].main, e.palette.action.hoverOpacity),
              "@media (hover: none)": {
                backgroundColor: "transparent"
              }
            },
            [`&.${He.disabled}`]: {
              color: e.vars ? e.vars.palette.Switch[`${t}DisabledColor`] : `${e.palette.mode === "light" ? xn(e.palette[t].main, 0.62) : vn(e.palette[t].main, 0.55)}`
            }
          },
          [`&.${He.checked} + .${He.track}`]: {
            backgroundColor: (e.vars || e).palette[t].main
          }
        }
      }))
    ]
  })), kb = W("span", {
    name: "MuiSwitch",
    slot: "Track",
    overridesResolver: (e, t) => t.track
  })(({ theme: e }) => ({
    height: "100%",
    width: "100%",
    borderRadius: 14 / 2,
    zIndex: -1,
    transition: e.transitions.create([
      "opacity",
      "background-color"
    ], {
      duration: e.transitions.duration.shortest
    }),
    backgroundColor: e.vars ? e.vars.palette.common.onBackground : `${e.palette.mode === "light" ? e.palette.common.black : e.palette.common.white}`,
    opacity: e.vars ? e.vars.opacity.switchTrack : `${e.palette.mode === "light" ? 0.38 : 0.3}`
  })), wb = W("span", {
    name: "MuiSwitch",
    slot: "Thumb",
    overridesResolver: (e, t) => t.thumb
  })(({ theme: e }) => ({
    boxShadow: (e.vars || e).shadows[1],
    backgroundColor: "currentColor",
    width: 20,
    height: 20,
    borderRadius: "50%"
  })), go = Cb.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiSwitch"
    }), { className: r, color: a = "primary", edge: s = false, size: l = "medium", sx: c } = n, d = K(n, yb), p = u({}, n, {
      color: a,
      edge: s,
      size: l
    }), f = Sb(p), h = i.jsx(wb, {
      className: f.thumb,
      ownerState: p
    });
    return i.jsxs(Rb, {
      className: G(f.root, r),
      sx: c,
      ownerState: p,
      children: [
        i.jsx($b, u({
          type: "checkbox",
          icon: h,
          checkedIcon: h,
          ref: o,
          ownerState: p
        }, d, {
          classes: u({}, f, {
            root: f.switchBase
          })
        })),
        i.jsx(kb, {
          className: f.track,
          ownerState: p
        })
      ]
    });
  });
  function Pb(e) {
    return te("MuiTextField", e);
  }
  ee("MuiTextField", [
    "root"
  ]);
  const Eb = [
    "autoComplete",
    "autoFocus",
    "children",
    "className",
    "color",
    "defaultValue",
    "disabled",
    "error",
    "FormHelperTextProps",
    "fullWidth",
    "helperText",
    "id",
    "InputLabelProps",
    "inputProps",
    "InputProps",
    "inputRef",
    "label",
    "maxRows",
    "minRows",
    "multiline",
    "name",
    "onBlur",
    "onChange",
    "onFocus",
    "placeholder",
    "required",
    "rows",
    "select",
    "SelectProps",
    "type",
    "value",
    "variant"
  ], Ib = await I("react"), Tb = {
    standard: ia,
    filled: sa,
    outlined: ua
  }, Mb = (e) => {
    const { classes: t } = e;
    return oe({
      root: [
        "root"
      ]
    }, Pb, t);
  }, _b = W(Ui, {
    name: "MuiTextField",
    slot: "Root",
    overridesResolver: (e, t) => t.root
  })({}), bo = Ib.forwardRef(function(t, o) {
    const n = ne({
      props: t,
      name: "MuiTextField"
    }), { autoComplete: r, autoFocus: a = false, children: s, className: l, color: c = "primary", defaultValue: d, disabled: p = false, error: f = false, FormHelperTextProps: h, fullWidth: v = false, helperText: m, id: g, InputLabelProps: C, inputProps: y, InputProps: $, inputRef: b, label: x, maxRows: S, minRows: R, multiline: k = false, name: z, onBlur: j, onChange: O, onFocus: F, placeholder: N, required: T = false, rows: M, select: P = false, SelectProps: L, type: A, value: _, variant: U = "outlined" } = n, Q = K(n, Eb), be = u({}, n, {
      autoFocus: a,
      color: c,
      disabled: p,
      error: f,
      fullWidth: v,
      multiline: k,
      required: T,
      select: P,
      variant: U
    }), ve = Mb(be), ce = {};
    U === "outlined" && (C && typeof C.shrink < "u" && (ce.notched = C.shrink), ce.label = x), P && ((!L || !L.native) && (ce.id = void 0), ce["aria-describedby"] = void 0);
    const Y = Yr(g), H = m && Y ? `${Y}-helper-text` : void 0, V = x && Y ? `${Y}-label` : void 0, de = Tb[U], he = i.jsx(de, u({
      "aria-describedby": H,
      autoComplete: r,
      autoFocus: a,
      defaultValue: d,
      fullWidth: v,
      multiline: k,
      name: z,
      rows: M,
      maxRows: S,
      minRows: R,
      type: A,
      value: _,
      id: Y,
      inputRef: b,
      onBlur: j,
      onChange: O,
      onFocus: F,
      placeholder: N,
      inputProps: y
    }, ce, $));
    return i.jsxs(_b, u({
      className: G(ve.root, l),
      disabled: p,
      error: f,
      fullWidth: v,
      ref: o,
      required: T,
      color: c,
      variant: U,
      ownerState: be
    }, Q, {
      children: [
        x != null && x !== "" && i.jsx(Gi, u({
          htmlFor: Y,
          id: V
        }, C, {
          children: x
        })),
        P ? i.jsx(fa, u({
          "aria-describedby": H,
          id: Y,
          labelId: V,
          value: _,
          input: he
        }, L, {
          children: s
        })) : he,
        m && i.jsx(rh, u({
          id: H
        }, h, {
          children: m
        }))
      ]
    }));
  }), jb = Ge(i.jsx("path", {
    d: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"
  }), "ArrowBack"), Ob = Ge(i.jsx("path", {
    d: "m20.71 5.63-2.34-2.34a.9959.9959 0 0 0-1.41 0l-3.12 3.12-1.93-1.91-1.41 1.41 1.42 1.42L3 16.25V21h4.75l8.92-8.92 1.42 1.42 1.41-1.41-1.92-1.92 3.12-3.12c.4-.4.4-1.03.01-1.42M6.92 19 5 17.08l8.06-8.06 1.92 1.92z"
  }), "Colorize"), Ab = Ge(i.jsx("path", {
    d: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"
  }), "Delete"), Nb = Ge(i.jsx("path", {
    d: "M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16m11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5M5 11l1.5-4.5h11L19 11z"
  }), "DirectionsCar"), Lb = Ge(i.jsx("path", {
    d: "M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"
  }), "ExpandMore"), zb = Ge(i.jsx("path", {
    d: "M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4m8.94 3c-.46-4.17-3.77-7.48-7.94-7.94V1h-2v2.06C6.83 3.52 3.52 6.83 3.06 11H1v2h2.06c.46 4.17 3.77 7.48 7.94 7.94V23h2v-2.06c4.17-.46 7.48-3.77 7.94-7.94H23v-2zM12 19c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7"
  }), "GpsFixed"), Fb = Ge(i.jsx("path", {
    d: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7m0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5"
  }), "LocationOn"), Bb = Ge(i.jsx("path", {
    d: "m14.17 13.71 1.4-2.42c.09-.15.05-.34-.08-.45l-1.48-1.16c.03-.22.05-.45.05-.68s-.02-.46-.05-.69l1.48-1.16c.13-.11.17-.3.08-.45l-1.4-2.42c-.09-.15-.27-.21-.43-.15l-1.74.7c-.36-.28-.75-.51-1.18-.69l-.26-1.85c-.03-.16-.18-.29-.35-.29h-2.8c-.17 0-.32.13-.35.3L6.8 4.15c-.42.18-.82.41-1.18.69l-1.74-.7c-.16-.06-.34 0-.43.15l-1.4 2.42c-.09.15-.05.34.08.45l1.48 1.16c-.03.22-.05.45-.05.68s.02.46.05.69l-1.48 1.16c-.13.11-.17.3-.08.45l1.4 2.42c.09.15.27.21.43.15l1.74-.7c.36.28.75.51 1.18.69l.26 1.85c.03.16.18.29.35.29h2.8c.17 0 .32-.13.35-.3l.26-1.85c.42-.18.82-.41 1.18-.69l1.74.7c.16.06.34 0 .43-.15M8.81 11c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2m13.11 7.67-.96-.74c.02-.14.04-.29.04-.44 0-.15-.01-.3-.04-.44l.95-.74c.08-.07.11-.19.05-.29l-.9-1.55c-.05-.1-.17-.13-.28-.1l-1.11.45c-.23-.18-.48-.33-.76-.44l-.17-1.18c-.01-.12-.11-.2-.21-.2h-1.79c-.11 0-.21.08-.22.19l-.17 1.18c-.27.12-.53.26-.76.44l-1.11-.45c-.1-.04-.22 0-.28.1l-.9 1.55c-.05.1-.04.22.05.29l.95.74c-.02.14-.03.29-.03.44 0 .15.01.3.03.44l-.95.74c-.08.07-.11.19-.05.29l.9 1.55c.05.1.17.13.28.1l1.11-.45c.23.18.48.33.76.44l.17 1.18c.02.11.11.19.22.19h1.79c.11 0 .21-.08.22-.19l.17-1.18c.27-.12.53-.26.75-.44l1.12.45c.1.04.22 0 .28-.1l.9-1.55c.06-.09.03-.21-.05-.28m-4.29.16c-.74 0-1.35-.6-1.35-1.35s.6-1.35 1.35-1.35 1.35.6 1.35 1.35-.61 1.35-1.35 1.35"
  }), "MiscellaneousServices"), Wb = Ge(i.jsx("path", {
    d: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"
  }), "People"), Db = Ge(i.jsx("path", {
    d: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4"
  }), "Person"), Vb = Ge(i.jsx("path", {
    d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39"
  }), "Public"), Ub = Ge(i.jsx("path", {
    d: "M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z"
  }), "Refresh"), Qi = Ge(i.jsx("path", {
    d: "M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11z"
  }), "Security"), Hb = await I("react"), Gb = le.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow-y: auto;
`, Kb = le.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1rem 0.5rem;
  border-bottom: 1px solid #b71c1c44;
`, qb = le.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  padding: 0.75rem;
`, Yb = le.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 1.1rem 0.5rem;
  border-radius: 12px;
  border: none;
  cursor: ${({ disabled: e }) => e ? "default" : "pointer"};
  opacity: ${({ disabled: e }) => e ? 0.35 : 1};
  background: ${({ isDark: e }) => e ? "#1e1e1e" : "#f0f0f0"};
  color: ${({ isDark: e }) => e ? "#f5f5f5" : "#222"};
  transition: background 0.15s;
  &:hover {
    background: ${({ isDark: e, disabled: t }) => t ? e ? "#1e1e1e" : "#f0f0f0" : e ? "#2a2a2a" : "#e0e0e0"};
  }
  &:active {
    background: ${({ isDark: e }) => e ? "#333" : "#d0d0d0"};
  }
`, Xb = [
    {
      page: "online_players",
      label: "Online Players",
      icon: i.jsx(Wb, {}),
      permKey: "online_players"
    },
    {
      page: "player_options",
      label: "Player Options",
      icon: i.jsx(Db, {}),
      permKey: "player_options"
    },
    {
      page: "vehicle_options",
      label: "Vehicle Options",
      icon: i.jsx(Nb, {}),
      permKey: "vehicle_options"
    },
    {
      page: "weapon_options",
      label: "Weapon Options",
      icon: i.jsx(Qi, {}),
      permKey: "weapon_options"
    },
    {
      page: "teleport",
      label: "Teleport",
      icon: i.jsx(zb, {}),
      permKey: "teleport"
    },
    {
      page: "world",
      label: "World",
      icon: i.jsx(Vb, {}),
      permKey: "world"
    },
    {
      page: "appearance",
      label: "Appearance",
      icon: i.jsx(Ob, {}),
      permKey: "appearance"
    },
    {
      page: "misc",
      label: "Misc",
      icon: i.jsx(Bb, {}),
      permKey: "misc"
    }
  ], Zb = ({ permissions: e, navigate: t, isDark: o }) => i.jsxs(Gb, {
    children: [
      i.jsxs(Kb, {
        children: [
          i.jsx(Qi, {
            sx: {
              color: "#b71c1c",
              fontSize: "1.3rem"
            }
          }),
          i.jsx(fe, {
            variant: "h6",
            fontWeight: 700,
            sx: {
              fontSize: "1rem",
              color: "#b71c1c"
            },
            children: "Admin Panel"
          })
        ]
      }),
      i.jsx(qb, {
        children: Xb.map(({ page: n, label: r, icon: a, permKey: s }) => {
          const l = e[s] !== void 0;
          return i.jsxs(Yb, {
            isDark: o,
            disabled: !l,
            onClick: () => l && t(n),
            children: [
              Hb.cloneElement(a, {
                sx: {
                  fontSize: "1.8rem",
                  color: l ? "#b71c1c" : void 0
                }
              }),
              i.jsx(fe, {
                variant: "caption",
                fontWeight: 600,
                sx: {
                  textAlign: "center",
                  fontSize: "0.75rem"
                },
                children: r
              })
            ]
          }, n);
        })
      })
    ]
  }), Jb = le.div`
  display: flex;
  align-items: center;
  padding: 0.6rem 0.75rem 0.4rem;
  border-bottom: 1px solid ${({ isDark: e }) => e ? "#2a2a2a" : "#e0e0e0"};
  background: ${({ isDark: e }) => e ? "#1a1a1a" : "#fff"};
  position: sticky;
  top: 0;
  z-index: 10;
  gap: 0.25rem;
`, wt = ({ title: e, onBack: t, isDark: o, action: n }) => i.jsxs(Jb, {
    isDark: o,
    children: [
      i.jsx(na, {
        size: "small",
        onClick: t,
        sx: {
          color: o ? "#f5f5f5" : "#111"
        },
        children: i.jsx(jb, {
          fontSize: "small"
        })
      }),
      i.jsx(fe, {
        variant: "subtitle1",
        fontWeight: 700,
        sx: {
          flex: 1,
          fontSize: "0.95rem"
        },
        children: e
      }),
      n
    ]
  }), { useEffect: Qb, useState: Qt, useCallback: ev } = await I("react"), tv = [
    {
      key: "teleport",
      label: "Teleport to",
      perm: "teleport"
    },
    {
      key: "bring",
      label: "Bring here",
      perm: "bring"
    },
    {
      key: "summon",
      label: "Summon",
      perm: "summon"
    },
    {
      key: "spectate",
      label: "Spectate",
      perm: "spectate"
    },
    {
      key: "freeze",
      label: "Freeze",
      perm: "freeze"
    },
    {
      key: "unfreeze",
      label: "Unfreeze",
      perm: "freeze"
    },
    {
      key: "kill",
      label: "Kill",
      perm: "kill",
      danger: true
    },
    {
      key: "kick",
      label: "Kick",
      perm: "kick",
      danger: true
    },
    {
      key: "message",
      label: "Send Message",
      perm: "message"
    }
  ], ov = le.div`
  flex: 1;
  overflow-y: auto;
`, nv = le.span`
  font-size: 0.65rem;
  padding: 1px 6px;
  border-radius: 999px;
  background: ${({ ping: e }) => e < 100 ? "#2e7d32" : e < 200 ? "#e65100" : "#c62828"};
  color: #fff;
  margin-left: 6px;
`, rv = ({ permissions: e, goBack: t, isDark: o }) => {
    const [n, r] = Qt([]), [a, s] = Qt(false), [l, c] = Qt(null), [d, p] = Qt(false), [f, h] = Qt(""), [v, m] = Qt(false), g = e.online_players || [], C = ev(async () => {
      s(true);
      try {
        const b = await ye("npwd_admin:getPlayers", {}, {
          status: "ok",
          data: [
            {
              id: 1,
              name: "TestPlayer",
              ping: 45
            },
            {
              id: 2,
              name: "AnotherPlayer",
              ping: 150
            }
          ]
        });
        b.status === "ok" && r(b.data || []);
      } finally {
        s(false);
      }
    }, []);
    Qb(() => {
      C();
    }, [
      C
    ]);
    const y = async (b) => {
      if (l) {
        if (m(true), b === "message") {
          p(true), m(false);
          return;
        }
        try {
          await ye("npwd_admin:playerAction", {
            action: b,
            targetId: l.id
          }, {
            status: "ok"
          });
        } finally {
          m(false), c(null), b === "kick" && C();
        }
      }
    }, $ = async () => {
      if (!(!l || !f.trim())) {
        m(true);
        try {
          await ye("npwd_admin:sendMessage", {
            targetId: l.id,
            message: f.trim()
          }, {
            status: "ok"
          });
        } finally {
          m(false), p(false), h(""), c(null);
        }
      }
    };
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(wt, {
          title: `Online Players (${n.length})`,
          onBack: t,
          isDark: o,
          action: i.jsx(na, {
            size: "small",
            onClick: C,
            sx: {
              color: o ? "#aaa" : "#555"
            },
            children: i.jsx(Ub, {
              fontSize: "small"
            })
          })
        }),
        i.jsx(ov, {
          children: a ? i.jsx("div", {
            style: {
              display: "flex",
              justifyContent: "center",
              padding: "2rem"
            },
            children: i.jsx(Kf, {
              size: 24,
              sx: {
                color: "#b71c1c"
              }
            })
          }) : n.length === 0 ? i.jsx(fe, {
            sx: {
              textAlign: "center",
              opacity: 0.5,
              mt: 3
            },
            children: "No players online"
          }) : i.jsx(la, {
            dense: true,
            disablePadding: true,
            children: n.map((b) => i.jsx(Ah, {
              onClick: () => c(b),
              sx: {
                borderBottom: `1px solid ${o ? "#2a2a2a" : "#eee"}`
              },
              children: i.jsx(Ki, {
                primary: i.jsxs("span", {
                  children: [
                    "[",
                    b.id,
                    "] ",
                    b.name,
                    i.jsxs(nv, {
                      ping: b.ping,
                      children: [
                        b.ping,
                        "ms"
                      ]
                    })
                  ]
                })
              })
            }, b.id))
          })
        }),
        i.jsxs(po, {
          open: !!l && !d,
          onClose: () => c(null),
          PaperProps: {
            sx: {
              background: o ? "#1e1e1e" : "#fff",
              color: o ? "#f5f5f5" : "#111",
              minWidth: 260
            }
          },
          children: [
            i.jsx(ho, {
              sx: {
                pb: 0.5,
                fontSize: "0.95rem",
                fontWeight: 700
              },
              children: l == null ? void 0 : l.name
            }),
            i.jsx(mo, {
              sx: {
                pt: "0.5rem !important",
                pb: 0
              },
              children: tv.filter((b) => g.includes(b.perm)).map((b) => i.jsx(ke, {
                fullWidth: true,
                variant: b.danger ? "contained" : "text",
                color: b.danger ? "error" : "inherit",
                disabled: v,
                onClick: () => y(b.key),
                sx: {
                  justifyContent: "flex-start",
                  mb: 0.25,
                  textTransform: "none",
                  fontSize: "0.85rem"
                },
                children: b.label
              }, b.key))
            }),
            i.jsx(fo, {
              children: i.jsx(ke, {
                onClick: () => c(null),
                size: "small",
                sx: {
                  color: "#888"
                },
                children: "Cancel"
              })
            })
          ]
        }),
        i.jsxs(po, {
          open: d,
          onClose: () => {
            p(false), c(null);
          },
          PaperProps: {
            sx: {
              background: o ? "#1e1e1e" : "#fff",
              color: o ? "#f5f5f5" : "#111",
              minWidth: 280
            }
          },
          children: [
            i.jsxs(ho, {
              sx: {
                fontSize: "0.9rem",
                fontWeight: 700
              },
              children: [
                "Message to ",
                l == null ? void 0 : l.name
              ]
            }),
            i.jsx(mo, {
              children: i.jsx(bo, {
                autoFocus: true,
                fullWidth: true,
                size: "small",
                label: "Message",
                value: f,
                onChange: (b) => h(b.target.value),
                onKeyDown: (b) => {
                  b.key === "Enter" && $();
                },
                InputProps: {
                  sx: {
                    color: o ? "#f5f5f5" : "#111"
                  }
                },
                InputLabelProps: {
                  sx: {
                    color: o ? "#aaa" : "#555"
                  }
                },
                sx: {
                  mt: 1
                }
              })
            }),
            i.jsxs(fo, {
              children: [
                i.jsx(ke, {
                  onClick: () => {
                    p(false), c(null);
                  },
                  sx: {
                    color: "#888"
                  },
                  children: "Cancel"
                }),
                i.jsx(ke, {
                  onClick: $,
                  disabled: !f.trim() || v,
                  variant: "contained",
                  color: "error",
                  size: "small",
                  children: "Send"
                })
              ]
            })
          ]
        })
      ]
    });
  }, { useState: Os } = await I("react"), av = le.div`
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
`, eo = le.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 1rem;
  border-bottom: 1px solid ${({ isDark: e }) => e ? "#2a2a2a" : "#eee"};
`, to = le(fe)`
  font-size: 0.85rem;
  font-weight: 500;
`, kr = le(fe)`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b71c1c;
  padding: 0.5rem 1rem 0.15rem;
`, Io = le(ke)`
  min-width: 80px;
  font-size: 0.75rem;
`, sv = [
    {
      key: "godMode",
      label: "God Mode",
      perm: "godmode"
    },
    {
      key: "invisible",
      label: "Invisible",
      perm: "invisible"
    },
    {
      key: "stamina",
      label: "Unlimited Stamina",
      perm: "stamina"
    },
    {
      key: "noRagdoll",
      label: "No Ragdoll",
      perm: "noragdoll"
    }
  ], iv = ({ permissions: e, selfStatus: t, setSelfStatus: o, goBack: n, isDark: r }) => {
    const a = e.player_options || [], [s, l] = Os(0), [c, d] = Os(false), p = async (v) => {
      const m = !t[v];
      d(true);
      try {
        const g = await ye("npwd_admin:toggleSelf", {
          key: v,
          value: m
        }, {
          status: "ok",
          state: {
            ...t,
            [v]: m
          }
        });
        g.status === "ok" && g.state && o(g.state);
      } finally {
        d(false);
      }
    }, f = async (v) => {
      d(true);
      try {
        await ye("npwd_admin:selfAction", {
          action: v
        }, {
          status: "ok"
        });
      } finally {
        d(false);
      }
    }, h = async () => {
      d(true);
      try {
        await ye("npwd_admin:setWanted", {
          level: s
        }, {
          status: "ok"
        });
      } finally {
        d(false);
      }
    };
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(wt, {
          title: "Player Options",
          onBack: n,
          isDark: r
        }),
        i.jsxs(av, {
          children: [
            i.jsx(kr, {
              children: "Toggles"
            }),
            sv.map(({ key: v, label: m, perm: g }) => {
              const C = a.includes(g);
              return i.jsxs(eo, {
                isDark: r,
                children: [
                  i.jsx(to, {
                    style: {
                      opacity: C ? 1 : 0.4
                    },
                    children: m
                  }),
                  i.jsx(go, {
                    checked: t[v],
                    onChange: () => C && p(v),
                    disabled: !C || c,
                    size: "small",
                    sx: {
                      "& .MuiSwitch-thumb": {
                        background: t[v] ? "#b71c1c" : void 0
                      }
                    }
                  })
                ]
              }, v);
            }),
            i.jsx(Ot, {
              sx: {
                my: 0.5,
                borderColor: "#2a2a2a"
              }
            }),
            i.jsx(kr, {
              children: "Actions"
            }),
            a.includes("heal") && i.jsxs(i.Fragment, {
              children: [
                i.jsxs(eo, {
                  isDark: r,
                  children: [
                    i.jsx(to, {
                      children: "Heal & Full Armor"
                    }),
                    i.jsx(Io, {
                      variant: "outlined",
                      color: "error",
                      size: "small",
                      disabled: c,
                      onClick: () => f("heal"),
                      children: "Apply"
                    })
                  ]
                }),
                i.jsxs(eo, {
                  isDark: r,
                  children: [
                    i.jsx(to, {
                      children: "Full Armor"
                    }),
                    i.jsx(Io, {
                      variant: "outlined",
                      color: "error",
                      size: "small",
                      disabled: c,
                      onClick: () => f("armor"),
                      children: "Apply"
                    })
                  ]
                }),
                i.jsxs(eo, {
                  isDark: r,
                  children: [
                    i.jsx(to, {
                      children: "Clear Blood / Wetness"
                    }),
                    i.jsx(Io, {
                      variant: "outlined",
                      color: "error",
                      size: "small",
                      disabled: c,
                      onClick: () => f("clearblood"),
                      children: "Clear"
                    })
                  ]
                })
              ]
            }),
            a.includes("wanted") && i.jsxs(i.Fragment, {
              children: [
                i.jsx(Ot, {
                  sx: {
                    my: 0.5,
                    borderColor: "#2a2a2a"
                  }
                }),
                i.jsx(kr, {
                  children: "Wanted Level"
                }),
                i.jsx("div", {
                  style: {
                    padding: "0.5rem 1.25rem 0.25rem"
                  },
                  children: i.jsx(Dt, {
                    value: s,
                    onChange: (v, m) => l(m),
                    min: 0,
                    max: 5,
                    step: 1,
                    marks: true,
                    valueLabelDisplay: "auto",
                    sx: {
                      color: "#b71c1c"
                    }
                  })
                }),
                i.jsxs(eo, {
                  isDark: r,
                  children: [
                    i.jsxs(to, {
                      children: [
                        "Set Wanted Level (",
                        s,
                        " \u2605)"
                      ]
                    }),
                    i.jsx(Io, {
                      variant: "outlined",
                      color: "error",
                      size: "small",
                      disabled: c,
                      onClick: h,
                      children: "Set"
                    })
                  ]
                }),
                i.jsxs(eo, {
                  isDark: r,
                  children: [
                    i.jsx(to, {
                      children: "Clear Wanted"
                    }),
                    i.jsx(Io, {
                      variant: "outlined",
                      color: "error",
                      size: "small",
                      disabled: c,
                      onClick: () => f("clearwanted"),
                      children: "Clear"
                    })
                  ]
                })
              ]
            })
          ]
        })
      ]
    });
  }, { useState: ot, useEffect: lv, useCallback: cv } = await I("react"), dv = le.div`
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
`, St = le.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 1rem;
  border-bottom: 1px solid ${({ isDark: e }) => e ? "#2a2a2a" : "#eee"};
`, wr = le(fe)`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b71c1c;
  padding: 0.5rem 1rem 0.15rem;
`, Rt = le(fe)`
  font-size: 0.85rem;
  font-weight: 500;
`, _t = le(ke)`
  min-width: 72px;
  font-size: 0.75rem;
`, As = {
    Emergency: [
      "police",
      "police2",
      "police3",
      "police4",
      "ambulance",
      "firetruk",
      "fbi",
      "fbi2",
      "sheriff"
    ],
    Sports: [
      "adder",
      "zentorno",
      "t20",
      "osiris",
      "reaper",
      "turismor",
      "entityxf",
      "vacca",
      "cheetah",
      "voltic"
    ],
    Muscle: [
      "dominator",
      "dominator2",
      "gauntlet",
      "sabregt",
      "vigero",
      "blade",
      "buccaneer",
      "dukes"
    ],
    Sedans: [
      "buffalo",
      "buffalo2",
      "buffalo3",
      "emperor",
      "ingot",
      "premier",
      "schafter2",
      "tailgater"
    ],
    SUV: [
      "baller",
      "baller2",
      "cavalcade",
      "cavalcade2",
      "huntley",
      "granger",
      "patriot",
      "rancherxl"
    ],
    Motorcycles: [
      "bati",
      "bati2",
      "akuma",
      "gargoyle",
      "hexer",
      "sanchez",
      "sovereign",
      "vindicator"
    ],
    Military: [
      "rhino",
      "lazer",
      "hydra",
      "barracks",
      "insurgent",
      "mesa3",
      "technical",
      "valkyrie"
    ],
    Utility: [
      "trash",
      "bulldozer",
      "forklift",
      "tractor",
      "mower",
      "handler",
      "rigger"
    ]
  };
  Array.from({
    length: 160
  }, (e, t) => t);
  let uv, Pr, pv, fv, mv, zt, hv, gv, bv, Er, vv, xv, Ns, yv, oo, Cv, Sv, Rv, Ls, zs, Fs, $v, Bs, Ws, kv, Ds, wv, Vs, Pv, Ev, ln, Iv, Us, Tv, Ir, Hs, Gs, Ks, Mv, _v, jv, Ov, cn, Tr, Av, Nv, Lv, Mr;
  uv = ({ permissions: e, selfStatus: t, setSelfStatus: o, goBack: n, isDark: r }) => {
    var _a2;
    const a = e.vehicle_options || [], [s, l] = ot(""), [c, d] = ot("Sports"), [p, f] = ot({
      inVehicle: false
    }), [h, v] = ot(false), [m, g] = ot(false), [C, y] = ot(0), [$, b] = ot(0), [x, S] = ot(false), [R, k] = ot(255), [z, j] = ot(0), [O, F] = ot(120), [N, T] = ot(""), M = cv(async () => {
      const H = await ye("npwd_admin:getVehicleInfo", {}, {
        status: "ok",
        data: {
          inVehicle: true,
          model: "ADDER",
          liveryCount: 3,
          extras: [
            {
              id: 1,
              enabled: true
            },
            {
              id: 2,
              enabled: false
            }
          ],
          plate: "ADMIN00"
        }
      });
      H.status === "ok" && f(H.data || {
        inVehicle: false
      });
    }, []);
    lv(() => {
      M();
    }, [
      M
    ]);
    const P = async (H) => {
      if (H.trim()) {
        v(true);
        try {
          await ye("npwd_admin:spawnVehicle", {
            model: H.trim().toLowerCase()
          }, {
            status: "ok"
          }), setTimeout(M, 1500);
        } finally {
          v(false);
        }
      }
    }, L = async (H, V) => {
      v(true);
      try {
        await ye("npwd_admin:vehicleAction", {
          action: H,
          ...V
        }, {
          status: "ok"
        }), [
          "repair",
          "clean",
          "plate"
        ].includes(H) && setTimeout(M, 500);
      } finally {
        v(false);
      }
    }, A = async () => {
      const H = !t.vehGodMode, V = await ye("npwd_admin:toggleSelf", {
        key: "vehGodMode",
        value: H
      }, {
        status: "ok",
        state: {
          ...t,
          vehGodMode: H
        }
      });
      V.status === "ok" && V.state && o(V.state);
    }, _ = () => {
      L("color", {
        primary: C,
        secondary: $
      }), g(false);
    }, U = () => {
      L("neon", {
        r: R,
        g: z,
        b: O
      }), S(false);
    }, Q = a.includes("spawn"), be = a.includes("repair"), ve = a.includes("godmode"), ce = a.includes("mods"), Y = a.includes("delete");
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(wt, {
          title: "Vehicle Options",
          onBack: n,
          isDark: r
        }),
        i.jsxs(dv, {
          children: [
            Q && i.jsxs(i.Fragment, {
              children: [
                i.jsx(wr, {
                  children: "Spawn Vehicle"
                }),
                i.jsxs("div", {
                  style: {
                    padding: "0.5rem 1rem 0.25rem"
                  },
                  children: [
                    i.jsxs(Ui, {
                      fullWidth: true,
                      size: "small",
                      sx: {
                        mb: 1
                      },
                      children: [
                        i.jsx(Gi, {
                          sx: {
                            color: r ? "#aaa" : "#555"
                          },
                          children: "Category"
                        }),
                        i.jsx(fa, {
                          value: c,
                          label: "Category",
                          onChange: (H) => d(H.target.value),
                          sx: {
                            color: r ? "#f5f5f5" : "#111"
                          },
                          children: Object.keys(As).map((H) => i.jsx(Cg, {
                            value: H,
                            children: H
                          }, H))
                        })
                      ]
                    }),
                    i.jsx("div", {
                      style: {
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.3rem",
                        marginBottom: "0.5rem"
                      },
                      children: (_a2 = As[c]) == null ? void 0 : _a2.map((H) => i.jsx(hn, {
                        label: H,
                        size: "small",
                        onClick: () => P(H),
                        disabled: h,
                        sx: {
                          cursor: "pointer",
                          fontSize: "0.7rem",
                          background: r ? "#2a2a2a" : "#e0e0e0",
                          color: r ? "#f5f5f5" : "#111",
                          "&:hover": {
                            background: "#b71c1c",
                            color: "#fff"
                          }
                        }
                      }, H))
                    }),
                    i.jsxs("div", {
                      style: {
                        display: "flex",
                        gap: "0.5rem"
                      },
                      children: [
                        i.jsx(bo, {
                          size: "small",
                          fullWidth: true,
                          label: "Model name",
                          value: s,
                          onChange: (H) => l(H.target.value),
                          onKeyDown: (H) => {
                            H.key === "Enter" && P(s);
                          },
                          placeholder: "e.g. adder",
                          InputProps: {
                            sx: {
                              color: r ? "#f5f5f5" : "#111"
                            }
                          },
                          InputLabelProps: {
                            sx: {
                              color: r ? "#aaa" : "#555"
                            }
                          }
                        }),
                        i.jsx(ke, {
                          variant: "contained",
                          color: "error",
                          size: "small",
                          disabled: !s.trim() || h,
                          onClick: () => P(s),
                          sx: {
                            whiteSpace: "nowrap"
                          },
                          children: "Spawn"
                        })
                      ]
                    })
                  ]
                })
              ]
            }),
            (be || ve || ce || Y) && i.jsxs(i.Fragment, {
              children: [
                i.jsx(Ot, {
                  sx: {
                    my: 0.5,
                    borderColor: r ? "#2a2a2a" : "#eee"
                  }
                }),
                i.jsxs(wr, {
                  children: [
                    "Current Vehicle ",
                    p.inVehicle ? `(${p.model || "?"})` : "(not in vehicle)"
                  ]
                }),
                ve && i.jsxs(St, {
                  isDark: r,
                  children: [
                    i.jsx(Rt, {
                      children: "Vehicle God Mode"
                    }),
                    i.jsx(go, {
                      checked: t.vehGodMode,
                      onChange: A,
                      size: "small",
                      disabled: h,
                      sx: {
                        "& .MuiSwitch-thumb": {
                          background: t.vehGodMode ? "#b71c1c" : void 0
                        }
                      }
                    })
                  ]
                }),
                be && i.jsxs(i.Fragment, {
                  children: [
                    i.jsxs(St, {
                      isDark: r,
                      children: [
                        i.jsx(Rt, {
                          children: "Repair Vehicle"
                        }),
                        i.jsx(_t, {
                          variant: "outlined",
                          color: "error",
                          size: "small",
                          disabled: h || !p.inVehicle,
                          onClick: () => L("repair"),
                          children: "Repair"
                        })
                      ]
                    }),
                    i.jsxs(St, {
                      isDark: r,
                      children: [
                        i.jsx(Rt, {
                          children: "Clean Vehicle"
                        }),
                        i.jsx(_t, {
                          variant: "outlined",
                          color: "error",
                          size: "small",
                          disabled: h || !p.inVehicle,
                          onClick: () => L("clean"),
                          children: "Clean"
                        })
                      ]
                    }),
                    i.jsxs(St, {
                      isDark: r,
                      children: [
                        i.jsx(Rt, {
                          children: "Flip Upright"
                        }),
                        i.jsx(_t, {
                          variant: "outlined",
                          color: "error",
                          size: "small",
                          disabled: h || !p.inVehicle,
                          onClick: () => L("flip"),
                          children: "Flip"
                        })
                      ]
                    })
                  ]
                }),
                ce && i.jsxs(i.Fragment, {
                  children: [
                    i.jsxs(St, {
                      isDark: r,
                      children: [
                        i.jsx(Rt, {
                          children: "Custom Colors"
                        }),
                        i.jsx(_t, {
                          variant: "outlined",
                          color: "error",
                          size: "small",
                          disabled: h || !p.inVehicle,
                          onClick: () => g(true),
                          children: "Colors"
                        })
                      ]
                    }),
                    p.liveryCount && p.liveryCount > 0 ? i.jsxs(St, {
                      isDark: r,
                      children: [
                        i.jsxs(Rt, {
                          children: [
                            "Livery (0\u2013",
                            p.liveryCount - 1,
                            ")"
                          ]
                        }),
                        i.jsx("div", {
                          style: {
                            display: "flex",
                            gap: "0.25rem"
                          },
                          children: Array.from({
                            length: Math.min(p.liveryCount, 8)
                          }, (H, V) => i.jsx(hn, {
                            label: V,
                            size: "small",
                            disabled: h,
                            onClick: () => L("livery", {
                              livery: V
                            }),
                            sx: {
                              cursor: "pointer",
                              fontSize: "0.65rem",
                              minWidth: 28,
                              background: r ? "#2a2a2a" : "#e0e0e0",
                              color: r ? "#f5f5f5" : "#111",
                              "&:hover": {
                                background: "#b71c1c",
                                color: "#fff"
                              }
                            }
                          }, V))
                        })
                      ]
                    }) : null,
                    i.jsxs(St, {
                      isDark: r,
                      children: [
                        i.jsx(Rt, {
                          children: "Neon Lights"
                        }),
                        i.jsxs("div", {
                          style: {
                            display: "flex",
                            gap: "0.25rem"
                          },
                          children: [
                            i.jsx(_t, {
                              variant: "outlined",
                              color: "error",
                              size: "small",
                              disabled: h || !p.inVehicle,
                              onClick: () => S(true),
                              children: "Set"
                            }),
                            i.jsx(_t, {
                              variant: "outlined",
                              size: "small",
                              disabled: h || !p.inVehicle,
                              onClick: () => L("neon_off"),
                              sx: {
                                color: "#888"
                              },
                              children: "Off"
                            })
                          ]
                        })
                      ]
                    }),
                    i.jsxs(St, {
                      isDark: r,
                      children: [
                        i.jsx(Rt, {
                          children: "License Plate"
                        }),
                        i.jsxs("div", {
                          style: {
                            display: "flex",
                            gap: "0.25rem",
                            alignItems: "center"
                          },
                          children: [
                            i.jsx(bo, {
                              size: "small",
                              value: N,
                              onChange: (H) => T(H.target.value.slice(0, 8).toUpperCase()),
                              placeholder: p.plate || "PLATE",
                              inputProps: {
                                maxLength: 8,
                                style: {
                                  width: 72,
                                  fontSize: "0.75rem",
                                  color: r ? "#f5f5f5" : "#111"
                                }
                              }
                            }),
                            i.jsx(_t, {
                              variant: "outlined",
                              color: "error",
                              size: "small",
                              disabled: h || !p.inVehicle || !N.trim(),
                              onClick: () => L("plate", {
                                plate: N
                              }),
                              children: "Set"
                            })
                          ]
                        })
                      ]
                    })
                  ]
                }),
                p.extras && p.extras.length > 0 && ce && i.jsxs(i.Fragment, {
                  children: [
                    i.jsx(wr, {
                      children: "Extras"
                    }),
                    i.jsx("div", {
                      style: {
                        padding: "0.25rem 1rem 0.5rem",
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.3rem"
                      },
                      children: p.extras.map((H) => i.jsx(hn, {
                        label: `Extra ${H.id}${H.enabled ? " \u2713" : ""}`,
                        size: "small",
                        disabled: h,
                        onClick: () => L("extra", {
                          extra: H.id
                        }),
                        sx: {
                          cursor: "pointer",
                          fontSize: "0.7rem",
                          background: H.enabled ? "#b71c1c" : r ? "#2a2a2a" : "#e0e0e0",
                          color: H.enabled ? "#fff" : r ? "#f5f5f5" : "#111"
                        }
                      }, H.id))
                    })
                  ]
                }),
                Y && i.jsxs(St, {
                  isDark: r,
                  children: [
                    i.jsx(Rt, {
                      children: "Delete Vehicle"
                    }),
                    i.jsx(_t, {
                      variant: "contained",
                      color: "error",
                      size: "small",
                      disabled: h || !p.inVehicle,
                      onClick: () => L("delete"),
                      children: "Delete"
                    })
                  ]
                })
              ]
            })
          ]
        }),
        i.jsxs(po, {
          open: m,
          onClose: () => g(false),
          PaperProps: {
            sx: {
              background: r ? "#1e1e1e" : "#fff",
              color: r ? "#f5f5f5" : "#111",
              minWidth: 280
            }
          },
          children: [
            i.jsx(ho, {
              sx: {
                fontSize: "0.9rem",
                fontWeight: 700
              },
              children: "Vehicle Colors"
            }),
            i.jsxs(mo, {
              children: [
                i.jsx(fe, {
                  variant: "caption",
                  sx: {
                    color: "#aaa"
                  },
                  children: "Primary color (0\u2013159)"
                }),
                i.jsx(Dt, {
                  value: C,
                  onChange: (H, V) => y(V),
                  min: 0,
                  max: 159,
                  valueLabelDisplay: "auto",
                  sx: {
                    color: "#b71c1c",
                    mb: 1
                  }
                }),
                i.jsx(fe, {
                  variant: "caption",
                  sx: {
                    color: "#aaa"
                  },
                  children: "Secondary color (0\u2013159)"
                }),
                i.jsx(Dt, {
                  value: $,
                  onChange: (H, V) => b(V),
                  min: 0,
                  max: 159,
                  valueLabelDisplay: "auto",
                  sx: {
                    color: "#b71c1c"
                  }
                })
              ]
            }),
            i.jsxs(fo, {
              children: [
                i.jsx(ke, {
                  onClick: () => g(false),
                  sx: {
                    color: "#888"
                  },
                  children: "Cancel"
                }),
                i.jsx(ke, {
                  onClick: _,
                  variant: "contained",
                  color: "error",
                  size: "small",
                  children: "Apply"
                })
              ]
            })
          ]
        }),
        i.jsxs(po, {
          open: x,
          onClose: () => S(false),
          PaperProps: {
            sx: {
              background: r ? "#1e1e1e" : "#fff",
              color: r ? "#f5f5f5" : "#111",
              minWidth: 280
            }
          },
          children: [
            i.jsx(ho, {
              sx: {
                fontSize: "0.9rem",
                fontWeight: 700
              },
              children: "Neon Color (RGB)"
            }),
            i.jsxs(mo, {
              children: [
                i.jsxs("div", {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    marginBottom: "1rem"
                  },
                  children: [
                    i.jsx("div", {
                      style: {
                        width: 36,
                        height: 36,
                        borderRadius: 6,
                        background: `rgb(${R},${z},${O})`,
                        border: "1px solid #444"
                      }
                    }),
                    i.jsx(fe, {
                      variant: "caption",
                      sx: {
                        color: "#aaa"
                      },
                      children: "Preview"
                    })
                  ]
                }),
                [
                  [
                    "R",
                    R,
                    k
                  ],
                  [
                    "G",
                    z,
                    j
                  ],
                  [
                    "B",
                    O,
                    F
                  ]
                ].map(([H, V, de]) => i.jsxs("div", {
                  style: {
                    marginBottom: "0.5rem"
                  },
                  children: [
                    i.jsx(fe, {
                      variant: "caption",
                      sx: {
                        color: "#aaa"
                      },
                      children: H
                    }),
                    i.jsx(Dt, {
                      value: V,
                      onChange: (he, me) => de(me),
                      min: 0,
                      max: 255,
                      valueLabelDisplay: "auto",
                      sx: {
                        color: "#b71c1c"
                      }
                    })
                  ]
                }, H))
              ]
            }),
            i.jsxs(fo, {
              children: [
                i.jsx(ke, {
                  onClick: () => S(false),
                  sx: {
                    color: "#888"
                  },
                  children: "Cancel"
                }),
                i.jsx(ke, {
                  onClick: U,
                  variant: "contained",
                  color: "error",
                  size: "small",
                  children: "Apply"
                })
              ]
            })
          ]
        })
      ]
    });
  };
  ({ useState: Pr } = await I("react"));
  pv = {
    Pistols: [
      {
        name: "Pistol",
        hash: "WEAPON_PISTOL"
      },
      {
        name: "Pistol MkII",
        hash: "WEAPON_PISTOL_MK2"
      },
      {
        name: "Combat Pistol",
        hash: "WEAPON_COMBATPISTOL"
      },
      {
        name: "Heavy Pistol",
        hash: "WEAPON_HEAVYPISTOL"
      },
      {
        name: "Vintage Pistol",
        hash: "WEAPON_VINTAGEPISTOL"
      },
      {
        name: "SNS Pistol",
        hash: "WEAPON_SNSPISTOL"
      },
      {
        name: "Pistol .50",
        hash: "WEAPON_PISTOL50"
      }
    ],
    SMGs: [
      {
        name: "Micro SMG",
        hash: "WEAPON_MICROSMG"
      },
      {
        name: "SMG",
        hash: "WEAPON_SMG"
      },
      {
        name: "SMG MkII",
        hash: "WEAPON_SMG_MK2"
      },
      {
        name: "Assault SMG",
        hash: "WEAPON_ASSAULTSMG"
      },
      {
        name: "Combat PDW",
        hash: "WEAPON_COMBATPDW"
      },
      {
        name: "Machine Pistol",
        hash: "WEAPON_MACHINEPISTOL"
      }
    ],
    Rifles: [
      {
        name: "Assault Rifle",
        hash: "WEAPON_ASSAULTRIFLE"
      },
      {
        name: "Assault Rifle MkII",
        hash: "WEAPON_ASSAULTRIFLE_MK2"
      },
      {
        name: "Carbine Rifle",
        hash: "WEAPON_CARBINERIFLE"
      },
      {
        name: "Carbine Rifle MkII",
        hash: "WEAPON_CARBINERIFLE_MK2"
      },
      {
        name: "Advanced Rifle",
        hash: "WEAPON_ADVANCEDRIFLE"
      },
      {
        name: "Special Carbine",
        hash: "WEAPON_SPECIALCARBINE"
      },
      {
        name: "Bullpup Rifle",
        hash: "WEAPON_BULLPUPRIFLE"
      },
      {
        name: "Compact Rifle",
        hash: "WEAPON_COMPACTRIFLE"
      }
    ],
    Shotguns: [
      {
        name: "Pump Shotgun",
        hash: "WEAPON_PUMPSHOTGUN"
      },
      {
        name: "Pump Shotgun MkII",
        hash: "WEAPON_PUMPSHOTGUN_MK2"
      },
      {
        name: "Sawed-Off Shotgun",
        hash: "WEAPON_SAWNOFFSHOTGUN"
      },
      {
        name: "Assault Shotgun",
        hash: "WEAPON_ASSAULTSHOTGUN"
      },
      {
        name: "Bullpup Shotgun",
        hash: "WEAPON_BULLPUPSHOTGUN"
      },
      {
        name: "Heavy Shotgun",
        hash: "WEAPON_HEAVYSHOTGUN"
      }
    ],
    Snipers: [
      {
        name: "Sniper Rifle",
        hash: "WEAPON_SNIPERRIFLE"
      },
      {
        name: "Heavy Sniper",
        hash: "WEAPON_HEAVYSNIPER"
      },
      {
        name: "Heavy Sniper MkII",
        hash: "WEAPON_HEAVYSNIPER_MK2"
      },
      {
        name: "Marksman Rifle",
        hash: "WEAPON_MARKSMANRIFLE"
      }
    ],
    Heavy: [
      {
        name: "RPG",
        hash: "WEAPON_RPG"
      },
      {
        name: "Grenade Launcher",
        hash: "WEAPON_GRENADELAUNCHER"
      },
      {
        name: "Minigun",
        hash: "WEAPON_MINIGUN"
      },
      {
        name: "Compact Grenade Launcher",
        hash: "WEAPON_COMPACTLAUNCHER"
      },
      {
        name: "Railgun",
        hash: "WEAPON_RAILGUN"
      }
    ],
    Throwables: [
      {
        name: "Grenade",
        hash: "WEAPON_GRENADE"
      },
      {
        name: "Sticky Bomb",
        hash: "WEAPON_STICKYBOMB"
      },
      {
        name: "Proximity Mine",
        hash: "WEAPON_PROXMINE"
      },
      {
        name: "Smoke Grenade",
        hash: "WEAPON_SMOKEGRENADE"
      },
      {
        name: "Molotov",
        hash: "WEAPON_MOLOTOV"
      },
      {
        name: "Flare",
        hash: "WEAPON_FLARE"
      }
    ],
    Melee: [
      {
        name: "Knife",
        hash: "WEAPON_KNIFE"
      },
      {
        name: "Crowbar",
        hash: "WEAPON_CROWBAR"
      },
      {
        name: "Nightstick",
        hash: "WEAPON_NIGHTSTICK"
      },
      {
        name: "Baseball Bat",
        hash: "WEAPON_BASEBALLBAT"
      },
      {
        name: "Hammer",
        hash: "WEAPON_HAMMER"
      },
      {
        name: "Switchblade",
        hash: "WEAPON_SWITCHBLADE"
      },
      {
        name: "Machete",
        hash: "WEAPON_MACHETE"
      }
    ]
  };
  fv = le.div`
  flex: 1;
  overflow-y: auto;
`;
  mv = ({ permissions: e, goBack: t, isDark: o }) => {
    const n = e.weapon_options || [], [r, a] = Pr(false), [s, l] = Pr(null), [c, d] = Pr(250), p = n.includes("give"), f = n.includes("remove"), h = n.includes("ammo"), v = async (y) => {
      a(true);
      try {
        await ye("npwd_admin:giveWeapon", {
          weapon: y,
          ammo: 250
        }, {
          status: "ok"
        });
      } finally {
        a(false);
      }
    }, m = async (y) => {
      a(true);
      try {
        await ye("npwd_admin:removeWeapon", {
          weapon: y
        }, {
          status: "ok"
        });
      } finally {
        a(false);
      }
    }, g = async () => {
      a(true);
      try {
        await ye("npwd_admin:removeAllWeapons", {}, {
          status: "ok"
        });
      } finally {
        a(false);
      }
    }, C = async () => {
      if (s) {
        a(true);
        try {
          await ye("npwd_admin:setAmmo", {
            weapon: s,
            ammo: c,
            clip: 30
          }, {
            status: "ok"
          });
        } finally {
          a(false), l(null);
        }
      }
    };
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(wt, {
          title: "Weapon Options",
          onBack: t,
          isDark: o
        }),
        i.jsxs(fv, {
          children: [
            f && i.jsx("div", {
              style: {
                padding: "0.5rem 1rem 0.25rem"
              },
              children: i.jsx(ke, {
                fullWidth: true,
                variant: "contained",
                color: "error",
                size: "small",
                disabled: r,
                onClick: g,
                sx: {
                  mb: 0.5
                },
                children: "Remove All Weapons"
              })
            }),
            Object.entries(pv).map(([y, $]) => i.jsxs(tp, {
              disableGutters: true,
              sx: {
                background: o ? "#1a1a1a" : "#f5f5f5",
                color: o ? "#f5f5f5" : "#111",
                "&::before": {
                  display: "none"
                },
                borderBottom: `1px solid ${o ? "#2a2a2a" : "#ddd"}`
              },
              children: [
                i.jsx(Ep, {
                  expandIcon: i.jsx(Lb, {
                    sx: {
                      color: o ? "#aaa" : "#555",
                      fontSize: "1rem"
                    }
                  }),
                  sx: {
                    minHeight: "40px",
                    "& .MuiAccordionSummary-content": {
                      my: "6px"
                    }
                  },
                  children: i.jsx(fe, {
                    sx: {
                      fontSize: "0.85rem",
                      fontWeight: 600
                    },
                    children: y
                  })
                }),
                i.jsx(ip, {
                  sx: {
                    pt: 0,
                    pb: 0.5,
                    px: 1
                  },
                  children: $.map((b) => i.jsxs("div", {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0.2rem 0",
                      borderBottom: `1px solid ${o ? "#2a2a2a" : "#eee"}`
                    },
                    children: [
                      i.jsx(fe, {
                        sx: {
                          fontSize: "0.78rem"
                        },
                        children: b.name
                      }),
                      i.jsxs("div", {
                        style: {
                          display: "flex",
                          gap: "0.2rem"
                        },
                        children: [
                          p && i.jsx(ke, {
                            size: "small",
                            variant: "outlined",
                            color: "error",
                            disabled: r,
                            onClick: () => v(b.hash),
                            sx: {
                              minWidth: 40,
                              fontSize: "0.65rem",
                              px: 0.75
                            },
                            children: "Give"
                          }),
                          h && i.jsx(ke, {
                            size: "small",
                            variant: "outlined",
                            disabled: r,
                            onClick: () => l(b.hash),
                            sx: {
                              minWidth: 40,
                              fontSize: "0.65rem",
                              px: 0.75,
                              color: "#888"
                            },
                            children: "Ammo"
                          }),
                          f && i.jsx(ke, {
                            size: "small",
                            disabled: r,
                            onClick: () => m(b.hash),
                            sx: {
                              minWidth: 40,
                              fontSize: "0.65rem",
                              px: 0.75,
                              color: "#555"
                            },
                            children: "\u2715"
                          })
                        ]
                      })
                    ]
                  }, b.hash))
                })
              ]
            }, y))
          ]
        }),
        i.jsxs(po, {
          open: !!s,
          onClose: () => l(null),
          PaperProps: {
            sx: {
              background: o ? "#1e1e1e" : "#fff",
              color: o ? "#f5f5f5" : "#111",
              minWidth: 260
            }
          },
          children: [
            i.jsx(ho, {
              sx: {
                fontSize: "0.9rem",
                fontWeight: 700
              },
              children: "Set Ammo"
            }),
            i.jsxs(mo, {
              children: [
                i.jsx(fe, {
                  variant: "caption",
                  sx: {
                    color: "#aaa",
                    display: "block",
                    mb: 1
                  },
                  children: s
                }),
                i.jsx(Dt, {
                  value: c,
                  onChange: (y, $) => d($),
                  min: 0,
                  max: 9999,
                  step: 50,
                  valueLabelDisplay: "auto",
                  sx: {
                    color: "#b71c1c"
                  }
                })
              ]
            }),
            i.jsxs(fo, {
              children: [
                i.jsx(ke, {
                  onClick: () => l(null),
                  sx: {
                    color: "#888"
                  },
                  children: "Cancel"
                }),
                i.jsx(ke, {
                  onClick: C,
                  variant: "contained",
                  color: "error",
                  size: "small",
                  children: "Set"
                })
              ]
            })
          ]
        })
      ]
    });
  };
  ({ useState: zt, useEffect: hv, useCallback: gv } = await I("react"));
  bv = le.div`
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
`;
  Er = le(fe)`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b71c1c;
  padding: 0.5rem 1rem 0.15rem;
`;
  vv = le.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 1rem;
  border-bottom: 1px solid ${({ isDark: e }) => e ? "#2a2a2a" : "#eee"};
`;
  xv = le(fe)`
  font-size: 0.85rem;
  font-weight: 500;
`;
  Ns = [
    {
      id: "1",
      name: "Police HQ",
      x: 441.3,
      y: -982.2,
      z: 30.6,
      heading: 0
    }
  ];
  yv = ({ permissions: e, goBack: t, isDark: o }) => {
    const n = e.teleport || [], [r, a] = zt(false), [s, l] = zt(""), [c, d] = zt(""), [p, f] = zt(""), [h, v] = zt([]), [m, g] = zt(false), [C, y] = zt(""), $ = gv(async () => {
      const j = await ye("npwd_admin:getSavedLocations", {}, {
        status: "ok",
        data: Ns
      });
      j.status === "ok" && v(j.data || []);
    }, []);
    hv(() => {
      n.includes("saved") && $();
    }, [
      n,
      $
    ]);
    const b = async () => {
      a(true);
      try {
        await ye("npwd_admin:teleportWaypoint", {}, {
          status: "ok"
        });
      } finally {
        a(false);
      }
    }, x = async () => {
      a(true);
      try {
        await ye("npwd_admin:teleportCoords", {
          x: s,
          y: c,
          z: p
        }, {
          status: "ok"
        });
      } finally {
        a(false);
      }
    }, S = async (j) => {
      a(true);
      try {
        await ye("npwd_admin:teleportSaved", j, {
          status: "ok"
        });
      } finally {
        a(false);
      }
    }, R = async () => {
      a(true);
      try {
        const j = await ye("npwd_admin:saveLocation", {
          name: C.trim() || "Location"
        }, {
          status: "ok",
          data: Ns
        });
        j.status === "ok" && v(j.data || []);
      } finally {
        a(false), g(false), y("");
      }
    }, k = async (j) => {
      const O = await ye("npwd_admin:deleteLocation", {
        id: j
      }, {
        status: "ok",
        data: []
      });
      O.status === "ok" && v(O.data || []);
    }, z = s.trim() !== "" && c.trim() !== "" && p.trim() !== "";
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(wt, {
          title: "Teleport",
          onBack: t,
          isDark: o
        }),
        i.jsxs(bv, {
          children: [
            n.includes("waypoint") && i.jsxs(i.Fragment, {
              children: [
                i.jsx(Er, {
                  children: "Waypoint"
                }),
                i.jsxs(vv, {
                  isDark: o,
                  children: [
                    i.jsx(xv, {
                      children: "Teleport to Waypoint"
                    }),
                    i.jsx(ke, {
                      variant: "outlined",
                      color: "error",
                      size: "small",
                      disabled: r,
                      onClick: b,
                      children: "Go"
                    })
                  ]
                })
              ]
            }),
            n.includes("coords") && i.jsxs(i.Fragment, {
              children: [
                i.jsx(Er, {
                  children: "Coordinates"
                }),
                i.jsxs("div", {
                  style: {
                    padding: "0.5rem 1rem 0.25rem",
                    display: "flex",
                    gap: "0.4rem",
                    flexWrap: "wrap"
                  },
                  children: [
                    [
                      [
                        "X",
                        s,
                        l
                      ],
                      [
                        "Y",
                        c,
                        d
                      ],
                      [
                        "Z",
                        p,
                        f
                      ]
                    ].map(([j, O, F]) => i.jsx(bo, {
                      size: "small",
                      label: j,
                      value: O,
                      onChange: (N) => F(N.target.value),
                      type: "number",
                      sx: {
                        width: "80px"
                      },
                      InputProps: {
                        sx: {
                          color: o ? "#f5f5f5" : "#111",
                          fontSize: "0.8rem"
                        }
                      },
                      InputLabelProps: {
                        sx: {
                          color: o ? "#aaa" : "#555",
                          fontSize: "0.8rem"
                        }
                      }
                    }, j)),
                    i.jsx(ke, {
                      variant: "outlined",
                      color: "error",
                      size: "small",
                      disabled: r || !z,
                      onClick: x,
                      sx: {
                        alignSelf: "center"
                      },
                      children: "Go"
                    })
                  ]
                })
              ]
            }),
            n.includes("saved") && i.jsxs(i.Fragment, {
              children: [
                i.jsx(Er, {
                  children: "Saved Locations"
                }),
                i.jsx("div", {
                  style: {
                    padding: "0.25rem 1rem 0.5rem"
                  },
                  children: i.jsx(ke, {
                    fullWidth: true,
                    variant: "outlined",
                    color: "error",
                    size: "small",
                    disabled: r,
                    onClick: () => g(true),
                    sx: {
                      mb: 0.5
                    },
                    children: "Save Current Location"
                  })
                }),
                h.length === 0 ? i.jsx(fe, {
                  sx: {
                    textAlign: "center",
                    opacity: 0.4,
                    fontSize: "0.8rem",
                    pb: 1
                  },
                  children: "No saved locations"
                }) : i.jsx(la, {
                  dense: true,
                  disablePadding: true,
                  children: h.map((j) => i.jsxs(Gh, {
                    sx: {
                      borderBottom: `1px solid ${o ? "#2a2a2a" : "#eee"}`,
                      pr: 8
                    },
                    children: [
                      i.jsx(Fb, {
                        sx: {
                          color: "#b71c1c",
                          mr: 1,
                          fontSize: "1rem"
                        }
                      }),
                      i.jsx(Ki, {
                        primary: i.jsx(fe, {
                          sx: {
                            fontSize: "0.82rem",
                            fontWeight: 600
                          },
                          children: j.name
                        }),
                        secondary: i.jsxs(fe, {
                          sx: {
                            fontSize: "0.68rem",
                            color: "#888"
                          },
                          children: [
                            j.x.toFixed(1),
                            ", ",
                            j.y.toFixed(1),
                            ", ",
                            j.z.toFixed(1)
                          ]
                        })
                      }),
                      i.jsxs(ca, {
                        children: [
                          i.jsx(ke, {
                            size: "small",
                            variant: "text",
                            color: "error",
                            sx: {
                              minWidth: 36,
                              fontSize: "0.7rem"
                            },
                            disabled: r,
                            onClick: () => S(j),
                            children: "Go"
                          }),
                          i.jsx(na, {
                            size: "small",
                            onClick: () => k(j.id),
                            sx: {
                              color: "#555"
                            },
                            children: i.jsx(Ab, {
                              fontSize: "small"
                            })
                          })
                        ]
                      })
                    ]
                  }, j.id))
                })
              ]
            })
          ]
        }),
        i.jsxs(po, {
          open: m,
          onClose: () => g(false),
          PaperProps: {
            sx: {
              background: o ? "#1e1e1e" : "#fff",
              color: o ? "#f5f5f5" : "#111",
              minWidth: 260
            }
          },
          children: [
            i.jsx(ho, {
              sx: {
                fontSize: "0.9rem",
                fontWeight: 700
              },
              children: "Save Location"
            }),
            i.jsx(mo, {
              children: i.jsx(bo, {
                autoFocus: true,
                fullWidth: true,
                size: "small",
                label: "Name",
                value: C,
                onChange: (j) => y(j.target.value),
                onKeyDown: (j) => {
                  j.key === "Enter" && R();
                },
                InputProps: {
                  sx: {
                    color: o ? "#f5f5f5" : "#111"
                  }
                },
                InputLabelProps: {
                  sx: {
                    color: o ? "#aaa" : "#555"
                  }
                },
                sx: {
                  mt: 1
                }
              })
            }),
            i.jsxs(fo, {
              children: [
                i.jsx(ke, {
                  onClick: () => g(false),
                  sx: {
                    color: "#888"
                  },
                  children: "Cancel"
                }),
                i.jsx(ke, {
                  onClick: R,
                  variant: "contained",
                  color: "error",
                  size: "small",
                  disabled: r,
                  children: "Save"
                })
              ]
            })
          ]
        })
      ]
    });
  };
  ({ useState: oo, useEffect: Cv, useCallback: Sv } = await I("react"));
  Rv = le.div`
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
`;
  Ls = le(fe)`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b71c1c;
  padding: 0.5rem 1rem 0.15rem;
`;
  zs = le.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 1rem;
  border-bottom: 1px solid ${({ isDark: e }) => e ? "#2a2a2a" : "#eee"};
`;
  Fs = le(fe)`
  font-size: 0.85rem;
  font-weight: 500;
`;
  $v = [
    "EXTRASUNNY",
    "CLEAR",
    "CLOUDS",
    "SMOG",
    "FOGGY",
    "OVERCAST",
    "RAIN",
    "THUNDER",
    "CLEARING",
    "NEUTRAL",
    "SNOW",
    "BLIZZARD",
    "SNOWLIGHT",
    "XMAS",
    "HALLOWEEN"
  ];
  Bs = {
    EXTRASUNNY: "\u2600\uFE0F",
    CLEAR: "\u{1F324}",
    CLOUDS: "\u26C5",
    SMOG: "\u{1F32B}",
    FOGGY: "\u{1F32B}",
    OVERCAST: "\u2601\uFE0F",
    RAIN: "\u{1F327}",
    THUNDER: "\u26C8",
    CLEARING: "\u{1F326}",
    NEUTRAL: "\u{1F321}",
    SNOW: "\u2744\uFE0F",
    BLIZZARD: "\u{1F328}",
    SNOWLIGHT: "\u2744\uFE0F",
    XMAS: "\u{1F384}",
    HALLOWEEN: "\u{1F383}"
  };
  Ws = {
    hour: 12,
    minute: 0,
    frozen: false,
    weather: "EXTRASUNNY",
    blackout: false
  };
  kv = ({ permissions: e, goBack: t, isDark: o }) => {
    const n = e.world || [], [r, a] = oo(Ws), [s, l] = oo(12), [c, d] = oo(0), [p, f] = oo(false), [h, v] = oo("EXTRASUNNY"), [m, g] = oo(false), C = Sv(async () => {
      const S = await ye("npwd_admin:getWorldState", {}, {
        status: "ok",
        data: Ws
      });
      S.status === "ok" && S.data && (a(S.data), l(S.data.hour), d(S.data.minute), f(S.data.frozen), v(S.data.weather || "EXTRASUNNY"));
    }, []);
    Cv(() => {
      C();
    }, [
      C
    ]);
    const y = async () => {
      g(true);
      try {
        await ye("npwd_admin:setTime", {
          hour: s,
          minute: c,
          freeze: p
        }, {
          status: "ok"
        });
      } finally {
        g(false);
      }
    }, $ = async (S) => {
      v(S), g(true);
      try {
        await ye("npwd_admin:setWeather", {
          weather: S
        }, {
          status: "ok"
        });
      } finally {
        g(false);
      }
    }, b = async () => {
      const S = !r.blackout;
      a({
        ...r,
        blackout: S
      }), g(true);
      try {
        await ye("npwd_admin:setBlackout", {
          enabled: S
        }, {
          status: "ok"
        });
      } finally {
        g(false);
      }
    }, x = `${String(s).padStart(2, "0")}:${String(c).padStart(2, "0")}`;
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(wt, {
          title: "World",
          onBack: t,
          isDark: o
        }),
        i.jsxs(Rv, {
          children: [
            n.includes("time") && i.jsxs(i.Fragment, {
              children: [
                i.jsxs(Ls, {
                  children: [
                    "Time \u2014 ",
                    x
                  ]
                }),
                i.jsxs("div", {
                  style: {
                    padding: "0.5rem 1.25rem 0.25rem"
                  },
                  children: [
                    i.jsx(fe, {
                      sx: {
                        fontSize: "0.72rem",
                        color: "#aaa",
                        mb: 0.25
                      },
                      children: "Hour (0\u201323)"
                    }),
                    i.jsx(Dt, {
                      value: s,
                      onChange: (S, R) => l(R),
                      min: 0,
                      max: 23,
                      step: 1,
                      marks: true,
                      valueLabelDisplay: "auto",
                      sx: {
                        color: "#b71c1c",
                        mb: 0.5
                      }
                    }),
                    i.jsx(fe, {
                      sx: {
                        fontSize: "0.72rem",
                        color: "#aaa",
                        mb: 0.25
                      },
                      children: "Minute (0\u201359)"
                    }),
                    i.jsx(Dt, {
                      value: c,
                      onChange: (S, R) => d(R),
                      min: 0,
                      max: 59,
                      step: 1,
                      valueLabelDisplay: "auto",
                      sx: {
                        color: "#b71c1c"
                      }
                    })
                  ]
                }),
                n.includes("freeze_time") && i.jsxs(zs, {
                  isDark: o,
                  children: [
                    i.jsx(Fs, {
                      children: "Freeze Time"
                    }),
                    i.jsx(go, {
                      checked: p,
                      onChange: (S) => f(S.target.checked),
                      size: "small",
                      sx: {
                        "& .MuiSwitch-thumb": {
                          background: p ? "#b71c1c" : void 0
                        }
                      }
                    })
                  ]
                }),
                i.jsx("div", {
                  style: {
                    padding: "0.25rem 1rem 0.5rem"
                  },
                  children: i.jsx(ke, {
                    fullWidth: true,
                    variant: "outlined",
                    color: "error",
                    size: "small",
                    disabled: m,
                    onClick: y,
                    children: "Apply Time"
                  })
                }),
                i.jsx("div", {
                  style: {
                    padding: "0.25rem 1rem 0.5rem",
                    display: "flex",
                    gap: "0.4rem",
                    flexWrap: "wrap"
                  },
                  children: [
                    [
                      "Dawn",
                      6,
                      0
                    ],
                    [
                      "Noon",
                      12,
                      0
                    ],
                    [
                      "Sunset",
                      18,
                      0
                    ],
                    [
                      "Night",
                      22,
                      0
                    ],
                    [
                      "Midnight",
                      0,
                      0
                    ]
                  ].map(([S, R, k]) => i.jsx(ke, {
                    size: "small",
                    variant: "text",
                    sx: {
                      fontSize: "0.7rem",
                      color: "#b71c1c",
                      px: 0.75
                    },
                    disabled: m,
                    onClick: () => {
                      l(R), d(k);
                    },
                    children: S
                  }, S))
                })
              ]
            }),
            n.includes("weather") && i.jsxs(i.Fragment, {
              children: [
                i.jsx(Ot, {
                  sx: {
                    my: 0.5,
                    borderColor: o ? "#2a2a2a" : "#eee"
                  }
                }),
                i.jsxs(Ls, {
                  children: [
                    "Weather \u2014 ",
                    Bs[h] || "",
                    " ",
                    h
                  ]
                }),
                i.jsx("div", {
                  style: {
                    padding: "0.25rem 1rem 0.5rem",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.3rem"
                  },
                  children: $v.map((S) => i.jsxs(ke, {
                    size: "small",
                    variant: h === S ? "contained" : "outlined",
                    color: "error",
                    disabled: m,
                    onClick: () => $(S),
                    sx: {
                      fontSize: "0.65rem",
                      px: 0.75,
                      py: 0.25,
                      minWidth: 0
                    },
                    children: [
                      Bs[S] || "",
                      " ",
                      S.toLowerCase()
                    ]
                  }, S))
                })
              ]
            }),
            n.includes("blackout") && i.jsxs(i.Fragment, {
              children: [
                i.jsx(Ot, {
                  sx: {
                    my: 0.5,
                    borderColor: o ? "#2a2a2a" : "#eee"
                  }
                }),
                i.jsxs(zs, {
                  isDark: o,
                  children: [
                    i.jsx(Fs, {
                      children: "Blackout Mode"
                    }),
                    i.jsx(go, {
                      checked: r.blackout,
                      onChange: b,
                      disabled: m,
                      size: "small",
                      sx: {
                        "& .MuiSwitch-thumb": {
                          background: r.blackout ? "#b71c1c" : void 0
                        }
                      }
                    })
                  ]
                })
              ]
            })
          ]
        })
      ]
    });
  };
  ({ useState: Ds } = await I("react"));
  wv = le.div`
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
`;
  Vs = le(fe)`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b71c1c;
  padding: 0.5rem 1rem 0.15rem;
`;
  Pv = [
    "mp_m_freemode_01",
    "mp_f_freemode_01",
    "s_m_y_cop_01",
    "s_f_y_cop_01",
    "a_m_y_business_01",
    "a_f_y_business_01",
    "g_m_y_ballaorig_01",
    "a_m_m_skater_01",
    "csb_chef",
    "ig_chef",
    "u_m_m_prolsec_01",
    "s_m_m_doctor_01",
    "s_f_m_paramedic_01",
    "a_m_y_beachvesp_01",
    "a_f_m_beach_01"
  ];
  Ev = ({ permissions: e, goBack: t, isDark: o }) => {
    const n = e.appearance || [], [r, a] = Ds(""), [s, l] = Ds(false), c = async (d) => {
      const p = d.trim() || r.trim();
      if (p) {
        l(true);
        try {
          await ye("npwd_admin:setPedModel", {
            model: p
          }, {
            status: "ok"
          });
        } finally {
          l(false);
        }
      }
    };
    return n.includes("ped") ? i.jsxs(i.Fragment, {
      children: [
        i.jsx(wt, {
          title: "Appearance",
          onBack: t,
          isDark: o
        }),
        i.jsxs(wv, {
          children: [
            i.jsx(Vs, {
              children: "Ped Model"
            }),
            i.jsxs("div", {
              style: {
                padding: "0.5rem 1rem 0.25rem",
                display: "flex",
                gap: "0.5rem",
                flexWrap: "wrap"
              },
              children: [
                i.jsx(bo, {
                  size: "small",
                  fullWidth: true,
                  label: "Model name",
                  value: r,
                  onChange: (d) => a(d.target.value),
                  onKeyDown: (d) => {
                    d.key === "Enter" && c(r);
                  },
                  placeholder: "e.g. mp_m_freemode_01",
                  InputProps: {
                    sx: {
                      color: o ? "#f5f5f5" : "#111"
                    }
                  },
                  InputLabelProps: {
                    sx: {
                      color: o ? "#aaa" : "#555"
                    }
                  },
                  sx: {
                    mb: 0.5
                  }
                }),
                i.jsx(ke, {
                  fullWidth: true,
                  variant: "contained",
                  color: "error",
                  size: "small",
                  disabled: s || !r.trim(),
                  onClick: () => c(r),
                  children: "Apply Model"
                })
              ]
            }),
            i.jsx(Vs, {
              children: "Quick Select"
            }),
            i.jsx("div", {
              style: {
                padding: "0.25rem 1rem 0.75rem",
                display: "flex",
                flexWrap: "wrap",
                gap: "0.3rem"
              },
              children: Pv.map((d) => i.jsx(hn, {
                label: d,
                size: "small",
                disabled: s,
                onClick: () => c(d),
                sx: {
                  cursor: "pointer",
                  fontSize: "0.65rem",
                  background: o ? "#2a2a2a" : "#e0e0e0",
                  color: o ? "#f5f5f5" : "#111",
                  "&:hover": {
                    background: "#b71c1c",
                    color: "#fff"
                  }
                }
              }, d))
            }),
            i.jsx(fe, {
              sx: {
                fontSize: "0.72rem",
                color: "#888",
                px: 1,
                pb: 1
              },
              children: "Note: Changing to a non-freemode ped removes MP character customisation. Use mp_m_freemode_01 / mp_f_freemode_01 to restore."
            })
          ]
        })
      ]
    }) : i.jsxs(i.Fragment, {
      children: [
        i.jsx(wt, {
          title: "Appearance",
          onBack: t,
          isDark: o
        }),
        i.jsx(fe, {
          sx: {
            textAlign: "center",
            opacity: 0.5,
            mt: 3
          },
          children: "No permission"
        })
      ]
    });
  };
  ({ useState: ln, useEffect: Iv, useCallback: Us } = await I("react"));
  Tv = le.div`
  flex: 1;
  overflow-y: auto;
  padding: 0.5rem 0;
`;
  Ir = le(fe)`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #b71c1c;
  padding: 0.5rem 1rem 0.15rem;
`;
  Hs = le.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 1rem;
  border-bottom: 1px solid ${({ isDark: e }) => e ? "#2a2a2a" : "#eee"};
`;
  Gs = le(fe)`
  font-size: 0.85rem;
  font-weight: 500;
`;
  Ks = le.div`
  margin: 0.4rem 1rem;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  background: ${({ isDark: e }) => e ? "#1a1a1a" : "#f0f0f0"};
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  color: ${({ isDark: e }) => e ? "#4caf50" : "#2e7d32"};
  line-height: 1.6;
`;
  Mv = {
    x: 441.3,
    y: -982.2,
    z: 30.6,
    heading: 180
  };
  _v = {
    name: "Dev Server",
    maxPlayers: 32,
    playerCount: 1,
    resourceName: "npwd_Admin",
    version: "1.0.0"
  };
  jv = ({ permissions: e, selfStatus: t, setSelfStatus: o, goBack: n, isDark: r }) => {
    const a = e.misc || [], [s, l] = ln(null), [c, d] = ln(false), [p, f] = ln(null), [h, v] = ln(false), m = Us(async () => {
      const y = await ye("npwd_admin:getCoords", {}, {
        status: "ok",
        data: Mv
      });
      y.status === "ok" && l(y.data || null);
    }, []), g = Us(async () => {
      const y = await ye("npwd_admin:getServerInfo", {}, {
        status: "ok",
        data: _v
      });
      y.status === "ok" && f(y.data || null);
    }, []);
    Iv(() => {
      a.includes("coords") && m(), a.includes("serverinfo") && g();
    }, [
      a,
      m,
      g
    ]);
    const C = async () => {
      const y = !t.noclip;
      v(true);
      try {
        const $ = await ye("npwd_admin:toggleSelf", {
          key: "noclip",
          value: y
        }, {
          status: "ok",
          state: {
            ...t,
            noclip: y
          }
        });
        $.status === "ok" && $.state && o($.state);
      } finally {
        v(false);
      }
    };
    return i.jsxs(i.Fragment, {
      children: [
        i.jsx(wt, {
          title: "Misc",
          onBack: n,
          isDark: r
        }),
        i.jsxs(Tv, {
          children: [
            a.includes("noclip") && i.jsxs(i.Fragment, {
              children: [
                i.jsx(Ir, {
                  children: "Noclip"
                }),
                i.jsxs(Hs, {
                  isDark: r,
                  children: [
                    i.jsxs("div", {
                      children: [
                        i.jsx(Gs, {
                          children: "Noclip"
                        }),
                        i.jsx(fe, {
                          sx: {
                            fontSize: "0.68rem",
                            color: "#888"
                          },
                          children: "W/S = forward/back \xB7 A/D = strafe \xB7 Space = up \xB7 Ctrl = down \xB7 Shift = fast"
                        })
                      ]
                    }),
                    i.jsx(go, {
                      checked: t.noclip,
                      onChange: C,
                      disabled: h,
                      size: "small",
                      sx: {
                        "& .MuiSwitch-thumb": {
                          background: t.noclip ? "#b71c1c" : void 0
                        }
                      }
                    })
                  ]
                })
              ]
            }),
            a.includes("coords") && i.jsxs(i.Fragment, {
              children: [
                i.jsx(Ot, {
                  sx: {
                    my: 0.5,
                    borderColor: r ? "#2a2a2a" : "#eee"
                  }
                }),
                i.jsx(Ir, {
                  children: "Coordinates"
                }),
                i.jsxs(Hs, {
                  isDark: r,
                  children: [
                    i.jsx(Gs, {
                      children: "Show Coordinates"
                    }),
                    i.jsxs("div", {
                      style: {
                        display: "flex",
                        gap: "0.4rem",
                        alignItems: "center"
                      },
                      children: [
                        i.jsx(go, {
                          checked: c,
                          onChange: (y) => {
                            d(y.target.checked), y.target.checked && m();
                          },
                          size: "small",
                          sx: {
                            "& .MuiSwitch-thumb": {
                              background: c ? "#b71c1c" : void 0
                            }
                          }
                        }),
                        c && i.jsx(ke, {
                          size: "small",
                          variant: "text",
                          sx: {
                            color: "#b71c1c",
                            fontSize: "0.7rem"
                          },
                          onClick: m,
                          children: "Refresh"
                        })
                      ]
                    })
                  ]
                }),
                c && s && i.jsxs(Ks, {
                  isDark: r,
                  children: [
                    "X: ",
                    s.x.toFixed(4),
                    `
`,
                    "Y: ",
                    s.y.toFixed(4),
                    `
`,
                    "Z: ",
                    s.z.toFixed(4),
                    `
`,
                    "H: ",
                    s.heading.toFixed(2),
                    "\xB0"
                  ]
                })
              ]
            }),
            a.includes("serverinfo") && p && i.jsxs(i.Fragment, {
              children: [
                i.jsx(Ot, {
                  sx: {
                    my: 0.5,
                    borderColor: r ? "#2a2a2a" : "#eee"
                  }
                }),
                i.jsx(Ir, {
                  children: "Server Info"
                }),
                i.jsxs(Ks, {
                  isDark: r,
                  children: [
                    "Server:   ",
                    p.name,
                    `
`,
                    "Players:  ",
                    p.playerCount,
                    " / ",
                    p.maxPlayers,
                    `
`,
                    "Resource: ",
                    p.resourceName,
                    " v",
                    p.version
                  ]
                })
              ]
            })
          ]
        })
      ]
    });
  };
  ({ useEffect: Ov, useState: cn, useCallback: Tr } = await I("react"));
  Av = await I("react-dom");
  Nv = le.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 100vh;
  max-height: 100%;
  background: ${({ isDark: e }) => e ? "#121212" : "#fafafa"};
  color: ${({ isDark: e }) => e ? "#f5f5f5" : "#111"};
  font-family: 'Roboto', 'Segoe UI', sans-serif;
`;
  Lv = {
    online_players: [
      "spectate",
      "teleport",
      "bring",
      "kick",
      "freeze",
      "kill",
      "summon",
      "message"
    ],
    player_options: [
      "godmode",
      "invisible",
      "stamina",
      "noragdoll",
      "wanted",
      "heal"
    ],
    vehicle_options: [
      "spawn",
      "repair",
      "godmode",
      "mods",
      "delete"
    ],
    weapon_options: [
      "give",
      "remove",
      "ammo"
    ],
    teleport: [
      "waypoint",
      "coords",
      "saved"
    ],
    world: [
      "time",
      "weather",
      "blackout",
      "freeze_time"
    ],
    appearance: [
      "ped"
    ],
    misc: [
      "noclip",
      "coords",
      "serverinfo"
    ]
  };
  Mr = {
    godMode: false,
    invisible: false,
    stamina: false,
    noRagdoll: false,
    vehGodMode: false,
    noclip: false
  };
  zv = ({ theme: e, settings: t }) => {
    var _a2;
    const o = ((_a2 = t == null ? void 0 : t.theme) == null ? void 0 : _a2.value) === "dark" || !(t == null ? void 0 : t.theme), [n, r] = cn({}), [a, s] = cn(Mr), [l, c] = cn("main"), [d, p] = cn(true), f = Tr(async () => {
      p(true);
      try {
        const C = await ye("npwd_admin:getPermissions", {}, {
          status: "ok",
          data: Lv
        });
        C.status === "ok" && r(C.data || {});
        const y = await ye("npwd_admin:getSelfStatus", {}, {
          status: "ok",
          data: Mr
        });
        y.status === "ok" && s(y.data || Mr);
      } finally {
        p(false);
      }
    }, []);
    Ov(() => {
      f();
    }, [
      f
    ]);
    const h = Tr((C) => c(C), []), v = Tr(() => c("main"), []), m = {
      permissions: n,
      selfStatus: a,
      setSelfStatus: s,
      goBack: v,
      isDark: o
    }, g = () => {
      if (d) return i.jsx("div", {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flex: 1,
          opacity: 0.5
        },
        children: "Loading\u2026"
      });
      switch (l) {
        case "online_players":
          return i.jsx(rv, {
            ...m
          });
        case "player_options":
          return i.jsx(iv, {
            ...m
          });
        case "vehicle_options":
          return i.jsx(uv, {
            ...m
          });
        case "weapon_options":
          return i.jsx(mv, {
            ...m
          });
        case "teleport":
          return i.jsx(yv, {
            ...m
          });
        case "world":
          return i.jsx(kv, {
            ...m
          });
        case "appearance":
          return i.jsx(Ev, {
            ...m
          });
        case "misc":
          return i.jsx(jv, {
            ...m
          });
        default:
          return i.jsx(Zb, {
            permissions: n,
            navigate: h,
            isDark: o
          });
      }
    };
    return i.jsx(Nv, {
      isDark: o,
      children: g()
    });
  };
  if (ei()) {
    const e = document.getElementById("root");
    e && Av.render(i.jsx(zv, {
      theme: {},
      i18n: {},
      settings: {
        theme: {
          value: "dark"
        }
      }
    }), e);
  }
});
export {
  zv as A,
  __tla,
  i as j
};
