 
const $ = require('jquery');

const getTerms = require('./getTerms');
const { handleAddTerm } = require('./addTerm');

// jQuery 3+
$(function () {
  getTerms();
  handleAddTerm();
});
