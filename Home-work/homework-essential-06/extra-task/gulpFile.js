// Compiles .scss and .sass files from src/ into css/ and watches them for changes.

const { src, dest, watch, series } = require('gulp');
const sass = require('gulp-sass')(require('sass'));

const paths = {
    styles: ['./src/*.scss', './src/*.sass'],
    output: './css'
};

function styles() {
    return src(paths.styles)
        .pipe(sass({ outputStyle: 'expanded' }).on('error', sass.logError))
        .pipe(dest(paths.output));
}

function watchFiles() {
    watch(paths.styles, styles);
}

exports.build = styles;
exports.default = series(styles, watchFiles);
