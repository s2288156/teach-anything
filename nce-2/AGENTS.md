# nce-2 · 新概念英语 2 笔记

把个人 PDF 笔记整理为可顺序阅读、也可按课查阅的静态页面。

## 页面架构

```text
index.html               课程总览
lesson-01.html–lesson-96.html
                          每课一个独立页面
assets/course.css        共享样式与打印样式
assets/course.js         目录高亮、回到顶部、图片放大
images/lesson-NN/         本课截图，统一使用 WebP
GLOSSARY.md              本方向术语
```

页面不使用构建工具，不通过运行时请求加载正文；共享脚本只增强阅读体验。

## 内容约定

- 内容来源是个人 PDF 笔记，当前包含 Lesson 1–96：
  - `01 Lesson1 A private conversation_笔记等10篇笔记.pdf`（Lesson 1–10）
  - `11 Lesson11 One good turn deserves another_笔记等10篇笔记.pdf`（Lesson 11–20）
  - `21 Lesson21 Mad or not_笔记等10篇笔记.pdf`（Lesson 21–30）
  - `31 Lesson31 Success story_笔记等10篇笔记.pdf`（Lesson 31–40）
  - `41 Lesson41 Do you call that a hat_笔记等10篇笔记.pdf`（Lesson 41–50）
  - `51 Lesson51 Reward for virtue_笔记等10篇笔记.pdf`（Lesson 51–60）
  - `65 Lesson65 Jumbo versus the police_笔记等20篇笔记.pdf`（Lesson 61–80）
  - `81 Lesson81 Escape_笔记等16篇笔记.pdf`（Lesson 81–96）
- 每课固定包含学习目标、词汇、语言点／语法、课文、练习、小结；原笔记中的独有拓展内容保留在相应章节。
- 来源页码指原 PDF 的物理页码，写在对应内容块旁。
- 可靠提取的文字转为 HTML；无法可靠提取的截图保留为图片，并裁掉无关播放器界面和讲师画面。
- 原文的加粗、红色、下划线和圈画重点转换为语义强调，不抹平重点关系。
- 练习答案统一放在默认折叠的 `details.answer` 中；折叠区外的截图不能露出答案。
- 只修复文本层乱码、断行、重复符号和明显排版错误，不改写知识表述。

## 新增或更新一课

1. 先读 [GLOSSARY.md](GLOSSARY.md)，保持术语一致。
2. 对照原 PDF 逐页整理内容，确认图片、表格、练习和答案没有遗漏。
3. 复用共享样式与页面骨架，图片放到 `images/lesson-NN/` 并压缩为 WebP。
4. 更新课程总览中的课名、简介和来源页码。
5. 运行 `npm run check`，再用浏览器检查桌面、390px 窄屏、图片放大、答案折叠和打印预览。

## 验收要求

- 九十六课页面齐全，课号、英文课名和来源页码正确。
- 本地链接与图片存在，所有信息性图片有替代文字。
- 本地双击可读，浏览器控制台无报错。
- 390px 窄屏无横向溢出，表格只在自身容器内滚动。
- 打印时隐藏导航并展开答案，避免表格和图片被不必要地拆开。
