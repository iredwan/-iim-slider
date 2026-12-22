// ==========================================================
      // Page 2: Advanced murakkab viewer with range + position filter
      // ==========================================================
      const advanced = (() => {
        let pool = [];
        let history = [];
        let index = -1;

        arabicLetters.forEach((item, i) => {
          startSelect.add(new Option(item.name, i));
          endSelect.add(new Option(item.name, i));
        });
        startSelect.value = 0;
        endSelect.value = arabicLetters.length - 1;

        const posNames = { initial: "শুরুর", medial: "মাঝের", final: "শেষের" };

        function generatePool() {
          let startIdx = parseInt(startSelect.value);
          let endIdx = parseInt(endSelect.value);
          if (startIdx > endIdx) [startIdx, endIdx] = [endIdx, startIdx];

          const selectedLetters = arabicLetters.slice(startIdx, endIdx + 1);
          const posFilter = positionSelect.value;
          const count = parseInt(countSelect.value);
          let list = [];

          // Several letters at once: random joined combinations
          if (count > 1) {
            for (let k = 0; k < 40; k++) {
              const picks = [];
              let bag = [];
              for (let j = 0; j < count; j++) {
                if (bag.length === 0) bag = shuffleArray(selectedLetters);
                picks.push(bag.pop());
              }
              list.push({ multi: picks });
            }
            return list;
          }

          selectedLetters.forEach((item) => {
            if (posFilter === "all") {
              Object.keys(item.forms).forEach((pos) => {
                list.push({
                  baseLetter: item.name,
                  char: item.forms[pos],
                  color: item.color,
                  posName: posNames[pos],
                });
              });
            } else {
              list.push({
                baseLetter: item.name,
                char: item.forms[posFilter],
                color: item.color,
                posName: posNames[posFilter],
              });
            }
          });

          return shuffleArray(list);
        }

        function show(item, direction) {
          if (item.multi) {
            renderLetter(
              item.multi.map((l) => l.name).join(""),
              "#0fdefa",
              direction,
            );
          } else {
            renderLetter(item.char, "#0fdefa", direction);
          }
        }

        function reset() {
          pool = generatePool();
          history = [];
          index = -1;
          next();
        }

        function next() {
          if (index < history.length - 1) {
            index++;
            show(history[index], "right");
            return;
          }
          if (pool.length === 0) pool = generatePool();
          const item = pool.pop();
          history.push(item);
          index++;
          show(item, "right");
        }

        function prev() {
          if (index > 0) {
            index--;
            show(history[index], "left");
          }
        }

        // শুরু/শেষ দুই পেজেই চলে, তাই যে পেজ খোলা সেটাই রিসেট হবে
        const resetCurrent = () =>
          currentPage === "simple" ? simple.reset() : reset();
        startSelect.addEventListener("change", resetCurrent);
        endSelect.addEventListener("change", resetCurrent);
        positionSelect.addEventListener("change", reset);
        countSelect.addEventListener("change", () => {
          // position filter only applies when showing a single letter
          positionSelect.disabled = parseInt(countSelect.value) > 1;
          reset();
        });

        return { reset, next, prev };
      })();


// ---- page registration -----------------------------------------------
PageRegistry.register("advanced", {
  title: "মুরাক্কাব ভিউয়ার | Pro",
  controls: "full",
  question: true,
  show: () => advanced.reset(),
  next: () => advanced.next(),
  prev: () => advanced.prev(),
});
