// 16th class – Yerra (kasra) pronunciation, two tabs:
      // tab 1: all 29 letters with kasra; tab 2: similar-sounding pairs
      const class16Viewers = {
        letters: createWordViewer([
          "اِ", "بِ", "تِ", "ثِ", "جِ", "حِ", "خِ", "دِ", "ذِ", "رِ",
          "زِ", "سِ", "شِ", "صِ", "ضِ", "طِ", "ظِ", "عِ", "غِ", "فِ",
          "قِ", "كِ", "لِ", "مِ", "نِ", "وِ", "هِ", "ءِ", "يِ",
        ]),
        pairs: createWordViewer([
          "تِ – طِ",
          "دِ – ضِ",
          "ءِ – عِ",
          "قِ – كِ",
          "صِ – سِ",
          "حِ – هِ",
          "ذِ – زِ",
          "جِ – ظِ",
        ]),
      };
      const class16 = (() => {
        let active = class16Viewers.letters;
        return {
          setTab(name) {
            active = class16Viewers[name] || class16Viewers.letters;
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

      function selectTab16(name) {
        const btns = class16Tabs.querySelectorAll(".tab-btn");
        btns.forEach((b) =>
          b.classList.toggle("active", b.dataset.tab === name),
        );
        class16.setTab(name);
        fitTextWhenReady();
      }

      const tabBtns16 = class16Tabs.querySelectorAll(".tab-btn");
      tabBtns16.forEach((b) =>
        b.addEventListener("click", () => selectTab16(b.dataset.tab)),
      );


// ---- page registration -----------------------------------------------
PageRegistry.register("class16", {
  title: "যের এর উচ্চারণ",
  tabs: class16Tabs,
  wordMode: true,
  show: () => selectTab16("letters"),
  next: () => class16.next(),
  prev: () => class16.prev(),
});
