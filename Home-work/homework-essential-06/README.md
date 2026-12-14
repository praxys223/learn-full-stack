# Homework Essential 06 - SASS Basics

Lesson 6 of the HTML5 & CSS3 Essential course: SASS preprocessor, Node.js, npm and Gulp.

## Structure

```
homework-essential-06/
├── task-02/              # Task 2: HTML5 page styled with SCSS
│   ├── index.html
│   ├── style.css         # compiled from scss/main.scss (the browser uses this file)
│   ├── images/
│   └── scss/
│       ├── main.scss     # main container styles + @import of all blocks
│       ├── _mixins.scss  # cross-browser mixins (vendor prefixes)
│       ├── _header.scss
│       ├── _nav.scss
│       ├── _article.scss
│       ├── _aside.scss
│       └── _footer.scss
└── extra-task/           # Extra task: gulpFile.js that watches .sass and .scss files
    ├── gulpFile.js
    ├── package.json
    ├── index.html
    ├── src/              # style.scss (SCSS syntax) and note.sass (SASS syntax)
    └── css/              # compiled by Gulp
```

## Task 2: how it meets the requirements

- The page uses the HTML5 tags `header`, `nav`, `article`, `aside` and `footer`.
- The main container styles are in `scss/main.scss`; the other blocks are connected with `@import`.
- Every block file has at least 3 variables, uses a cross-browser mixin from `_mixins.scss`
  (`prefix`, `flex`, `border-radius`, `box-shadow`, `transition`) and mixes colors with `color.mix()` from the built-in `sass:color` module.
- `@import` is used because the assignment asks for it. Sass marks it as deprecated, so it prints a warning; in real projects `@use` is used instead.

Open `task-02/index.html` in a browser. To compile the SCSS again after a change:

```bash
cd Home-work/homework-essential-06/task-02
npx sass scss/main.scss style.css --no-source-map
```

## Extra task: Gulp

```bash
cd Home-work/homework-essential-06/extra-task
npm install        # installs gulp, gulp-sass and sass from package.json
npx gulp build     # compile once
npx gulp           # compile and keep watching .sass and .scss files (Ctrl+C to stop)
```
