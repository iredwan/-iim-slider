// 43rd class – Gol Ha, two tabs (waqf after each word)
      const class43Viewers = {
        hah: createWordViewer(
          [
            "فِئَةٌ",
            "اَلْقَارِعَةُ",
            "لُمَزَةٍ",
            "نَارًا حَامِيَةً",
            "زَجْرَةٌ",
            "سَفَرَةٍ",
            "عَالِيَةٌ",
            "اَلْحُطَمَةِ",
            "عِيشَةٍ",
            "هُمَزَةٍ",
            "رَاضِيَةٍ",
            "بَرَرَةٍ",
          ].map(withWaqf),
        ),
        kharapesh: createWordViewer(
          [
            "لَهٗ",
            "كُتُبُهٗ",
            "خَتَمَهٗ",
            "يَرَهٗ",
            "مَعَهٗ",
            "عَمَلُهٗ",
            "اٰيَاتِهٖ",
            "كُتُبِهٖ",
            "رُسُلِهٖ",
            "مِن دُونِهٖ",
            "خَلِيلِهٖ",
            "عِبَادِهٖ",
          ].map(withWaqf),
        ),
      };
      const class43 = (() => {
        let active = class43Viewers.hah;
        return {
          setTab(name) {
            active = class43Viewers[name] || class43Viewers.hah;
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

      function selectTab43(name) {
        const btns = class43Tabs.querySelectorAll(".tab-btn");
        btns.forEach((b) =>
          b.classList.toggle("active", b.dataset.tab === name),
        );
        class43.setTab(name);
      }


      const tabBtns43 = class43Tabs.querySelectorAll(".tab-btn");
      tabBtns43.forEach((b) =>
        b.addEventListener("click", () => selectTab43(b.dataset.tab)),
      );


// ---- page registration -----------------------------------------------
PageRegistry.register("class43", {
  title: "গোল হা",
  tabs: class43Tabs,
  wordMode: true,
  show: () => selectTab43("hah"),
  next: () => class43.next(),
  prev: () => class43.prev(),
});
