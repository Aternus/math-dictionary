const dirPublic = 'public/';

module.exports = function (grunt) {
  /*
   Configure Tasks

   config:
    + Each key is a task
    + Each value is an Object with details that the task will require to run
   */
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),
    jshint: {
      options: {
        undef: true,
        unused: true,
        curly: true,
        varstmt: true,
        esversion: 11,
      },
      backend: {
        files: [{ src: ['*.js', 'test/*.js'] }],
        options: {
          node: true,
        },
      },
      frontend: {
        files: [{ src: ['scripts/*.js'] }],
        options: {
          browser: true,
          browserify: true,
          jquery: true,
          devel: true,
          globals: {
            $: true, // otherwise jshint will complain about redefining $
          },
        },
      },
    },
    sass: {
      options: {
        implementation: require('sass'),
        sourceMap: true,
      },
      dist: {
        files: [
          { src: 'styles/main.scss', dest: dirPublic + 'css/bundle.css' },
        ],
      },
    },
    postcss: {
      options: {
        map: { inline: false },
        processors: [require('autoprefixer')(), require('cssnano')],
      },
      dist: {
        files: [{ src: dirPublic + 'css/*.css' }],
      },
    },
    browserify: {
      options: {
        // @see https://gruntjs.com/configuring-tasks#templates
        banner: `/*! <%= pkg.name %> <%= grunt.template.today('yyyymmdd') %> */`,
      },
      bundle: {
        files: [{ src: 'scripts/main.js', dest: dirPublic + 'js/bundle.js' }],
      },
    },
    watch: {
      js: {
        // since the pattern includes gruntfile.js,
        // if gruntfile.js is changed, grunt will be reloaded
        files: ['*.js', 'scripts/*.js'],
        tasks: ['js'],
      },
      css: {
        files: ['styles/*'],
        tasks: ['css'],
      },
    },
  });

  /*
   Load Plugins
   */
  grunt.loadNpmTasks('grunt-contrib-jshint');
  grunt.loadNpmTasks('grunt-sass');
  grunt.loadNpmTasks('@lodder/grunt-postcss');
  grunt.loadNpmTasks('grunt-browserify');
  grunt.loadNpmTasks('grunt-contrib-watch');

  /*
   Register Tasks
   */
  grunt.registerTask('js', ['jshint', 'browserify']);
  grunt.registerTask('css', ['sass', 'postcss']);
  // default task
  grunt.registerTask('default', ['js', 'css']);
};
