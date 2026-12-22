// 36th class – Madd-e-Lazim Kalimi (Kalimi), Madd-e-Lazim Harfi (Harfi),
      // and 36th class – Madd-e-Lazim Harfi (36th class) (three tabs)
      const class36Viewers = {
        kalimi: createWordViewer([
          "آٰلْـٰٔنَ",
        ]),
        "harfi-mukhaffaf": createWordViewer([
          "الٓمّٓ", "الٓمّٓرٰ", "طٰسٓمّٓ", "الٓمّٓصٓ",
        ]),
        "harfi-muthaqqal": createWordViewer([
          "يٰسٓ", "صٓ", "نٓ", "حٰمٓ", "كٓهٰيٰعصٓ", "الٓرٰ", "قٓ", "عٓسٓقٓ", "طٰسٓ",
        ]),
      };
      const class36 = (() => {
        let active = class36Viewers.kalimi;
        return {
          setTab(name) {
            active = class36Viewers[name] || class36Viewers.kalimi;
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

      function selectTab36(name) {
        const btns = class36Tabs.querySelectorAll(".tab-btn");
        btns.forEach((b) =>
          b.classList.toggle("active", b.dataset.tab === name),
        );
        class36.setTab(name);
        fitTextWhenReady();
      }

      const tabBtns36 = class36Tabs.querySelectorAll(".tab-btn");
      tabBtns36.forEach((b) =>
        b.addEventListener("click", () => selectTab36(b.dataset.tab)),
      );


// ---- page registration -----------------------------------------------
PageRegistry.register("class36", {
  title: "মাদ্দে লাযিম হারফী",
  tabs: class36Tabs,
  wordMode: true,
  show: () => selectTab36("kalimi"),
  next: () => class36.next(),
  prev: () => class36.prev(),
});
