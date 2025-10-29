import gulpSass from 'gulp-sass';
import * as dartSass from 'sass';
import { src, dest, watch, series } from 'gulp';

const sass = gulpSass(dartSass);

// Copiar HTML
export function html(done) {
    src('src/*.html').pipe(dest('dist'));
    done();
}

// JS
export function js(done) {
    src('src/js/app.js').pipe(dest('dist/js'));
    done();
}

// CSS
export function css(done) {
    src('src/scss/app.scss', { sourcemaps: true })
        .pipe(sass().on('error', sass.logError))
        .pipe(dest('dist/css', { sourcemaps: true }));
    done();
}

// Solo desarrollo local
export function dev() {
    watch('src/scss/**/*.scss', css);
    watch('src/js/**/*.js', js);
    watch('src/*.html', html);
}

// Export para Netlify
export const build = series(html, js, css);

// Export default para desarrollo local
export default series(html, js, css, dev);

