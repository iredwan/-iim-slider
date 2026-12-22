// 21st class – Jazm / Sukoon (جَزْم), two tabs:
      // tab 1: practice of letters with jazm (two-letter syllables);
      // tab 2: spelling practice using jazm (words)
      const class21Viewers = {
        letters: createWordViewer([
          "بَعْ", "مَنْ", "عَنْ", "اِتْ", "كَمْ", "هُمْ", "شَاْ", "قُلْ",
          "مُؤْ", "اَرْ", "مِنْ", "خُذْ", "اِعْ", "سِرْ", "هَلْ", "مُسْ",
          "لَمْ", "بَلْ", "اَثْ", "فَصْ", "يُسْ", "جَمْ", "صَفْ", "رَحْ",
          "اُرْ", "لَنْ", "كُكْ", "اَسْ", "ذَرْ", "اِكْ", "مِعْ", "اَمْ",
        ]),
        words: createWordViewer([
          "خَلْقًا", "لَغْوًا", "فَصْلٌ", "بَرْدًا", "عَسْعَسَ",
          "نَفْسٌ", "اَرْسَلَ", "فَضْلٌ", "يَوْمٌ", "تَعْرِفُ",
          "مُسْلِمٌ", "اَكْرَمَ", "نَعْبُدُ", "يَشْرَبُ", "اَنْعَمْتَ",
          "عِلْمٌ", "سَعْيًا", "مِسْكٌ", "يُسْرًا", "جَمْعًا",
          "نَصْرٌ", "خُسْرٍ", "عَرْشَ", "قَلْبٍ", "شَهْرُ",
          "قَوْمٍ", "اَمْهِلْ", "اَعْبُدُ", "يَخْرُجُ", "يَشْهَدُ",
          "وَالْفَتْحُ", "اَلْحَمْدُ",
        ]),
      };
      const class21 = (() => {
        let active = class21Viewers.letters;
        return {
          setTab(name) {
            active = class21Viewers[name] || class21Viewers.letters;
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

      function selectTab21(name) {
        const btns = class21Tabs.querySelectorAll(".tab-btn");
        btns.forEach((b) =>
          b.classList.toggle("active", b.dataset.tab === name),
        );
        class21.setTab(name);
        fitTextWhenReady();
      }

      const tabBtns21 = class21Tabs.querySelectorAll(".tab-btn");
      tabBtns21.forEach((b) =>
        b.addEventListener("click", () => selectTab21(b.dataset.tab)),
      );


// ---- page registration -----------------------------------------------
PageRegistry.register("class21", {
  title: "জযম / সুকুন",
  tabs: class21Tabs,
  wordMode: true,
  show: () => selectTab21("letters"),
  next: () => class21.next(),
  prev: () => class21.prev(),
});
