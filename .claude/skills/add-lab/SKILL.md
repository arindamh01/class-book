---
name: add-lab
description: Add lab questions with expected output to a chapter at a chosen level. Use for "/add-lab <chapter> <level> [count]".
argument-hint: "<chapter> <basic|intermediate|advanced> [count]"
---

# Add lab questions

Input: $ARGUMENTS (default count: 5). If the chapter or level is unclear, ask.

1. Read `CLAUDE.md` and the chapter.
2. Add a `### Extra lab: <Level>` (English, with a short Bengali `<Bn>` hint where useful) subsection at the end of the chapter's `## Lab` section. Do not repeat existing tasks.
3. Each task: what to do, and the **expected output**. Use only things taught up to this chapter. Every file a task reads must be created by an earlier step of the same lab.
4. Readers often use Windows laptops (WSL for Linux). Give a Windows way for anything OS-specific.
5. Explain every option, flag and symbol you use (what the letter stands for, and why). Then run every task and paste the real output (see CLAUDE.md). Say what could not be tested.
6. Solutions (the commands or code) go to `../class-book-trainer/answers/<subject>/<slug>-lab-<level>.md`, never in this repo.
7. Add a dated entry to `whats-new.md`, then `npm run build`. Commit and push only if asked.
