// Page routing: registry-driven switchPage + shared prev/next routing.
let currentPage = "simple";

function switchPage(page) {
  const def = PageRegistry.get(page);
  if (!def) return;
  const prevDef = PageRegistry.get(currentPage);
  if (prevDef && prevDef.onHide) prevDef.onHide();
  currentPage = page;
  // Save current page so refresh keeps the same page
  try {
    localStorage.setItem("iqraCurrentPage", page);
  } catch (e) {
    // localStorage may be unavailable; ignore
  }
  // Reflect the page in the URL hash (e.g. #class45)
  if (page === "simple") {
    history.replaceState(null, "", location.pathname + location.search);
  } else {
    history.replaceState(null, "", "#" + page);
  }
  displayDiv.style.fontSize = ""; // reset size set by multi-letter mode
  displayDiv.style.fontFamily = ""; // reset font family (class44 uses IIMArabic2)
  // hide every registered tab bar, then show this page's (if any)
  PageRegistry.ids().forEach((id) => {
    const t = PageRegistry.get(id).tabs;
    if (t) t.classList.remove("visible");
  });
  controlsContainer.classList.remove("visible", "range-only");
  questionBox.classList.remove("visible");
  if (def.controls === "range-only") {
    controlsContainer.classList.add("visible", "range-only");
  } else if (def.controls) {
    controlsContainer.classList.add("visible");
  }
  if (def.question) questionBox.classList.add("visible");
  displayDiv.classList.toggle("word-mode", !!def.wordMode);
  if (def.tabs) def.tabs.classList.add("visible");
  topbarTitle.textContent = def.title;
  def.show();
}

function currentViewer() {
  return PageRegistry.get(currentPage) || PageRegistry.get("simple");
}
function goNext() {
  currentViewer().next();
}
function goPrev() {
  currentViewer().prev();
}
