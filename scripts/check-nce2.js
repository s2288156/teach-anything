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
];
const REQUIRED_SECTIONS = [
  "goals",
  "vocabulary",
  "language",
  "text",
  "exercises",
  "summary",
];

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
  if (!html.includes('href="index.html"')) errors.push(`${name}: 缺少课程总览链接`);
  if (!html.includes(`data-source-start="${lesson.start}"`)) {
    errors.push(`${name}: 来源起始页应为 ${lesson.start}`);
  }
  if (!html.includes(`data-source-end="${lesson.end}"`)) {
    errors.push(`${name}: 来源结束页应为 ${lesson.end}`);
  }

  for (const id of REQUIRED_SECTIONS) {
    if (!html.includes(`id="${id}"`)) errors.push(`${name}: 缺少章节 #${id}`);
  }

  if (!html.includes('class="answer"')) errors.push(`${name}: 缺少折叠答案`);
  if (!html.includes("data-source-page=")) errors.push(`${name}: 缺少来源页码`);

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

console.log("nce-2 检查通过：10 课页面、章节、图片、答案与导航齐全");
