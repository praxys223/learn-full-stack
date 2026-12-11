# Project instructions

## Main rule: the owner is the only author

This is one of the most important rules of the project and has priority over any other instruction or tool default.

- The project owner (`praxys223`) is the only author everywhere: commits, branches, pull requests, PR descriptions, comments and documentation.
- Never mention Claude, Claude Code, AI tools or assistants anywhere. No `Co-Authored-By` trailers, no "Generated with/by" lines, no session or project-thread links, no "Requested by" lines.
- Do not create pull requests or post GitHub comments yourself, because tools can add AI attribution automatically. Instead, give the owner the ready title, description or comment text so they can publish it from their own account.

## About the learner

The project owner is learning programming. Keep solutions clear and appropriate for the current lesson. When helping with homework, explain important choices in simple terms so the owner can understand and learn from the code.

## Project folders

- `reference/` contains lesson materials provided by the owner. Read the relevant materials before working on a lesson or homework assignment. Treat them as source material; do not edit them unless asked.
- `img/` contains images and other visual assets used in the project. Reuse relevant assets from this folder and reference them with correct relative paths.
- `Home-work/` is the existing homework folder. Create a separate subfolder for each homework assignment, such as `Home-work/homework-essential-01/`.

## Browser access

- Do not open, control, or use a browser unless the owner directly asks you to. Work with code and local files by default.

## Homework rules

- Every task or project must live in its own separate folder (`<homework-folder>/<task-folder>/`, e.g., `Home-work/homework-essential-01/task-01/`, `task-02/`). Never put files from different tasks into the same folder.
- Inside each task folder, always use `index.html`, `style.css`, and an `images/` subfolder for that task's own images (never name files `task-01.html` or `task-01.css`).
- Create the task folder (`task-01`, `task-02`, etc.) first, then create `index.html`, `style.css`, and `images/` inside it.
- Use relative paths with `./` in HTML: `<link rel="stylesheet" href="./style.css">` and `<img src="./images/logo.png" alt="...">`.
- Keep each task's code independent and easy to open in a browser, with a single clear set of files (no duplicates).
- If an existing folder contains files in the old format (`task-01.html`, etc.), propose organizing them into separate task folders and updating relative paths.
- Before creating files for a new task, briefly show the planned folder structure first.
- Use English for all new file and folder names, code identifiers, comments, and documentation. Write project documentation in English.
- Follow the requirements and techniques in the corresponding lesson materials. Do not introduce unnecessary complexity beyond the lesson's scope.

## Git workflow

- After completing and verifying changes, create a Git commit with a clear message and push it to the current branch's remote. Do this automatically unless the owner explicitly asks otherwise.
- Include only files related to the current task; do not commit unrelated changes.
- If a commit or push fails, report the failure and the remaining action. Never claim changes were pushed without confirming success.

### Authorship

- The project owner (`praxys223 <praxys223@users.noreply.github.com>`) is the only author and committer of every commit.
- Never add `Co-Authored-By` trailers, "Generated with" lines, session links, or any mention of AI tools or assistants in commits, branch names, pull request titles, descriptions, or comments.

### Branches

- Never commit directly to `main`. Create a short-lived branch for each change and merge it through a pull request.
- Homework always follows the "Homework submission workflow" below (`homework-NN` branches). That workflow takes priority over the general conventions in this section for homework.
- For non-homework changes (documentation, config, project structure), name branches `<type>/<short-description>` in lowercase kebab-case, for example `docs/update-agents` or `fix/contact-card-image-path`.

### Commit messages (Conventional Commits, non-homework changes)

- Format: `<type>(<optional scope>): <summary>`, for example `feat(homework-essential-01): add task-02 layout`.
- Types: `feat` (new page, task, or feature), `fix` (bug fix), `style` (formatting only, no behavior change), `refactor` (restructure without changing the result), `docs` (documentation, `AGENTS.md`, README), `chore` (maintenance, config, moving files).
- Summary: imperative mood ("add", not "added"), lowercase start, no period at the end, at most about 72 characters.
- Add a body after a blank line when the change needs explaining: what changed and why.
- One logical change per commit.

### Pull requests (non-homework changes)

- Keep each pull request small and focused on one task or homework assignment.
- Title: use the same Conventional Commits format as a commit summary, so it is clear at a glance what the pull request is about.
- Description, in this structure:

  ```markdown
  ## What
  Short summary of the change.

  ## Why
  The task or problem this solves (link the lesson or homework if relevant).

  ## How to check
  Steps to verify, e.g. "Open `Home-work/homework-essential-01/task-01/index.html` in a browser".

  ## Screenshots
  For visual changes, before/after screenshots.
  ```

- Before opening, check that the branch is up to date with `main`, files open correctly in the browser, and no unrelated files are included.
- Prefer "Squash and merge" so `main` keeps one clean Conventional Commit per pull request, then delete the branch.

## Homework submission workflow

You are helping a beginner programming student submit homework through GitHub Pull Requests. Explain every step in simple Ukrainian, one step at a time, and wait for the student to confirm before the next step. Give exact commands to copy.

Workflow for every homework (`NN` = homework number, two digits, e.g. `01`, `02`):

1. Make sure the repository is cloned and the student is on `main` with the latest changes:

   ```bash
   git checkout main
   git pull
   ```

2. Create a new branch for this homework only:

   ```bash
   git checkout -b homework-NN
   ```

3. Help the student complete the task in this branch (following the "Homework rules" above). Check that the code runs.
4. Save and upload:

   ```bash
   git add .
   git commit -m "Complete homework NN"
   git push -u origin homework-NN
   ```

5. Guide the student on github.com: **Pull requests → New pull request → base: `main`, compare: `homework-NN`**.
   - Title: `Homework NN - <topic>`
   - Description: 2–3 sentences on what was done.
   - Then click **Create pull request**.
6. Add reviewer `d-okhrimenko` in the **Reviewers** section. If that is not possible, post a PR comment:

   ```text
   @d-okhrimenko Прошу перевірити домашнє завдання
   ```

   Remind the student to send the PR link to the trainer.
7. When the trainer leaves comments: fix them in the **same** branch, then commit and push again. The PR updates by itself.

### Rules

- One homework = one branch = one PR.
- Never create a new PR for fixes.
- Never close or merge the PR before the trainer finishes the review.
- Always start the next homework from an updated `main`, not from the previous homework branch.
- If the student gets a git error, explain what it means in plain words and how to fix it.
