const $ = require('jquery');

/**
 * Delete Term
 *
 * @param {object} payload
 * @param {string} payload.term
 * @param {Function} payload.onSuccess
 */
function deleteTerm({ term, onSuccess }) {
  $.ajax({
    url: `/dictionary-api/${term}`,
    type: 'DELETE',
    success: onSuccess,
  });
}

module.exports = deleteTerm;
