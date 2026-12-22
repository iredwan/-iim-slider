// Shared Arabic letter/color data and helpers.

      // ==========================================================
      // Shared base letter/color data (source of truth for both pages)
      // ==========================================================
      const arabicLetters = [
        {
          name: "ا",
          color: "#ec1a4c",
          forms: { initial: "ا", medial: "لا", final: "ـا" },
        },
        {
          name: "ب",
          color: "#60c9e6",
          forms: { initial: "بـ", medial: "ـبـ", final: "ـب" },
        },
        {
          name: "ت",
          color: "#60c9e6",
          forms: { initial: "تـ", medial: "ـتـ", final: "ـت" },
        },
        {
          name: "ث",
          color: "#60c9e6",
          forms: { initial: "ثـ", medial: "ـثـ", final: "ـث" },
        },
        {
          name: "ج",
          color: "#4cb648",
          forms: { initial: "جـ", medial: "ـجـ", final: "ـج" },
        },
        {
          name: "ح",
          color: "#60c9e6",
          forms: { initial: "حـ", medial: "ـحـ", final: "ـح" },
        },
        {
          name: "خ",
          color: "#60c9e6",
          forms: { initial: "خـ", medial: "ـخـ", final: "ـخ" },
        },
        {
          name: "د",
          color: "#4cb648",
          forms: { initial: "د", medial: "ـد", final: "ـد" },
        },
        {
          name: "ذ",
          color: "#4cb648",
          forms: { initial: "ذ", medial: "ـذ", final: "ـذ" },
        },
        {
          name: "ر",
          color: "#60c9e6",
          forms: { initial: "ر", medial: "ـر", final: "ـر" },
        },
        {
          name: "ز",
          color: "#60c9e6",
          forms: { initial: "ز", medial: "ـز", final: "ـز" },
        },
        {
          name: "س",
          color: "#4cb648",
          forms: { initial: "سـ", medial: "ـسـ", final: "ـس" },
        },
        {
          name: "ش",
          color: "#4cb648",
          forms: { initial: "شـ", medial: "ـشـ", final: "ـش" },
        },
        {
          name: "ص",
          color: "#4cb648",
          forms: { initial: "صـ", medial: "ـصـ", final: "ـص" },
        },
        {
          name: "ض",
          color: "#4cb648",
          forms: { initial: "ضـ", medial: "ـضـ", final: "ـض" },
        },
        {
          name: "ط",
          color: "#60c9e6",
          forms: { initial: "طـ", medial: "ـطـ", final: "ـط" },
        },
        {
          name: "ظ",
          color: "#60c9e6",
          forms: { initial: "ظـ", medial: "ـظـ", final: "ـظ" },
        },
        {
          name: "ع",
          color: "#4cb648",
          forms: { initial: "عـ", medial: "ـعـ", final: "ـع" },
        },
        {
          name: "غ",
          color: "#4cb648",
          forms: { initial: "غـ", medial: "ـغـ", final: "ـغ" },
        },
        {
          name: "ف",
          color: "#60c9e6",
          forms: { initial: "فـ", medial: "ـفـ", final: "ـف" },
        },
        {
          name: "ق",
          color: "#4cb648",
          forms: { initial: "قـ", medial: "ـقـ", final: "ـق" },
        },
        {
          name: "ك",
          color: "#4cb648",
          forms: { initial: "كـ", medial: "ـكـ", final: "ـك" },
        },
        {
          name: "ل",
          color: "#4cb648",
          forms: { initial: "لـ", medial: "ـلـ", final: "ـل" },
        },
        {
          name: "م",
          color: "#4cb648",
          forms: { initial: "مـ", medial: "ـمـ", final: "ـم" },
        },
        {
          name: "ن",
          color: "#4cb648",
          forms: { initial: "نـ", medial: "ـنـ", final: "ـن" },
        },
        {
          name: "و",
          color: "#4cb648",
          forms: { initial: "و", medial: "ـو", final: "ـو" },
        },
        {
          name: "ه",
          color: "#60c9e6",
          forms: { initial: "هـ", medial: "ـهـ", final: "ـه" },
        },
        {
          name: "ء",
          color: "#ec1a4c",
          forms: { initial: "ء", medial: "ء", final: "ء" },
        },
        {
          name: "ي",
          color: "#60c9e6",
          forms: { initial: "يـ", medial: "ـيـ", final: "ـي" },
        },
      ];

      const WAQF_MARK = " ۝";

      function shuffleArray(array) {
        let shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
      }

