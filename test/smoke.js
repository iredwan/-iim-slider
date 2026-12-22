// Smoke test: loads all app scripts in index.html order against a minimal
// DOM stub, then exercises every registered page and every tab function.
// Run: node test/smoke.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");

// ---- minimal DOM/browser stubs --------------------------------------------
const els = {};
function makeEl(id) {
  const classes = new Set();
  return {
    id,
    style: {},
    dataset: {},
    value: "0",
    disabled: false,
    textContent: "",
    innerHTML: "",
    offsetWidth: 0,
    scrollWidth: 0,
    parentElement: { clientWidth: 1000 },
    classList: {
      add(...c) {
        c.forEach((x) => classes.add(x));
      },
      remove(...c) {
        c.forEach((x) => classes.delete(x));
      },
      toggle(c, f) {
        if (f === undefined) {
          if (classes.has(c)) classes.delete(c);
          else classes.add(c);
          return classes.has(c);
        }
        if (f) classes.add(c);
        else classes.delete(c);
        return !!f;
      },
      contains(c) {
        return classes.has(c);
      },
    },
    appendChild() {},
    append() {},
    add() {},
    addEventListener() {},
    querySelectorAll() {
      return [];
    },
  };
}
global.document = {
  getElementById(id) {
    if (!els[id]) els[id] = makeEl(id);
    return els[id];
  },
  querySelectorAll() {
    return [];
  },
  createElement(tag) {
    return makeEl(tag);
  },
  addEventListener() {},
  fonts: { ready: Promise.resolve() },
};
// range-select values the advanced page expects
global.document.getElementById("start-letter").value = "0";
global.document.getElementById("end-letter").value = "28";
global.document.getElementById("position-filter").value = "all";
global.document.getElementById("count-select").value = "1";
global.Option = function Option(text, value) {
  this.text = text;
  this.value = value;
};
global.window = { addEventListener() {} };
global.location = { hash: "", pathname: "/", search: "", replaceState() {} };
global.history = { replaceState() {} };
global.localStorage = { getItem: () => null, setItem() {} };
global.getComputedStyle = () => ({ fontSize: "100px" });
global.requestAnimationFrame = (f) => f();

// ---- load scripts in index.html order -------------------------------------
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const order = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(
  (m) => m[1],
);
if (order.length === 0) throw new Error("no script tags found");
let source = "";
for (const f of order) {
  const file = f.replace(/\?.*$/, ""); // strip cache-buster (?v=2)
  source += "// ==== " + file + " ====\n";
  source += fs.readFileSync(path.join(root, file), "utf8") + "\n";
}

// ---- exercise every page and tab ------------------------------------------
source += `
;(function tests() {
  const expected = [
    "simple", "advanced", "class14", "class15", "class16", "class17",
    "class18", "class19", "class20", "class21", "class22", "class24", "class25", "class28",
    "class29", "class30", "class31", "class33", "class35", "class36",
    "class37", "class41", "class42", "class43", "class44", "class45",
  ];
  const ids = PageRegistry.ids();
  const missing = expected.filter((id) => !ids.includes(id));
  const extra = ids.filter((id) => !expected.includes(id));
  if (missing.length) throw new Error("pages not registered: " + missing);
  if (extra.length) throw new Error("unexpected registrations: " + extra);

  // every page: switch to it, then navigate next/prev
  for (const id of ids) {
    switchPage(id);
    // regression: navigation must be registry-driven — currentViewer() must
    // always be the active page's own viewer, never a fallback like advanced
    if (currentViewer() !== PageRegistry.get(id))
      throw new Error("currentViewer() mismatch for " + id);
    currentViewer().next();
    currentViewer().prev();
    // title must be non-empty
    if (!topbarTitle.textContent) throw new Error("no title for " + id);
  }

  // every tab function / tab branch
  selectTab14("harakat"); selectTab14("hamza"); selectTab14("letters"); selectTab14("pairs");
  selectTab16("letters"); selectTab16("pairs");
  selectTab18("pesh"); selectTab18("pairs"); selectTab18("harakat");
  selectTab20("marks"); selectTab20("pronunciation"); selectTab20("two-jabr");
  selectTab20("two-jer"); selectTab20("two-pesh");
  selectTab21("letters"); selectTab21("words");
  selectTab("letters"); selectTab("words"); // class30
  selectTab41("halqi"); selectTab41("mutlaq"); selectTab41("shafawi");
  class42.select("hamza"); class42.select("thick"); class42.select("thin");
  selectTab43("hah"); selectTab43("kharapesh");
  selectTab44("alif-zayeda"); selectTab44("ana");
  selectTab45("ra-sakin"); selectTab45("khali-ya"); selectTab45("hamza-wasli"); selectTab45("tashdeed");
  selectTab36("kalimi"); selectTab36("harfi-mukhaffaf"); selectTab36("harfi-muthaqqal");

  // tab bar visibility: tabbed pages show their tabs, others hide them
  switchPage("class42");
  if (!document.getElementById("class42-tabs").classList.contains("visible"))
    throw new Error("class42 tabs not visible");
  switchPage("class17");
  if (document.getElementById("class42-tabs").classList.contains("visible"))
    throw new Error("class42 tabs should hide on class17");

  // word-mode flag sanity
  switchPage("class17");
  if (!displayDiv.classList.contains("word-mode")) throw new Error("class17 not word-mode");
  switchPage("simple");
  if (displayDiv.classList.contains("word-mode")) throw new Error("simple should not be word-mode");
  if (!controlsContainer.classList.contains("visible")) throw new Error("simple controls missing");

  console.log("SMOKE OK — " + ids.length + " pages registered, all pages + tabs exercised");
})();`;

vm.runInThisContext(source, { filename: "app-bundle.js" });
