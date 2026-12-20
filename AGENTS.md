# AGENTS.md

Homework and practice for an HTML5 & CSS3 course (HTML, CSS, SCSS, Gulp). The owner is learning, so keep solutions clear and within the current lesson.

## Requirements

Install the owner's `dev-kit` plugin. It holds the general rules (authorship, git, code style, checking) and the `homework`, `new-feature` and `fix-bug` skills:

```text
/plugin marketplace add praxys223/dev-hub
/plugin install dev-kit@dev-hub
```

## Run and check

No build step for plain tasks: open `Home-work/<homework>/<task>/index.html` in the browser.
SCSS tasks with Gulp (inside that task folder): `npm install`, then `npm start` to watch or `npm run build` once.

## Course rules

Loaded automatically from `.claude/rules/`:

- [folders.md](.claude/rules/folders.md): what lives in `reference/`, `img/`, `Home-work/`
- [lessons.md](.claude/rules/lessons.md): read lesson materials first, stay within the lesson
- [submission.md](.claude/rules/submission.md): trainer and review for this course
- [browser.md](.claude/rules/browser.md): no browser unless asked
