var gulp = require('gulp');
var postcss = require('gulp-postcss');
var livereload = require('gulp-livereload');
var sourcemaps = require('gulp-sourcemaps');

gulp.task('css', () => {
  var processors = {
    "postcss-import": {},
    "postcss-nested": {},
    "postcss-color-function": {},
    "postcss-preset-env": {},
    "postcss-url": { url: "inline" },
    "postcss-utilities": {},
    cssnano: {}
  };

  return gulp.src('./css/*.css')
    .pipe(sourcemaps.init())
    .pipe(postcss(processors))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest('../css'))
})

gulp.task('watch', function () {
  livereload.listen();
  gulp.watch('**/*.css', gulp.series('css'));
});
