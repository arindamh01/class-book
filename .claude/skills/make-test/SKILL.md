---
name: make-test
description: Make a student test paper, with the answer key kept in the private trainer repo. Use for "/make-test <chapters or subject> [marks] [level]".
argument-hint: "<chapters or subject> [marks] [level]"
---

# Make a test

Input: $ARGUMENTS (default: 20 marks, mixed levels). If the chapters are unclear, ask.

**Both the paper and the key stay in `../class-book-trainer`. Write nothing into this public repo**, so students cannot see a test before the class.

1. Check `../class-book-trainer` exists and is a git repo. If not, stop and tell the user.
2. Read the chapters being tested. Ask only what they taught. Write new questions; do not copy the chapter's practice questions word for word.
3. Mix: MCQ, predict the output (where code exists), find the error, short written answers. Show marks per question; they must add up to the total.
4. Paper: `../class-book-trainer/tests/<yyyy-mm-dd>-<topic>/paper.md` with title, time, marks, name and roll number blanks. No answers or hints.
5. Key: `answer-key.md` in the same folder, with the answer, a one-line reason, and a marking guide for written questions.
6. Verify every code or output answer by running it. Recheck that each MCQ has exactly one correct option.
7. Tell the user both paths and how to print the paper (open it and print, or ask for a Word or PDF copy). Commit in the trainer repo only if asked.
