// 20th class – Tanwin (تَنْوِيْنٌ), five tabs:
      // tab 1: the three bare tanwin marks on a tatweel base (shown exactly like
      // the bare harakat marks on the 14th class page);
      // tab 2: each of the 29 letters with all three tanwin;
      // tab 3: two-jabar (fathatain) word examples;
      // tab 4: two-jer (kasratain) word examples;
      // tab 5: two-pesh (dammatain) word examples
      const class20Viewers = {
        marks: createWordViewer([
          // dammatan as two separate dammas – the precomposed ـٌ ligates into
          // a murakkab-looking glyph in IIMArabic
          "ـً", "ـٍ", "ـٌ",
        ]),
        pronunciation: createWordViewer([
          "اً اٍ اٌ", "بًا بٍ بٌ", "تًا تٍ تٌ", "ثًا ثٍ ثٌ", "جًا جٍ جٌ",
          "حًا حٍ حٌ", "خًا خٍ خٌ", "دًا دٍ دٌ", "ذًا ذٍ ذٌ", "رًا رٍ رٌ",
          "زًا زٍ زٌ", "سًا سٍ سٌ", "شًا شٍ شٌ", "صًا صٍ صٌ", "ضًا ضٍ ضٌ",
          "طًا طٍ طٌ", "ظًا ظٍ ظٌ", "عًا عٍ عٌ", "غًا غٍ غٌ", "فًا فٍ فٌ",
          "قًا قٍ قٌ", "كًا كٍ كٌ", "لًا لٍ لٌ", "مًا مٍ مٌ", "نًا نٍ نٌ",
          "وًا وٍ وٌ", "هًا هٍ هٌ", "ءًا ءٍ ءٌ", "يًا يٍ يٌ",
        ]),
        "two-jabr": createWordViewer([
          "عَمَلًا", "حَسَدًا", "سَلَمًا", "سَفَرًا", "أَسَفًا",
          "حَرَجًا", "عَرَضًا", "ثَمَنًا", "قَبَسًا", "فَرَحًا",
          "سَبَبًا", "طَبَقًا",
        ]),
        "two-jer": createWordViewer([
          "بِدَمٍ", "كَذِبٍ", "بِقَبَسٍ", "بَشَرٍ", "لَبَنٍ",
          "فَلَقٍ", "مَلِكٍ", "عَمَدٍ", "عِنَبٍ", "فَرَحٍ",
          "جَبَلٍ", "لَهَبٍ",
        ]),
        "two-pesh": createWordViewer([
          "نَفَسٌ", "أَحَدٌ", "سُرُرٌ", "قِطَعٌ", "فَرَحٌ",
          "غَنَمٌ", "عَمَلٌ", "طَبَقٌ", "كُتُبٌ", "فَرَجٌ",
          "سَلَفٌ", "حَسَنٌ",
        ]),
      };
      const class20 = (() => {
        let active = class20Viewers.marks;
        return {
          setTab(name) {
            active = class20Viewers[name] || class20Viewers.marks;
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

      function selectTab20(name) {
        const btns = class20Tabs.querySelectorAll(".tab-btn");
        btns.forEach((b) =>
          b.classList.toggle("active", b.dataset.tab === name),
        );
        class20.setTab(name);
        // Bare tanwin marks have very small ink; show them much larger
        // (same CSS class as the bare harakat marks on the 14th class page)
        displayDiv.classList.toggle("harakat-mode", name === "marks");
        fitTextWhenReady();
      }

      const tabBtns20 = class20Tabs.querySelectorAll(".tab-btn");
      tabBtns20.forEach((b) =>
        b.addEventListener("click", () => selectTab20(b.dataset.tab)),
      );


// ---- page registration -----------------------------------------------
PageRegistry.register("class20", {
  title: "তানউইন",
  tabs: class20Tabs,
  wordMode: true,
  show: () => selectTab20("marks"),
  onHide: () => displayDiv.classList.remove("harakat-mode"),
  next: () => class20.next(),
  prev: () => class20.prev(),
});
