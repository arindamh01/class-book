# Class Book

A technical reference in professional English, with a Bengali explanation behind every definition and section. Built for a technical reader who must be able to explain each idea aloud: in a discussion, to a colleague, or to a student. Astro + Starlight, published by GitHub Actions to https://arindamh01.github.io/class-book/ on every push to `main`.

## This repo is PUBLIC
Anyone can read every file and the whole git history. Never add here:
- answer keys, MCQ answers, model answers to review questions, test solutions
- trainer notes or raw source notes
- student names, marks, contact details or any personal data
- local file system paths
- real names of students, usernames, computer names or any other identifying detail copied from a screenshot or message a student sent. When a real error or output is useful, copy the text but replace every identifying detail with a made-up one (for example `student@DESKTOP-AB12CD3`, `/home/student`, `meera`). Check this before every push.
- university course codes or "Unit 3"-style labels

Those belong in the private trainer repo, checked out next to this folder as `../class-book-trainer`.

**One exception, decided by the owner on 18 December 2026:** self-marking practice quizzes under `public/practice/` contain their own answers and explanations, because they run in the student's browser. They are for learning, never for an examination. Chapter practice questions and review questions still have no answers here, and graded tests and their keys stay in the trainer repo.

## Commands
- `npm run dev` : preview at http://localhost:4321/class-book/ (search does not work in dev)
- `npm run build` : must pass before every commit; it also validates internal links
- `npm run preview` : serve the built site, search included

## Layout
- `src/data/syllabus.json` : the single list of subjects, units and topics. The sidebar and each table of contents come from it. A topic is "Ready" when it has a `slug`.
- `src/content/docs/<subject>/<chapter>.mdx` : chapters
- `src/content/docs/glossary.md`, `whats-new.md`
- `src/components/` : `Level`, `Bn`, `Explain`, `Checklist`, `Contents`, `Subjects`, `HeaderActions`
- `templates/chapter.mdx` : starting point for a new chapter

## Content and syllabus
The book is generic technical knowledge, not a course. The topic list follows the teacher's syllabuses, which are kept in the private trainer repo (`sources/`). Never invent a topic. If something is missing, say so and ask.

## Voice: professional English, human tone
- Plain, precise, professional English. Short sentences. Define a term the first time it appears.
- Write the way a good engineer would explain it across a table: direct, concrete, no padding, no textbook stiffness ("Let us now consider...").
- Prefer a concrete example or analogy to an abstract statement.
- Each chapter has a **"Say it in conversation"** box (`<Explain>`): 2 to 4 sentences, in quotes, that the reader can say aloud as is, in under 30 seconds.
- **Never leave an option, flag or symbol unexplained.** The first time a command appears with an option (`-s`, `-aG`, `--help`), say what each letter stands for, why you would use it, and, where the same letter means something else in another command, say that too. Do not assume a reader knows what `-d` or `-D` means.
- Be accurate. Correct mistakes in source notes; do not copy them. Verify facts and dates.

## Bengali
- Every definition and every section has a Bengali explanation in `<Bn>`, placed straight after the English. Bengali is in Bengali script; technical terms stay in English. Simple words; address the reader as "তুমি".
- The Bengali is an explanation, not a word-for-word translation. It must make sense on its own.
- Leave a blank line after `<Bn>` and before `</Bn>` so the Markdown inside renders.
- The Bengali boxes are closed by default; the header switch opens them all. Search indexes their text.

## Every chapter has, in this order
1. `<Level level="basic|intermediate|advanced" />` and an opening hook (a question or scenario). No course code, no unit number.
2. Definitions and explanation, each followed by `<Bn>`
3. `<Explain>` box
4. Analogy or real-life example
5. Diagram (Mermaid)
6. Intermediate and Advanced sections, each with its own `<Level>`
7. Code
8. Lab with **expected output**
9. Common mistakes (table)
10. Practice questions (multiple choice; questions and options only, no answers)
11. Review questions (short and long; no model answers)
12. Summary
13. `<Checklist id="<subject>/<chapter>" items={[...]} />`

Setup guides (for example WSL) are not chapters: they may skip the practice and review questions, but keep the `<Bn>` boxes, the checklist and real-life explanations of every command.

## Rules that keep the build and the site working
- **Run every code sample** and paste the real output. Linux commands: test in an Ubuntu container (`docker run --rm ubuntu:26.04`); SQL: MySQL 8.4 container; JavaScript: Node. If something could not be run, tell the user.
- Internal links are absolute and include the base: `/class-book/linux/introduction-to-linux/`.
- Add each new term to the glossary (one row, alphabetical, with a Bengali column).
- Changing a checklist item's text resets that tick in readers' browsers.
- Add a dated entry at the top of `whats-new.md` after adding or changing content.
- Commit and push only when the user asks. Before pushing, read the diff and check the PUBLIC list above.
