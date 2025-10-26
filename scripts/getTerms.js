 
const $ = require('jquery');
const deleteTerm = require('./deleteTerm');

const $container = $('body>dl');

/**
 * Get Terms
 */
function getTerms() {
  $.getJSON('/dictionary-api').done(function (terms) {
    $container.empty();

    $.each(terms, function () {
      const $dt = $('<dt>');
      $dt.text(this.term);
      $dt.on('dblclick', () => {
        deleteTerm({ term: this.term, onSuccess: getTerms });
      });
      $dt.appendTo($container);

      const $dd = $('<dd>');
      $dd.text(this.defined);
      $dd.appendTo($container);
    });
  });
}

module.exports = getTerms;
