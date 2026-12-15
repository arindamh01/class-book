# Class Book

A Bengali + English digital textbook for college students. Astro + Starlight, published by GitHub Actions to https://arindamh01.github.io/class-book/ on every push to `main`.

## This repo is PUBLIC
Students can read every file and the whole git history. Never add here:
- answer keys, MCQ answers, test papers' solutions, model answers to exam questions
- trainer notes or raw source notes
- student names, marks, contact details, or any personal data
- local file system paths

Those belong in the private trainer repo, checked out next to this folder as `../class-book-trainer`.

## Commands
- `npm run dev` : preview at http://localhost:4321/class-book/ (search does not work in dev)
- `npm run build` : must pass before every commit; it also validates internal links
- `npm run preview` : serve the built site, search included

## Layout
- `src/data/syllabus.json` : the single list of subjects, units and topics. The sidebar and each table of contents come from it. A topic is "Ready" when it has a `slug`.
- `src/content/docs/<subject>/<chapter>.mdx` : chapters
- `src/content/docs/glossary.md`, `whats-new.md`
- `src/components/` : `Level`, `SayIt`, `Checklist`, `Contents`, `Subjects`
- `templates/chapter.mdx` : starting point for a new chapter

## Syllabus
`syllabus` strings and topic lists come from the university syllabus and the teacher's own roadmaps. Never invent a unit or syllabus item. If something is missing, say so and ask. The `Web` subject has no university code.

## Writing style
- Explain in **বাংলা script**; keep technical words in **English** (Operating System, kernel, loop). Do not transliterate Bengali into Latin letters.
- Simple, short sentences. Start from zero: explain every new word the first time it appears.
- Address the student as "তুমি".
- Real-life examples from daily life in India (kitchen, tea shop, library, college).
- Exam questions and "Say it in English" are in simple English or the mix the exam uses; a student should be able to speak the "Say it in English" box aloud in under 30 seconds.
- Correct mistakes in source notes; do not copy them. Verify facts and dates.

## Every chapter has, in this order
1. `<Level level="basic|intermediate|advanced" />` and the unit / class line
2. সহজ ব্যাখ্যা, followed by `<SayIt>`
3. Real-life example
4. Diagram (Mermaid)
5. Intermediate and Advanced sections, each with its own `<Level>`
6. Code
7. Lab with **expected output**
8. Common mistakes (table)
9. MCQ practice (questions and options only, no answers)
10. Exam questions (no model answers)
11. Summary
12. `<Checklist id="<subject>/<chapter>" items={[...]} />`

## Rules that keep the build and the site working
- **Run every code sample** and paste the real output. Linux commands: test in an Ubuntu container (`docker run --rm ubuntu:26.04`); SQL: MySQL 8.4 container; JavaScript: Node. If something could not be run, tell the user.
- Internal links are absolute and include the base: `/class-book/linux/introduction-to-linux/`.
- Put subject-independent terms in the glossary, one row each, alphabetical.
- Changing a checklist item's text resets that tick in students' browsers.
- After adding or changing content, add a dated entry at the top of `whats-new.md`.
- Commit and push only when the user asks. Before pushing, read the diff and check the PUBLIC list above.
