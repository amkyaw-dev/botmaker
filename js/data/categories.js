/* ============================================================
   Lesson Categories (icon = SVG icon name)
   ============================================================ */
const CATEGORIES = [
  { id: 'basics',   name: 'Bot အခြေခံ',        icon: 'bot',      range: [1, 10]  },
  { id: 'keyboard', name: 'Keyboard & Menu',  icon: 'keyboard', range: [11, 15] },
  { id: 'database', name: 'Database',         icon: 'database', range: [16, 20] },
  { id: 'advanced', name: 'Advanced',         icon: 'bolt',     range: [21, 25] },
  { id: 'devops',   name: 'Deploy & Security', icon: 'rocket',   range: [26, 30] },
];

function getCategoryForLesson(id) {
  return CATEGORIES.find((c) => id >= c.range[0] && id <= c.range[1]) || null;
}

function getCategoryById(catId) {
  return CATEGORIES.find((c) => c.id === catId) || null;
}
