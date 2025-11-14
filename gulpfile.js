const { src, dest, watch, task, series, parallel } = require('gulp')
const sass = require('gulp-sass')(require('sass'))
const browserSync = require('browser-sync').create()
const cssnano = require('cssnano')
const rename = require('gulp-rename')
const postcss = require('gulp-postcss' )
const autoprefixer = require('autoprefixer' );
const mqpacker = require('css-mqpacker' )
// const sortCSSmq = require('sort-css-media-queries' )


const PATHS = {
  scssFolder: './assets/scss',
  scssAllFiles: './assets/scss/**/*.scss',
  cssRootFile: './assets/scss/style.scss',
  cssFolder: './assets/css',
  htmlAllFiles: './**/*.html',
  jsAllFiles: './assets/js/**/*.js'
}

const PLUGINS = [
  autoprefixer({ overrideBrowserslist : ['last 5 versions' , '> 1%'], cascade: true }),
  mqpacker( { sort: true })
]

function scss() {
return src(PATHS.cssRootFile)
.pipe(sass().on('error', sass.logError))
.pipe(postcss(PLUGINS))
.pipe(dest(PATHS.cssFolder))
.pipe(browserSync.stream())
}

function scssDev() {
  const postcssPluginsDev = [...PLUGINS]
  postcssPluginsDev.splice(0, 1)
  return src(PATHS.cssRootFile, { sourcemaps: true })
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss(postcssPluginsDev))
    .pipe(dest(PATHS.cssFolder, { sourcemaps: true }))
    .pipe(browserSync.stream())
}

function syncInit() {
  browserSync.init({
    server: { baseDir: './' }
  })
}

function watchFiles() {
  syncInit()
  watch(PATHS.scssAllFiles, series(scss, scssMin))
  watch(PATHS.htmlAllFiles).on('change', browserSync.reload)
  watch(PATHS.jsAllFiles).on('change', browserSync.reload)
}

function scssMin() {
  const minifyPlugins = [cssnano()]  
  const pluginsMin = [...PLUGINS, ...minifyPlugins]
  return src('./assets/scss/style.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(postcss(pluginsMin))
    .pipe(rename({ suffix: '.min' }))
    .pipe(dest('./assets/css'))
}

function scsscomb() {
  return src(PATHS.scssAllFiles)
    .pipe(csscomb('./.csscomb.json'))
    .pipe(dest(PATHS.scssFolder))
}

task('scss', series(scss, scssMin))
task('dev', scssDev)
task('watch', watchFiles)
task('scssMin', scssMin)
task('comb', scsscomb)