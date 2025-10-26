/**
 * Dictionary Application
 *
 * RESTful
 */

const fs = require('node:fs');

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const termsFile = './data/terms.json';

/*
 Functions
 *********************************************************/

/**
 Check if the Object is Empty

 @param {object} object - the object in question

 @return {boolean} - true if the object is empty, false otherwise
 */
function isEmptyObject(object) {
  return Object.keys(object).length === 0;
}

/**
 Read Terms from File

 @return {Promise<object>} - the terms object
 */
function readTerms() {
  return new Promise(function (resolve, reject) {
    // get the terms
    fs.readFile(termsFile, 'utf8', (error, terms) => {
      // error, reject
      if (error) {
        reject(error);
        return 1;
      }

      // convert a JSON string to a JavaScript object
      const termsObject = JSON.parse(terms);

      // resolve
      resolve(termsObject);
      return 0;
    });
  });
}

/**
 Write Terms to File

 @param {object} termsObject - the new terms object to write

 @return {Promise<object>} - the terms object
 */
function writeTerms(termsObject) {
  return new Promise(function (resolve, reject) {
    // convert a JavaScript object to JSON string
    const terms = JSON.stringify(termsObject, undefined, 2);

    // set the terms
    fs.writeFile(termsFile, terms, 'utf8', (error) => {
      // error, reject
      if (error) {
        reject(error);
        return 1;
      }

      // resolve
      resolve(termsObject);
      return 0;
    });
  });
}

/*
 Application
 *********************************************************/

/*
 Create an application instance of Express
 */
const app = express();

/*
 Middleware

 Parse the incoming request body,
 populates: req.body
 */
// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }));
// parse application/json
app.use(bodyParser.json());

/*
 Custom Middleware to log each request

 The .use() method accepts a callback function
 Must come before any middleware that returns a response (in this case, before the static file server)

 Quick Express reference:
 req.query - a map of GET query variables
 req.params - a map of route variables
 */
app.use(function (request, res, next) {
  // show request data
  process.stdout.write(`[${Date.now()}] ${request.method}: ${request.url}`);
  // show request body
  if (typeof request.body === 'object' && !isEmptyObject(request.body)) {
    process.stdout.write(` | BODY: ${JSON.stringify(request.body)}`);
  }
  // new line
  process.stdout.write('\n');
  // next middleware
  next();
});

/*
 Middleware

 A static file server that comes with Express
 */
app.use(express.static('./public'));

/*
 Middleware

 Allow CORS for API requests
 */
app.use(cors());

/*
 Routes
 *********************************************************/

/*
 GET: /dictionary-api

 The req and res objects are coming from Node's HTTP module,
 they are decorated by the Express module
 */
app.get('/dictionary-api', function (request, res) {
  // read the terms (using the Promise interface)
  readTerms()
    .then((terms) => {
      res.json(terms);
    })
    .catch((error) => {
      console.error(error);
      res.sendStatus(400);
    });
});

/*
 POST: /dictionary-api
 */
app.post('/dictionary-api', function (request, res) {
  const term = request.body;

  // sanity check
  if (!term || !term.term || !term.defined) {
    res.sendStatus(400);
    return 1;
  }

  // read the terms (using the Promise interface)
  readTerms()
    .then((terms) => {
      // add the term to the terms object
      terms.push(term);

      // write the terms (using the Promise interface)
      writeTerms(terms)
        .then((terms) => {
          res.json(terms);
        })
        .catch((error) => {
          console.error(error);
          res.sendStatus(400);
        });
    })
    .catch((error) => {
      console.error(error);
      res.sendStatus(400);
    });
});

/*
 DELETE: /dictionary-api/:term
 */
app.delete('/dictionary-api/:term', function (request, res) {
  // Express will ensure that term is always present
  const term = request.params.term;

  // sanity check
  if (term.length === 0) {
    res.sendStatus(400);
    return 1;
  }

  // read the terms (using the Promise interface)
  readTerms()
    .then((terms) => {
      // filter the terms object
      terms = terms.filter((termObject) => {
        return termObject.term.toLowerCase() !== term.toLowerCase();
      });

      // write the terms (using the Promise interface)
      writeTerms(terms)
        .then((terms) => {
          res.json(terms);
        })
        .catch((error) => {
          console.error(error);
          res.sendStatus(400);
        });
    })
    .catch((error) => {
      console.error(error);
      res.sendStatus(400);
    });
});

/*
 Configure Server
 */
const port = 3000;
app.listen(port);

console.info(`Express app is running on port ${port}`);

/*
 Export the application as a module, so it can be QA'ed
 */
module.exports = app;
