# Project instructions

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
