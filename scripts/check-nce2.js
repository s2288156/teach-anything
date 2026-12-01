#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const COURSE = path.join(ROOT, "nce-2");
const LESSONS = [
  { number: 1, title: "A private conversation", start: 1, end: 32 },
  { number: 2, title: "Breakfast or lunch", start: 33, end: 57 },
  { number: 3, title: "Please send me a card", start: 58, end: 79 },
  { number: 4, title: "An exciting trip", start: 80, end: 109 },
  { number: 5, title: "No wrong numbers", start: 110, end: 141 },
  { number: 6, title: "Percy Buttons", start: 142, end: 165 },
  { number: 7, title: "Too late", start: 166, end: 196 },
  { number: 8, title: "The best and the worst", start: 197, end: 221 },
  { number: 9, title: "A cold welcome", start: 222, end: 252 },
  { number: 10, title: "Not for jazz", start: 253, end: 271 },
  { number: 11, title: "One good turn deserves another", start: 1, end: 34 },
  { number: 12, title: "Goodbye and good luck", start: 35, end: 49 },
  { number: 13, title: "The Greenwood Boys", start: 50, end: 70 },
  { number: 14, title: "Do you speak English", start: 71, end: 100 },
  { number: 15, title: "Good news", start: 101, end: 123 },
  { number: 16, title: "A polite request", start: 124, end: 141 },
  { number: 17, title: "Always young", start: 142, end: 167 },
  { number: 18, title: "He often does this!", start: 168, end: 185 },
  { number: 19, title: "Sold out", start: 186, end: 207 },
  { number: 20, title: "One man in a boat", start: 208, end: 237 },
  { number: 21, title: "Mad or not", start: 1, end: 24 },
  { number: 22, title: "A glass envelope", start: 25, end: 54 },
  { number: 23, title: "A new house", start: 55, end: 76 },
  { number: 24, title: "It could be worse", start: 77, end: 91 },
  { number: 25, title: "Do the English speak English", start: 92, end: 118 },
  { number: 26, title: "The best art critics", start: 119, end: 132 },
  { number: 27, title: "A wet night", start: 133, end: 152 },
  { number: 28, title: "No parking", start: 153, end: 175 },
  { number: 29, title: "Taxi!", start: 176, end: 200 },
  { number: 30, title: "Football or polo", start: 201, end: 222 },
  { number: 31, title: "Success story", start: 1, end: 19 },
  { number: 32, title: "Shopping made easy", start: 20, end: 53 },
  { number: 33, title: "Out of the darkness", start: 54, end: 81 },
  { number: 34, title: "Quick work", start: 82, end: 104 },
  { number: 35, title: "Stop thief!", start: 105, end: 128 },
  { number: 36, title: "Across the Channel", start: 129, end: 158 },
  { number: 37, title: "The Olympic Games", start: 159, end: 181 },
  { number: 38, title: "Everything except the weather", start: 182, end: 197 },
  { number: 39, title: "Am I all right", start: 198, end: 227 },
  { number: 40, title: "Food and talk", start: 228, end: 256 },
  { number: 41, title: "Do you call that a hat", start: 1, end: 25 },
  { number: 42, title: "Not very musical", start: 26, end: 54 },
  { number: 43, title: "Over the South Pole", start: 55, end: 83 },
  { number: 44, title: "Through the forest", start: 84, end: 116 },
  { number: 45, title: "A clear conscience", start: 117, end: 154 },
  { number: 46, title: "Expensive and uncomfortable", start: 155, end: 188 },
  { number: 47, title: "A thirsty ghost", start: 189, end: 230 },
  { number: 48, title: "Did you want to tell me something", start: 231, end: 266 },
  { number: 49, title: "The end of a dream", start: 267, end: 306 },
  { number: 50, title: "Taken for a ride", start: 307, end: 336 },
  { number: 51, title: "Reward for virtue", start: 1, end: 25 },
  { number: 52, title: "A pretty carpet", start: 26, end: 52 },
  { number: 53, title: "Hot snake", start: 53, end: 84 },
  { number: 54, title: "Sticky fingers", start: 85, end: 115 },
  { number: 55, title: "Not a gold mine", start: 116, end: 157 },
  { number: 56, title: "Faster than sound!", start: 158, end: 191 },
  { number: 57, title: "Can I help you, madam", start: 192, end: 221 },
  { number: 58, title: "A blessing in disguise", start: 222, end: 253 },
  { number: 59, title: "In or out", start: 254, end: 278 },
  { number: 60, title: "The future", start: 279, end: 314 },
  { number: 61, title: "Trouble with the Hubble", start: 562, end: 601 },
  { number: 62, title: "After the fire", start: 602, end: 643 },
  { number: 63, title: "She was not amused", start: 644, end: 660 },
  { number: 64, title: "The Channel Tunnel", start: 661, end: 696 },
  { number: 65, title: "Jumbo versus the police", start: 1, end: 18 },
  { number: 66, title: "Sweet as honey!", start: 19, end: 61 },
  { number: 67, title: "Volcanoes", start: 62, end: 93 },
  { number: 68, title: "Persistent", start: 94, end: 124 },
  { number: 69, title: "But not murder!", start: 125, end: 169 },
  { number: 70, title: "Red for danger", start: 170, end: 219 },
  { number: 71, title: "A famous clock", start: 220, end: 248 },
  { number: 72, title: "A car called Bluebird", start: 249, end: 282 },
  { number: 73, title: "The record-holder", start: 283, end: 333 },
  { number: 74, title: "Out of the limelight", start: 334, end: 360 },
  { number: 75, title: "SOS", start: 361, end: 387 },
  { number: 76, title: "April Fool's Day", start: 388, end: 430 },
  { number: 77, title: "A successful operation", start: 431, end: 465 },
  { number: 78, title: "The last one", start: 466, end: 492 },
  { number: 79, title: "By air", start: 493, end: 530 },
  { number: 80, title: "The Crystal Palace", start: 531, end: 561 },
  { number: 81, title: "Escape", start: 1, end: 10 },
  { number: 82, title: "Monster or fish", start: 11, end: 54 },
  { number: 83, title: "After the elections", start: 55, end: 91 },
  { number: 84, title: "On strike", start: 92, end: 130 },
  { number: 85, title: "Never too old to learn", start: 131, end: 164 },
  { number: 86, title: "Out of control", start: 165, end: 202 },
  { number: 87, title: "A perfect alibi", start: 203, end: 234 },
  { number: 88, title: "Trapped in a mine", start: 235, end: 269 },
  { number: 89, title: "A slip of the tongue", start: 270, end: 304 },
  { number: 90, title: "What's for supper", start: 305, end: 323 },
  { number: 91, title: "Three men in a basket", start: 324, end: 345 },
  { number: 92, title: "Asking for trouble", start: 346, end: 375 },
  { number: 93, title: "A noble gift", start: 376, end: 396 },
  { number: 94, title: "Future champions", start: 397, end: 433 },
  { number: 95, title: "A fantasy", start: 434, end: 466 },
  { number: 96, title: "The dead return", start: 467, end: 495 },
];
const REQUIRED_SECTIONS = [
  "goals",
  "vocabulary",
  "language",
  "text",
  "exercises",
  "summary",
];

