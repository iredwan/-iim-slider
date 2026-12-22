// Page 6: 30th class – words with fatha/damma patterns
      const class30Words = createWordViewer(
        [
          "فَلَقِ",
          "وَقَبَ",
          "عُقَدِ",
          "حَسَدَ",
          "لَهَبٍ",
          "كَسَبَ",
          "مَسَدٍ",
          "اَحَدٌ",
          "صَمَدُ",
          "وَلَدٌ",
          "مٰلِكِ",
          "عَمَلٍ",
          "خَلَقَ",
          "كُتُبٌ",
          "رُسُلٌ",
          "قَدَرٍ",
          "بَلَدٍ",
          "جَمَعَ",
          "نَزَلَ",
          "بَشَرٌ",
          "شَجَرٍ",
          "حَرَجٌ",
          "مَرَضٌ",
          "سَقَرُ",
          "نَهُرٌ",
          "عَنَبٍ",
          "قَسَمٌ",
          "أَنَفٍ",
          "نَفَرٌ",
        ].map(withWaqf),
      );

      // 30th class, tab 1: Leen letters (waw-leen, then yaa-leen)
      const class30Letters = createWordViewer([
        "بَوْ",
        "تَوْ",
        "ثَوْ",
        "جَوْ",
        "حَوْ",
        "خَوْ",
        "دَوْ",
        "ذَوْ",
        "رَوْ",
        "بَيْ",
        "تَيْ",
        "ثَيْ",
        "جَيْ",
        "حَيْ",
        "خَيْ",
        "دَيْ",
        "ذَيْ",
        "رَيْ",
      ]);

      // 30th class page = two tabs, each with its own random viewer
      const class30 = (() => {
        let active = class30Letters;
        return {
          setTab(name) {
            active = name === "words" ? class30Words : class30Letters;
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

      function selectTab(name) {
        tabBtns.forEach((b) =>
          b.classList.toggle("active", b.dataset.tab === name),
        );
        class30.setTab(name);
      }
      tabBtns.forEach((b) =>
        b.addEventListener("click", () => selectTab(b.dataset.tab)),
      );


// ---- page registration -----------------------------------------------
PageRegistry.register("class30", {
  title: "লীনের শব্দ",
  tabs: class30Tabs,
  wordMode: true,
  show: () => selectTab("letters"),
  next: () => class30.next(),
  prev: () => class30.prev(),
});
