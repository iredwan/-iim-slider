// Letter rendering and auto-fit helpers (shared by every page).
      function renderLetter(char, color, direction) {
        displayDiv.classList.remove("slide-from-right", "slide-from-left");
        void displayDiv.offsetWidth; // reflow
        if (char.endsWith(WAQF_MARK)) {
          // word + small round waqf mark (half the letter size)
          displayDiv.textContent = char.slice(0, -WAQF_MARK.length) + " ";
          const mark = document.createElement("span");
          mark.className = "waqf";
          mark.textContent = "۝";
          displayDiv.appendChild(mark);
        } else {
          displayDiv.textContent = char;
        }
        displayDiv.style.color = color;
        if (direction === "right") displayDiv.classList.add("slide-from-right");
        else if (direction === "left")
          displayDiv.classList.add("slide-from-left");
        fitTextWhenReady();
      }

      // Shrink the text (never enlarge) so long words fit on one line
      function fitText() {
        displayDiv.style.fontSize = "";
        const avail = displayDiv.parentElement.clientWidth - 32;
        const w = Math.max(displayDiv.offsetWidth, displayDiv.scrollWidth);
        if (w > avail && w > 0) {
          const base = parseFloat(getComputedStyle(displayDiv).fontSize);
          displayDiv.style.fontSize =
            Math.floor((base * avail * 0.97) / w) + "px";
        }
      }

      // Ensure text fits after fonts are loaded
      function fitTextWhenReady() {
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(fitText);
        } else {
          // Fallback for older browsers
          requestAnimationFrame(() => requestAnimationFrame(fitText));
        }
      }

      window.addEventListener("resize", fitText);

      // Letters between the "শুরু" and "শেষ" selections (shared by both pages)
      function selectedLetters() {
        let a = parseInt(startSelect.value);
        let b = parseInt(endSelect.value);
        if (isNaN(a)) a = 0;
        if (isNaN(b)) b = arabicLetters.length - 1;
        if (a > b) [a, b] = [b, a];
        return arabicLetters.slice(a, b + 1);
      }

