const class14Viewers = {
        // tab 1: the three harakat marks (fatha, kasra, damma) on a tatweel base
        harakat: createWordViewer([
          "ـَ", "ـِ", "ـُ",
        ]),
        // tab 2: hamza identification – all forms (alif with each harakat,
        // sukun, shadda, and the standalone hamza)
        hamza: createWordViewer([
          "اَ", "اِ", "اُ", "اْ", "اّ", "ء",
        ]),
        letters: createWordViewer([
          "اَ", "بَ", "تَ", "ثَ", "جَ", "حَ", "خَ", "دَ", "ذَ", "رَ",
          "زَ", "سَ", "شَ", "صَ", "ضَ", "طَ", "ظَ", "عَ", "غَ", "فَ",
          "قَ", "كَ", "لَ", "مَ", "نَ", "وَ", "هَ", "ءَ", "يَ",
        ]),
        pairs: createWordViewer([
          "تَ – طَ",
          "ذَ – زَ",
          "دَ – ضَ",
          "قَ – كَ",
          "صَ – سَ",
          "ظَ – زَ",
          "حَ – هَ",
          "جَ – ظَ",
          "ءَ – عَ",
          "زَ – جَ",
          "ظَ – ذَ",
          "جَ – ذَ",
        ]),
      };
      const class14 = (() => {
        let active = class14Viewers.harakat;
        return {
          setTab(name) {
            active = class14Viewers[name] || class14Viewers.harakat;
            active.reset();
          },
          reset() {
            active.reset();
          },
          next() {
            active.next();
          },
          prev() {
            active.prev();
          },
        };
      })();

      function selectTab14(name) {
        const btns = class14Tabs.querySelectorAll(".tab-btn");
        btns.forEach((b) =>
          b.classList.toggle("active", b.dataset.tab === name),
        );
        class14.setTab(name);
        // Bare harakat marks have very small ink; show them much larger
        // (CSS class, so fitText's inline-size reset cannot wipe it)
        displayDiv.classList.toggle("harakat-mode", name === "harakat");
        fitTextWhenReady();
      }

      const tabBtns14 = class14Tabs.querySelectorAll(".tab-btn");
      tabBtns14.forEach((b) =>
        b.addEventListener("click", () => selectTab14(b.dataset.tab)),
      );


// ---- page registration -----------------------------------------------
PageRegistry.register("class14", {
  title: "হারকাত ও যবরের উচ্চারণ",
  tabs: class14Tabs,
  wordMode: true,
  show: () => selectTab14("harakat"),
  onHide: () => displayDiv.classList.remove("harakat-mode"),
  next: () => class14.next(),
  prev: () => class14.prev(),
});
