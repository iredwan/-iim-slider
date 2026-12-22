// 44th class – Alif Zayeda & Ana, two tabs
      const class44Viewers = {
        "alif-zayeda": createWordViewer([
          "لٰكِنَّا۠ هُوَ اللّٰهُ رَبِّیْ",
          "اَلظُّنُوْنَا۠۝هُنَالِكَ",
          "سَلٰسِلَا۠ وَ اَغْلٰلًا",
          "اَلرَّسُوْلَا۠۝وَ قَالُوْا",
          "قَوَارِیْرَا۠",
          "اَلسَّبِیْلَا۠",
          "ثَمُوْدَا۟ كَفَرُوْا۟",
          "لَنْ نَّدْعُوَا۟",
          "لِتَتْلُوَا۟ عَلَیْهِمُ",
          "لِیَبْلُوَا۟ بَعْضَكُمْ",
          "وَ نَبْلُوَا۟ اَخْبَارَكُمْ",
          "یَتْلُوْا۟ عَلَیْهِمْ",
        ]),
        ana: createWordViewer([
          "وَلَاۤ اَنَا عَابِدٌ",
          "قَالَ اَنَا اُحْيٖ",
          "اِنَّنِيْۤ اَنَا اللّٰهُ",
          "اِنْ اَنَا اِلَّا نَذِيْرٌ",
          "وَاَنَا اَوَّلُ",
          "وَاَنَا رَبُّكُمْ",
          "اَنَا خَيْرٌ",
          "وَاَنَا اَعْلَمُ",
          "جَآءَنَا",
          "اَبْنَآءَنَا",
          "نِسَآءَنَا",
          "اٰبَآءَنَا",
          "وَاَنَابُوْۤا اِلَى اللّٰهِ",
          "اَنَابَ",
          "وَاَنَاسِيَّ",
          "الْاَ نَامِلَ",
        ]),
      };
      const class44 = (() => {
        let active = class44Viewers["alif-zayeda"];
        return {
          setTab(name) {
            active = class44Viewers[name] || class44Viewers["alif-zayeda"];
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

      function selectTab44(name) {
        const btns = class44Tabs.querySelectorAll(".tab-btn");
        btns.forEach((b) =>
          b.classList.toggle("active", b.dataset.tab === name),
        );
        class44.setTab(name);
        // alif-zayeda uses IIMArabic2, ana uses default IIMArabic
        if (name === "alif-zayeda") {
          displayDiv.style.fontFamily = '"IIMArabic2", "IIMArabic", serif';
        } else {
          displayDiv.style.fontFamily = '"IIMArabic", serif';
        }
        fitTextWhenReady();
      }

      const tabBtns44 = class44Tabs.querySelectorAll(".tab-btn");
      tabBtns44.forEach((b) =>
        b.addEventListener("click", () => selectTab44(b.dataset.tab)),
      );


// ---- page registration -----------------------------------------------
PageRegistry.register("class44", {
  title: "আলিফ জায়িদা ও আনা",
  tabs: class44Tabs,
  wordMode: true,
  show: () => selectTab44("alif-zayeda"),
  next: () => class44.next(),
  prev: () => class44.prev(),
});
