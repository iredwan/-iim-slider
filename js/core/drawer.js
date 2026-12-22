// Side drawer open/close + menu item clicks.
      // ==========================================================
      // Drawer open/close logic
      // ==========================================================
      function openDrawer() {
        drawer.classList.add("open");
        overlay.classList.add("open");
      }
      function closeDrawer() {
        drawer.classList.remove("open");
        overlay.classList.remove("open");
      }
      menuToggle.addEventListener("click", openDrawer);
      drawerClose.addEventListener("click", closeDrawer);
      overlay.addEventListener("click", closeDrawer);

      drawerItems.forEach((item) => {
        item.addEventListener("click", () => {
          drawerItems.forEach((i) => i.classList.remove("active"));
          item.classList.add("active");
          switchPage(item.dataset.page);
          closeDrawer();
        });
      });
