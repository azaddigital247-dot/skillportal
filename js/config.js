/* ============================================================
   CONFIG: shob data, color, font size ekhane change korun.
   Unit: px (A4 page = 794 x 1123 px)

   Prottek text e:
     text   = lekha
     color  = rong (hex code, jemon "#22a73a")
     size   = font size
     weight = "400" normal, "700" bold
     style  = "normal" ba "italic"
     align  = "left" | "center" | "right"
     top    = upor theke doori
   ============================================================ */
const CONFIG = {

  /* ---------- PAGE ---------- */
  page: {
    width: 1000,
    height: 1123,
    background: "#ffffff",
    fontFamily: "Calibri, 'Segoe UI', Arial, sans-serif"
  },

 
  /* ---------- LOGOS ---------- */
  logos: [
    {
      label: "logo-1.png",
      src: "/logo-1.png",
      left: 96,
      top: 4,
      width: 55,
      height: 55,
      borderColor: "#cccccc",
      fontSize: 10,
      color: "#777777"
    },
    {
      label: "logo-2.png",
      src: "/logo-2.png",
      right: 96,
      top: 4,
      width: 55,
      height: 55,
      borderColor: "#cccccc",
      fontSize: 10,
      color: "#777777"
    }
  ],


  /* ---------- HEADER ---------- */
  header: [
    { text: "Mandal Traders International", top: 60,  size: 18, color: "#333333", weight: "500", style: "normal", align: "center" },
    { text: "Independent Training Provider", top: 100, size: 24, color: "#22a73a", weight: "500", style: "normal", align: "center" },
    { text: "Independent Training Record",   top: 128, size: 18, color: "#222222", weight: "700", style: "normal", align: "center" }
  ],

  /* ---------- TITLE ---------- */
  title: [
    { text: "Independent Training Certificate",             top: 198, size: 30, color: "#222222", weight: "700", style: "normal", align: "center" },
    { text: "On",                                           top: 234, size: 21, color: "#222222", weight: "500", style: "normal", align: "center" },
    { text: "Food Processing, Internal introductory level", top: 258, size: 24, color: "#222222", weight: "700", style: "normal", align: "center" }
  ],

  /* ---------- STUDENT ---------- */
  student: [
    { text: "is awarded to", top: 368, size: 18, color: "#222222", weight: "500", style: "italic", align: "center" },
    { text: "DEMO STUDENT",  top: 391, size: 24, color: "#222222", weight: "700", style: "normal", align: "center" }
  ],

  /* ---------- COMPETENCY LIST ---------- */
  competencies: {
    top: 430,
    left: 112,
    introText: "For successful completion of the following independent training competencies:",
    introSize: 24, introColor: "#222222", introWeight: "550", introStyle: "italic", introGap: 22,

    itemSize: 13, itemColor: "#222222", itemWeight: "550", itemStyle: "italic",
    itemGap: 26,                 // dui item er majher doori

    checkSymbol: "✓",
    checkBoxSize: 18, checkSize: 14, checkColor: "#111111",
    checkBorderColor: "#222222", checkBorderWidth: 2.0, checkRadius: 3,
    textGap: 12,

    // Item add/remove: ekta line add ba delete korun
    items: [
      "Receive and Respond to Workplace Instructions",
      "Work in the Food Industry",
      "Interpret Food Processing, Raw Materials and Ingredients",
      "Perform Basic Food Packaging",
      "Follow Quality and Food Safety Procedure",
      "Perform Process in a Production System",
      "Work in a Team Environment",
      "Apply Occupational Safety and Health (OSH) Practices at Workplace"
    ]
  },

  /* ---------- FOOTER ---------- */
  footerLeft: {
    left: 96, top: 800, gap: 6,
    lines: [
      { text: "Serial No. : DEMO-001",                       size: 12, color: "#222222", weight: "500", style: "italic" },
      { text: "Registration No : DEMO-REG-001",              size: 12, color: "#222222", weight: "500", style: "italic" },
      { text: "Result Published on : 15 December 2026",      size: 12, color: "#222222", weight: "500", style: "italic" },
      { text: "Valid until : 15 December 2029",              size: 12, color: "#222222", weight: "500", style: "italic" }
    ]
  },
  footerRight: {
    right: 96, top: 830, width: 240, gap: 8, align: "center",
    lines: [
      { text: "Authorized representative", size: 12, color: "#222222", weight: "500", style: "italic" },
      { text: "Training Coordinator",      size: 15, color: "#222222", weight: "700", style: "italic" }
    ]
  }
};
