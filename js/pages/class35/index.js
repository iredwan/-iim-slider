// 35th class – Madd-e-Lazim Kalimi Muthaqqal
      const class35 = createWordViewer([
        "دَآبَّةٌ",
        "حَآجَّ",
        "اَلصَّآخَّةُ",
        "اَلطَّآمَّةُ",
        "اَلضَّآلِّيْنَ",
        "لَضَآلُّوْنَ",
        "اَلْحَآقَّةُ",
        "مَا الْحَآقَّةُ",
        "كَآفَّةً",
        "جَآ نٌّ",
        "تَاْمُرُوْٓنِّیْ",
        "اَتُحَآجُّوْٓنِّیْ",
        "وَ لَا تَحٰٓضُّوْنَ",
        "وَالصَّآفَّاتِ",
      ]);


// ---- page registration -----------------------------------------------
PageRegistry.register("class35", {
  title: "মাদ্দে লাযিম কিলমী মুসাক্কাল",
  wordMode: true,
  show: () => class35.reset(),
  next: () => class35.next(),
  prev: () => class35.prev(),
});
