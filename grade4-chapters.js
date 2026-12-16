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
  hintSummary: "Ch 1: Shapes Around Us (2D, 3D, Prisms & Pyramids)",
  wordsMeaning: "2D Names & Why: Square = 4 equal straight sides; Rectangle = opposite sides equal; Triangle = 3 sides & 3 corners; Circle = round curved edge, 0 corners.",
  symbolAndUse: "3D Models & Names: Cylinder has circular ends & curved side; Prisms have matching end faces with rectangular sides; Pyramids have triangular faces meeting at a top point.",
  example: "Example on Board: Pointers and arrows show each shape and why it gets its name.",
  question: "Your Turn (Short Answer): Why is a Square called a Square, or why do Pyramids have a top point? Give a short answer.",
  hint: "Look at the arrow pointing to the Square (4 equal sides) or the Pyramid (triangular faces meeting at a top point).",
  pageCard: {
    badge: "PAGE 1 • SHAPES AROUND US",
    heading: "2D -> 3D (Prism / Pyramid)",
    caption: "Flat shapes & 3D solids",
    shape: "g4_shapes"
  },
  steps: [
    {
      title: "Step 1: 2D Shapes & Why Named",
      speakText: "Look at the arrows on the board. A square has 4 equal sides. A rectangle has opposite sides equal. A triangle has 3 sides, and a circle is round with no corners.",
      boardText: "1. 2D Shapes: Pointers show why each has its name",
      color: "#1d4ed8",
      showPage1: true,
      drawKind: "2d_set_labeled"
    },
    {
      title: "Step 2: 3D Cylinder",
      speakText: "The arrow points to the cylinder—it has two circular ends and a curved side around it.",
      boardText: "2. Cylinder: 2 circle ends + curved surface",
      color: "#047857",
      drawKind: "cylinder_labeled"
    },
    {
      title: "Step 3: 3D Prisms & Pyramids",
      speakText: "Arrows show the prism's matching ends and the pyramid's triangular faces meeting at one top point.",
      boardText: "3. Prism (matching ends) vs Pyramid (1 top point)",
      color: "#1e3a5f",
      drawKind: "prism_pyramid_labeled"
    },
    {
      title: "Step 4: Why Names Matter",
      speakText: "Naming shapes by their sides, corners, and faces helps us tell them apart quickly.",
      boardText: "4. Names match sides, corners & 3D structure",
      color: "#047857"
    },
    {
      title: "Step 5: Your Short Question",
      speakText: "Your turn. Why is a square called a square, or how is a pyramid different from a prism? Give a short answer.",
      boardText: "5. Your Turn: Give a short answer",
      color: "#dc2626"
    }
  ],
  checkKeywords: ["equal", "side", "corner", "pyramid", "prism", "cylinder", "square", "rectangle", "triangle", "circle", "face", "point", "top", "round"]
};
