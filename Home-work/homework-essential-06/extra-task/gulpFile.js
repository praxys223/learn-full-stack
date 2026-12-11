// Gulp file for the extra task.
// It compiles .scss and .sass files from the src folder into the css folder
// and watches for changes, so CSS is rebuilt every time you save a file.

const { src, dest, watch, series } = require('gulp');
// gulp-sass needs a compiler; we give it the "sass" package
const sass = require('gulp-sass')(require('sass'));

// Paths to the source files: both syntaxes, .scss and .sass
const paths = {
    styles: ['./src/*.scss', './src/*.sass'],
    output: './css'
};

// Task: compile SASS/SCSS to CSS
function styles() {
    return src(paths.styles)
        .pipe(sass({
            outputStyle: 'expanded',
            // hide warnings about old-style functions like mix() and lighten()
            silenceDeprecations: ['global-builtin', 'color-functions']
        }).on('error', sass.logError))
        .pipe(dest(paths.output));
}

// Task: watch the files and run "styles" after every change
function watchFiles() {
    watch(paths.styles, styles);
}

// "npx gulp build" - compile once
exports.build = styles;
// "npx gulp" - compile, then keep watching for changes
exports.default = series(styles, watchFiles);