const sourceFileFor = (number) => {
  if (number <= 10) return "01 Lesson1 A private conversation_笔记等10篇笔记.pdf";
  if (number <= 20) return "11 Lesson11 One good turn deserves another_笔记等10篇笔记.pdf";
  if (number <= 30) return "21 Lesson21 Mad or not_笔记等10篇笔记.pdf";
  if (number <= 40) return "31 Lesson31 Success story_笔记等10篇笔记.pdf";
  if (number <= 50) return "41 Lesson41 Do you call that a hat_笔记等10篇笔记.pdf";
  if (number <= 60) return "51 Lesson51 Reward for virtue_笔记等10篇笔记.pdf";
  if (number <= 80) return "65 Lesson65 Jumbo versus the police_笔记等20篇笔记.pdf";
  return "81 Lesson81 Escape_笔记等16篇笔记.pdf";
};

const errors = [];
const fileFor = (number) =>
  path.join(COURSE, `lesson-${String(number).padStart(2, "0")}.html`);

function read(file) {
  if (!fs.existsSync(file)) {
    errors.push(`缺少文件：${path.relative(ROOT, file)}`);
    return "";
  }
  return fs.readFileSync(file, "utf8");
}

function attr(tag, name) {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i"));
  return match ? match[1] : "";
}

