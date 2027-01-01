import { j as o, A as i, __tla as __tla_0 } from "./App-rqGwe65T.js";
let s, c;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })()
]).then(async () => {
  let n, t;
  n = () => o.jsxs("svg", {
    width: "100%",
    height: "100%",
    viewBox: "0 0 64 64",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      o.jsx("rect", {
        width: "64",
        height: "64",
        rx: "14",
        fill: "#b71c1c"
      }),
      o.jsx("path", {
        d: "M32 10 L50 18 L50 34 C50 44 40 52 32 54 C24 52 14 44 14 34 L14 18 Z",
        fill: "none",
        stroke: "#fff",
        strokeWidth: "3",
        strokeLinejoin: "round"
      }),
      o.jsx("circle", {
        cx: "32",
        cy: "34",
        r: "6",
        fill: "#fff"
      }),
      o.jsx("path", {
        d: "M32 22 L34 28 H40 L35 32 L37 38 L32 34 L27 38 L29 32 L24 28 H30 Z",
        fill: "#ffcdd2"
      })
    ]
  });
  t = n;
  c = "/npwd_Admin";
  s = () => ({
    id: "npwd_Admin",
    nameLocale: "Admin",
    color: "#fff",
    backgroundColor: "#b71c1c",
    path: c,
    icon: n,
    app: i,
    notificationIcon: t
  });
});
export {
  __tla,
  s as default,
  c as path
};
