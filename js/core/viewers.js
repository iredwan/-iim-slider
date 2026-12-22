// Reusable viewer factories (random word/letter viewers, tabbed pages).
      // ==========================================================
      // Word-practice viewer factory (random order, no repeats per round)
      // ==========================================================
      function createWordViewer(words) {
        const color = "#0fdefa";
        let pool = [];
        let history = [];
        let index = -1;

        function reset() {
          pool = shuffleArray(words);
          history = [];
          index = -1;
          next();
        }
        function next() {
          if (index < history.length - 1) {
            index++;
            renderLetter(history[index], color, "right");
            return;
          }
          if (pool.length === 0) pool = shuffleArray(words);
          const word = pool.pop();
          history.push(word);
          index++;
          renderLetter(word, color, "right");
        }
        function prev() {
          if (index > 0) {
            index--;
            renderLetter(history[index], color, "left");
          }
        }
        return { reset, next, prev };
      }

      // Adds the waqf-e-taam round mark after a word (29th, 30th & 31st class)
      const withWaqf = (w) => w + WAQF_MARK;


      // Reusable tab page: one random viewer per tab
      function createTabbedPage(tabsEl, viewers) {
        const btns = tabsEl.querySelectorAll(".tab-btn");
        let active = Object.values(viewers)[0];
        function select(name) {
          btns.forEach((b) =>
            b.classList.toggle("active", b.dataset.tab === name),
          );
          active = viewers[name] || Object.values(viewers)[0];
          active.reset();
        }
        btns.forEach((b) =>
          b.addEventListener("click", () => select(b.dataset.tab)),
        );
        return {
          select,
          reset: () => active.reset(),
          next: () => active.next(),
          prev: () => active.prev(),
        };
      }


      // 15th class – Jabr (verb forms)
      // Static viewer: fixed info content (14th class, tab 1)
      function createStaticViewer(html) {
        return {
          reset() {
            displayDiv.classList.remove("slide-from-right", "slide-from-left");
            displayDiv.style.fontSize = "";
            displayDiv.style.color = "";
            displayDiv.innerHTML = html;
          },
          next() {},
          prev() {},
        };
      }