const index = read(path.join(COURSE, "index.html"));
for (const lesson of LESSONS) {
  const href = `lesson-${String(lesson.number).padStart(2, "0")}.html`;
  if (!index.includes(`href="${href}"`)) {
    errors.push(`课程总览缺少 ${href}`);
  }
}

for (const lesson of LESSONS) {
  const file = fileFor(lesson.number);
  const html = read(file);
  if (!html) continue;
  const name = path.relative(ROOT, file);
  const pad = String(lesson.number).padStart(2, "0");

  if (!html.includes('<html lang="zh-CN">')) errors.push(`${name}: 缺少中文语言标记`);
  if (!html.includes(`Lesson ${lesson.number}`) || !html.includes(lesson.title)) {
    errors.push(`${name}: 标题未包含课号或英文课名`);
  }
  if (!html.includes('href="assets/course.css"')) errors.push(`${name}: 缺少共享样式`);
  if (!html.includes('src="assets/course.js"')) errors.push(`${name}: 缺少共享脚本`);
  for (const className of ["lesson-layout", "lesson-content", "lesson-nav", "site-footer"]) {
    if (!html.includes(`class="${className}"`)) errors.push(`${name}: 缺少 .${className} 结构`);
  }
  if (!html.includes('href="index.html"')) errors.push(`${name}: 缺少课程总览链接`);
  if (!html.includes(sourceFileFor(lesson.number))) {
    errors.push(`${name}: 来源文件名不正确`);
  }
  if (!html.includes(`data-source-start="${lesson.start}"`)) {
    errors.push(`${name}: 来源起始页应为 ${lesson.start}`);
  }
  if (!html.includes(`data-source-end="${lesson.end}"`)) {
    errors.push(`${name}: 来源结束页应为 ${lesson.end}`);
  }

  for (const id of REQUIRED_SECTIONS) {
    if (!html.includes(`id="${id}"`)) errors.push(`${name}: 缺少章节 #${id}`);
  }

  if (lesson.number !== 20 && !html.includes('class="answer"')) {
    errors.push(`${name}: 缺少折叠答案`);
  }
  const sourcePages = [...html.matchAll(/data-source-page="(\d+)"/g)].map((match) => Number(match[1]));
  if (!sourcePages.length) errors.push(`${name}: 缺少来源页码`);
  if (sourcePages.some((page) => page < lesson.start || page > lesson.end)) {
    errors.push(`${name}: 来源页码超出 ${lesson.start}–${lesson.end}`);
  }

  if (lesson.number > 1) {
    const previous = `lesson-${String(lesson.number - 1).padStart(2, "0")}.html`;
    if (!html.includes(`href="${previous}"`)) errors.push(`${name}: 缺少上一课链接`);
  }
  if (lesson.number < LESSONS.length) {
    const next = `lesson-${String(lesson.number + 1).padStart(2, "0")}.html`;
    if (!html.includes(`href="${next}"`)) errors.push(`${name}: 缺少下一课链接`);
  }

  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = match[0];
    if (tag.includes("lightbox-image")) continue;
    const src = attr(tag, "src");
    const alt = attr(tag, "alt");
    if (!alt.trim()) errors.push(`${name}: 图片缺少替代文字`);
    if (!src.startsWith(`images/lesson-${pad}/`) || !src.endsWith(".webp")) {
      errors.push(`${name}: 图片路径或格式不符合约定：${src || "空"}`);
    }
    if (src && !fs.existsSync(path.resolve(path.dirname(file), src))) {
      errors.push(`${name}: 图片不存在：${src}`);
    }
  }
}

const rootIndex = read(path.join(ROOT, "index.html"));
if (!rootIndex.includes('href="nce-2/index.html"')) {
  errors.push("根目录缺少 nce-2 入口");
}

const workflow = read(path.join(ROOT, ".github", "workflows", "pages.yml"));
if (!workflow.includes('"nce-2/**"') || !workflow.includes("cp -r nce-2 _site/nce-2")) {
  errors.push("Pages 工作流未包含 nce-2");
}

if (errors.length) {
  console.error(`nce-2 检查失败：${errors.length} 处问题`);
  for (const error of errors) console.error(`  ${error}`);
  process.exit(1);
}

console.log(`nce-2 检查通过：${LESSONS.length} 课页面、章节、图片、答案与导航齐全`);
