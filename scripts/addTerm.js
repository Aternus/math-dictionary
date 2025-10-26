 
const $ = require('jquery');
const getTerms = require('./getTerms');

const $form = $('form');

/**
 * Add Terms
 *
 * @param {object} payload
 * @param {string} payload.term
 * @param {string} payload.defined
 * @param {Function} payload.onSuccess
 */
function addTerm({ term, defined, onSuccess }) {
  $.post(
    '/dictionary-api',
    {
      term,
      defined,
    },
    onSuccess,
  );
}

/**
 * Handle Add Term
 */
function handleAddTerm() {
  $form.on('submit', (e) => {
    e.preventDefault();
    const term = $('#term').val();
    const defined = $('#defined').val();
    addTerm({ term, defined, onSuccess: getTerms });
  });
}

module.exports = {
  handleAddTerm,
};
