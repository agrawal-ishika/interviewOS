module.exports = function (grunt) {

  // Load only the sass plugin
  grunt.loadNpmTasks('grunt-sass');

  // Project configuration
  grunt.initConfig({
    sass: {
      options: {
        implementation: require('sass'),
        sourceMap: true
      },
      dist: {
        files: {
          'css/style.css': 'scss/style.scss' // destination: source
        }
      }
    }
  });

  // Default task: just compile SCSS once
  grunt.registerTask('default', ['sass']);
};
