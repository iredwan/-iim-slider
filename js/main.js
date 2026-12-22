// App entry: browser back/forward handling + restore the last page.

// Hash format: "#page" or "#page/tab" (e.g. #class20/two-jabr) to open a
// page directly on one of its tabs. Works for every registered page —
// new classes get tab deep-links for free.
function activateTabFromHash(page, tab) {
  if (!tab) return;
  const def = PageRegistry.get(page);
  const btn =
    def &&
    def.tabs &&
    def.tabs.querySelector(`.tab-btn[data-tab="${tab}"]`);
  if (btn) btn.click();
}

function pageAndTabFromHash() {
  const raw = location.hash.replace(/^#/, "");
  const slash = raw.indexOf("/");
  const page = slash === -1 ? raw : raw.slice(0, slash);
  const tab = slash === -1 ? "" : raw.slice(slash + 1);
  return { page, tab };
}

window.addEventListener("hashchange", () => {
  const { page, tab } = pageAndTabFromHash();
  if (page && PageRegistry.get(page) && page !== currentPage) {
    drawerItems.forEach((i) =>
      i.classList.toggle("active", i.dataset.page === page),
    );
    switchPage(page);
  }
  activateTabFromHash(page, tab);
});

(function restorePage() {
  // Prefer the URL hash (e.g. #class45 or #class20/two-jabr); fall back to
  // localStorage
  let saved = "";
  const { page: hashPage, tab: hashTab } = pageAndTabFromHash();
  if (hashPage && PageRegistry.get(hashPage)) {
    saved = hashPage;
  } else {
    try {
      saved = localStorage.getItem("iqraCurrentPage") || "";
    } catch (e) {
      // localStorage may be unavailable; ignore
    }
  }
  const page = PageRegistry.get(saved) ? saved : "simple";
  // Mark the matching drawer item active
  drawerItems.forEach((i) =>
    i.classList.toggle("active", i.dataset.page === page),
  );
  switchPage(page);
  activateTabFromHash(page, hashTab);
})();
