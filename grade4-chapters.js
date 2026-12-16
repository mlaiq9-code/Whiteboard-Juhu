window.GRADE_CHAPTERS = window.GRADE_CHAPTERS || {};
window.GRADE_PROMPTS = window.GRADE_PROMPTS || {};

window.GRADE_CHAPTERS["4"] = {
  "Maths": [
    "Chapter 1: Shapes Around Us",
    "Chapter 2: Fun with Numbers",
    "Chapter 3: Patterns"
  ],
  "Science": ["Chapter 1: Living & Non-Living", "Chapter 2: Plants Around Us"],
  "Social": ["Chapter 1: My Family & Neighbourhood", "Chapter 2: Maps & Directions"],
  "English": ["Unit 1: Little Explorers", "Unit 2: Kindness & Courage"],
  "Hindi": ["पाठ 1: हमारी दुनिया", "पाठ 2: समझदारी की बात"]
};

window.GRADE_PROMPTS["4"] = window.GRADE_PROMPTS["4"] || {};
window.GRADE_PROMPTS["4"]["Maths"] = {
  hintSummary: "Ch 1: Shapes Around Us (Square, Prism & Pyramid)",
  wordsMeaning: "Why 'Square'? 4 equal sides and 4 right-corner angles. 2D shapes are flat; 3D solids have depth, faces, edges, and corners.",
  symbolAndUse: "Prism vs. Pyramid: A Prism has two matching bases with rectangular sides; a Pyramid has a base with triangular sides meeting at one top point (Apex).",
  example: "Board Study: Square origin, Prism vs. Pyramid with dashed hidden edges, and a quick Summary note.",
  question: "Your Turn (Short Answer): What is the main difference between a Prism and a Pyramid, or why is a Square called a Square? Give a short answer.",
  hint: "Notice how a Prism keeps two matching bases while a Pyramid tapers to a single top point (apex).",
  pageCard: {
    badge: "PAGE 1 • SHAPES AROUND US",
    heading: "2D -> 3D Solids",
    caption: "Square, Prism & Pyramid",
    shape: "g4_shapes"
  },
  steps: [
    {
      title: "Heading: Why 'Square' & 2D Shapes",
      speakText: "Let us write this cleanly like a study board. A square has four equal straight sides and four corners, while rectangles have opposite sides equal.",
      boardText: "Why 'Square'? 4 equal sides & 4 corners",
      fontStyle: "title",
      color: "#1f2937",
      showPage1: true
    },
    {
      title: "Prism vs. Pyramid",
      speakText: "Look at the two 3D solids on the right. A prism has two matching bases, while a pyramid has triangular faces meeting at one top apex.",
      boardText: "• Prism: 2 matching bases, straight sides",
      fontStyle: "body",
      color: "#374151",
      drawKind: "aha_prism_pyramid"
    },
    {
      title: "Pyramid Detail",
      speakText: "Every side face of a pyramid rises up to meet at a single point at the top called the apex.",
      boardText: "• Pyramid: 1 base, sides meet at apex",
      fontStyle: "body",
      color: "#374151"
    },
    {
      title: "Summary Card",
      speakText: "Here is a neat summary card on the board to keep the main points clear.",
      boardText: "• Dashed lines show hidden back edges",
      fontStyle: "body",
      color: "#374151",
      drawKind: "aha_summary_card"
    },
    {
      title: "Your Short Question",
      speakText: "Your turn. How do you tell a prism and a pyramid apart at a glance? Give a short answer.",
      boardText: "Your Turn: Prism vs Pyramid — short answer?",
      fontStyle: "accent",
      color: "#1d4ed8"
    }
  ],
  checkKeywords: ["base", "apex", "top", "point", "equal", "side", "corner", "prism", "pyramid", "square", "rectangle", "triangle", "circle"]
};
