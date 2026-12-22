const simple = (() => {
        let pool = [];
        let history = [];
        let index = -1;

        function reset() {
          pool = shuffleArray(selectedLetters());
          history = [];
          index = -1;
          next();
        }

        function next() {
          if (index < history.length - 1) {
            index++;
            const item = history[index];
            renderLetter(item.name, item.color, "right");
            return;
          }
          if (pool.length === 0) pool = shuffleArray(selectedLetters());
          const item = pool.pop();
          history.push(item);
          index++;
          renderLetter(item.name, item.color, "right");
        }

        function prev() {
          if (index > 0) {
            index--;
            const item = history[index];
            renderLetter(item.name, item.color, "left");
          }
        }

        return { reset, next, prev };
      })();


// ---- page registration -----------------------------------------------
PageRegistry.register("simple", {
  title: "২৯ হরফ ভিউয়ার",
  controls: "range-only",
  show: () => simple.reset(),
  next: () => simple.next(),
  prev: () => simple.prev(),
});
