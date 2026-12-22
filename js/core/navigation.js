// Shared swipe + keyboard + button navigation, routed to the active page.
      // ==========================================================
      // Shared swipe + keyboard navigation, routed to active page
      // ==========================================================
      // currentViewer() lives in router.js — it is registry-driven
      // (PageRegistry.get(currentPage)), so every newly registered page
      // automatically gets working next/prev navigation. Never re-declare
      // it here with a hardcoded page list: a later script tag would
      // override router.js and break navigation for unlisted pages.
      function goNext() {
        currentViewer().next();
      }
      function goPrev() {
        currentViewer().prev();
      }

      let touchStartX = 0;
      let touchEndX = 0;

      document.addEventListener(
        "touchstart",
        (e) => {
          if (
            e.target.closest(".controls-container") ||
            e.target.closest(".drawer") ||
            e.target.closest(".topbar") ||
            e.target.closest(".nav-buttons") ||
            e.target.closest(".tabs")
          )
            return;
          touchStartX = e.changedTouches[0].screenX;
        },
        false,
      );

      document.addEventListener(
        "touchend",
        (e) => {
          if (
            e.target.closest(".controls-container") ||
            e.target.closest(".drawer") ||
            e.target.closest(".topbar") ||
            e.target.closest(".nav-buttons") ||
            e.target.closest(".tabs")
          )
            return;
          touchEndX = e.changedTouches[0].screenX;
          handleSwipe();
        },
        false,
      );

      function handleSwipe() {
        const swipeDistance = touchEndX - touchStartX;
        const threshold = 40;
        if (swipeDistance < -threshold) goNext();
        else if (swipeDistance > threshold) goPrev();
      }

      document.getElementById("btn-left").addEventListener("click", goNext);
      document.getElementById("btn-right").addEventListener("click", goPrev);

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          closeDrawer();
          return;
        }
        if (e.key === "ArrowLeft") goNext();
        else if (e.key === "ArrowRight") goPrev();
      });

      // Browser back/forward hash routing is handled in main.js using the
      // PageRegistry — no hardcoded page list here, so new classes work
      // automatically.

