// Shared DOM references and the page registry.
      // ==========================================================
      // DOM references
      // ==========================================================
      const displayDiv = document.getElementById("letter-display");
      const questionBox = document.getElementById("question-box");
      const controlsContainer = document.getElementById("controls-container");
      const topbarTitle = document.getElementById("topbar-title");

      const menuToggle = document.getElementById("menu-toggle");
      const drawer = document.getElementById("drawer");
      const drawerClose = document.getElementById("drawer-close");
      const overlay = document.getElementById("overlay");
      const drawerItems = document.querySelectorAll(".drawer-item");

      const startSelect = document.getElementById("start-letter");
      const endSelect = document.getElementById("end-letter");
      const positionSelect = document.getElementById("position-filter");
      const countSelect = document.getElementById("count-select");
      const class30Tabs = document.getElementById("class30-tabs");
      const tabBtns = class30Tabs.querySelectorAll(".tab-btn");
      const class41Tabs = document.getElementById("class41-tabs");
      const tabBtns41 = class41Tabs.querySelectorAll(".tab-btn");
      const class42Tabs = document.getElementById("class42-tabs");

      const class43Tabs = document.getElementById("class43-tabs");

      const class44Tabs = document.getElementById("class44-tabs");

      const class45Tabs = document.getElementById("class45-tabs");

      const class36Tabs = document.getElementById("class36-tabs");
      const class16Tabs = document.getElementById("class16-tabs");
      const class18Tabs = document.getElementById("class18-tabs");
      const class14Tabs = document.getElementById("class14-tabs");
      const class20Tabs = document.getElementById("class20-tabs");
      const class21Tabs = document.getElementById("class21-tabs");



// Registry of all pages (one entry per drawer menu item). Each page module
// registers itself with: title, controls ("range-only" | "full" | undefined),
// question (show the question box), tabs (the page's tab bar element),
// wordMode (smaller display font),
// show() (called on every switch to this page), optional onHide(), and
// next()/prev() used by the shared navigation.
const PageRegistry = {
  _pages: {},
  register(id, def) {
    this._pages[id] = def;
  },
  get(id) {
    return this._pages[id];
  },
  ids() {
    return Object.keys(this._pages);
  },
};
