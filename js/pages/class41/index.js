// 41st class – Izhar, three tabs (each with its own random viewer)
      const class41Viewers = {
        halqi: createWordViewer([
          "مَنْ اٰمَنَ",
          "مِنْهُمْ",
          "عَزِيْزٌ حَكِيْمٌ",
          "مَنْ خَفَّتْ",
          "أَنْعَمْتَ",
          "مِنْ غِلٍّ",
          "عَذَابٌ عَظِيْمٌ",
          "إِنْ هُوَ",
        ]),
        mutlaq: createWordViewer([
          "اَلدُّنْيَا",
          "بُنْيَانٌ",
          "قِنْوَانٌ",
          "صِنْوَانٌ",
          "بُنْيَانَهُمْ",
          "صِنْوَانٍ",
          "بُنْيَانَهُ",
          "دُنْيَاهُمْ",
        ]),
        shafawi: createWordViewer([
          "اَلْحَمْدُ",
          "أَلَمْ تَرَ",
          "أَلَمْ يَجْعَلْ",
          "لَمْ يَلِدْ",
          "وَلَمْ يُوْلَدْ",
          "لَكُمْ دِيْنُكُمْ",
          "لَهُمْ فِيْهَا",
          "أَنْتُمْ عَابِدُوْنَ",
        ]),
      };
      const class41 = (() => {
        let active = class41Viewers.halqi;
        return {
          setTab(name) {
            active = class41Viewers[name] || class41Viewers.halqi;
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

      function selectTab41(name) {
        tabBtns41.forEach((b) =>
          b.classList.toggle("active", b.dataset.tab === name),
        );
        class41.setTab(name);
      }
      tabBtns41.forEach((b) =>
        b.addEventListener("click", () => selectTab41(b.dataset.tab)),
      );


// ---- page registration -----------------------------------------------
PageRegistry.register("class41", {
  title: "ইজহার",
  tabs: class41Tabs,
  wordMode: true,
  show: () => selectTab41("halqi"),
  next: () => class41.next(),
  prev: () => class41.prev(),
});
