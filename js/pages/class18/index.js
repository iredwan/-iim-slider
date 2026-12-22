// 18th class – Pesh (damma) & harakat pronunciation, three tabs:
      // tab 1: all 29 letters with pesh; tab 2: pronunciation-contrast pairs;
      // tab 3: each letter with all three harakat
      const class18Viewers = {
        pesh: createWordViewer([
          "اُ", "بُ", "تُ", "ثُ", "جُ", "حُ", "خُ", "دُ", "ذُ", "رُ",
          "زُ", "سُ", "شُ", "صُ", "ضُ", "طُ", "ظُ", "عُ", "غُ", "فُ",
          "قُ", "كُ", "لُ", "مُ", "نُ", "وُ", "هُ", "ءُ", "يُ",
        ]),
        pairs: createWordViewer([
          "تُ – طُ",
          "دُ – ضُ",
          "حُ – هُ",
          "قُ – كُ",
          "ذُ – زُ",
          "ءُ – عُ",
          "جُ – ذُ",
          "جُ – ظُ",
          "زُ – جُ",
          "صُ – سُ",
          "زُ – ظُ",
        ]),
        harakat: createWordViewer([
          "اَ اِ اُ", "بَ بِ بُ", "تَ تِ تُ", "ثَ ثِ ثُ", "جَ جِ جُ",
          "حَ حِ حُ", "خَ خِ خُ", "دَ دِ دُ", "ذَ ذِ ذُ", "رَ رِ رُ",
          "زَ زِ زُ", "سَ سِ سُ", "شَ شِ شُ", "صَ صِ صُ", "ضَ ضِ ضُ",
          "طَ طِ طُ", "ظَ ظِ ظُ", "عَ عِ عُ", "غَ غِ غُ", "فَ فِ فُ",
          "قَ قِ قُ", "كَ كِ كُ", "لَ لِ لُ", "مَ مِ مُ", "نَ نِ نُ",
          "وَ وِ وُ", "هَ هِ هُ", "ءَ ءِ ءُ", "يَ يِ يُ",
        ]),
      };
      const class18 = (() => {
        let active = class18Viewers.pesh;
        return {
          setTab(name) {
            active = class18Viewers[name] || class18Viewers.pesh;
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

      function selectTab18(name) {
        const btns = class18Tabs.querySelectorAll(".tab-btn");
        btns.forEach((b) =>
          b.classList.toggle("active", b.dataset.tab === name),
        );
        class18.setTab(name);
        fitTextWhenReady();
      }

      const tabBtns18 = class18Tabs.querySelectorAll(".tab-btn");
      tabBtns18.forEach((b) =>
        b.addEventListener("click", () => selectTab18(b.dataset.tab)),
      );


// ---- page registration -----------------------------------------------
PageRegistry.register("class18", {
  title: "পেশ ও হারকাতের উচ্চারণ",
  tabs: class18Tabs,
  wordMode: true,
  show: () => selectTab18("pesh"),
  next: () => class18.next(),
  prev: () => class18.prev(),
});
