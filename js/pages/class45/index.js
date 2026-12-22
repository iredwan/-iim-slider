// 45th class – Ra sakin, Khali ya, Hamza wasli, Tashdeed (four tabs)
      const class45Viewers = {
        "ra-sakin": createWordViewer([
          "اَرْسَلَ", "يَرْضَوْنَ", "مُرْسَلُوْنَ", "اَلْقُرْاٰنُ", "قِرْطَاسٍ",
          "مِرْصَادًا", "فِرْعَوْنَ", "تُنْذِرْهُمْ", "مِرْيَةٍ", "فَبَشِّرْهُمْ",
        ]),
        "khali-ya": createWordViewer([
          "مُوْسَى الْكِتٰبَ", "اَلْهُدٰى", "مُوْسٰى", "عِيْسٰى", "يَحْيٰى",
        ]),
        "hamza-wasli": createWordViewer([
          "بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِیْمِ", "الْحَمْدُ", "الْرَّحْمَٰنِ",
          "الْكِتَابُ", "الْعَالَمِيْنَ", "الْمُسْتَقِيمَ", "الْمُتَّقِينَ",
        ]),
        "tashdeed": createWordViewer([
          "عَظِيْمًا ۝ مُّحَمَّدٌ", "الْاَلْبَابِ ۝ لِّلَّذِيْنَ",
          "مُّحَمَّدٌ", "رَّسُوْلٌ", "مَّثَلُ", "لِّلَّذِيْنَ", "يَّوْمَ",
          "مُّتَّكِـِٕيْنَ",
        ]),
      };
      const class45 = (() => {
        let active = class45Viewers["ra-sakin"];
        return {
          setTab(name) {
            active = class45Viewers[name] || class45Viewers["ra-sakin"];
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

      function selectTab45(name) {
        const btns = class45Tabs.querySelectorAll(".tab-btn");
        btns.forEach((b) =>
          b.classList.toggle("active", b.dataset.tab === name),
        );
        class45.setTab(name);
        fitTextWhenReady();
      }

      const tabBtns45 = class45Tabs.querySelectorAll(".tab-btn");
      tabBtns45.forEach((b) =>
        b.addEventListener("click", () => selectTab45(b.dataset.tab)),
      );


// ---- page registration -----------------------------------------------
PageRegistry.register("class45", {
  title: "র সাকিন, খালি ইয়া, হামযায়ে ওয়াসলি ও তাশদীদ",
  tabs: class45Tabs,
  wordMode: true,
  show: () => selectTab45("ra-sakin"),
  next: () => class45.next(),
  prev: () => class45.prev(),
});
