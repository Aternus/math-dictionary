/*! math-dictionary 20240225 */
(function () {
  function r(e, n, t) {
    function o(index, f) {
      if (!n[index]) {
        if (!e[index]) {
          var c = 'function' == typeof require && require;
          if (!f && c) return c(index, !0);
          if (u) return u(index, !0);
          var a = new Error("Cannot find module '" + index + "'");
          throw ((a.code = 'MODULE_NOT_FOUND'), a);
        }
        var p = (n[index] = { exports: {} });
        e[index][0].call(
          p.exports,
          function (r) {
            var n = e[index][1][r];
            return o(n || r);
          },
          p,
          p.exports,
          r,
          e,
          n,
          t,
        );
      }
      return n[index].exports;
    }
    for (
      var u = 'function' == typeof require && require, index = 0;
      index < t.length;
      index++
    )
      o(t[index]);
    return o;
  }
  return r;
})()(
  {
    1: [
      function (require, module, exports) {
        /*!
         * jQuery JavaScript Library v3.7.1
         * https://jquery.com/
         *
         * Copyright OpenJS Foundation and other contributors
         * Released under the MIT license
         * https://jquery.org/license
         *
         * Date: 2023-08-28T13:37Z
         */
        (function (global, factory) {
          'use strict';

          if (
            typeof module === 'object' &&
            typeof module.exports === 'object'
          ) {
            // For CommonJS and CommonJS-like environments where a proper `window`
            // is present, execute the factory and get jQuery.
            // For environments that do not have a `window` with a `document`
            // (such as Node.js), expose a factory as module.exports.
            // This accentuates the need for the creation of a real `window`.
            // e.g. var jQuery = require("jquery")(window);
            // See ticket trac-14549 for more info.
            module.exports = global.document
              ? factory(global, true)
              : function (w) {
                  if (!w.document) {
                    throw new Error('jQuery requires a window with a document');
                  }
                  return factory(w);
                };
          } else {
            factory(global);
          }

          // Pass this if window is not defined yet
        })(
          globalThis.window === undefined ? this : globalThis,
          function (window, noGlobal) {
            // Edge <= 12 - 13+, Firefox <=18 - 45+, IE 10 - 11, Safari 5.1 - 9+, iOS 6 - 9.1
            // throw exceptions when non-strict code (e.g., ASP.NET 4.5) accesses strict mode
            // arguments.callee.caller (trac-13335). But as of jQuery 3.0 (2016), strict mode should be common
            // enough that all such attempts are guarded in a try block.
            'use strict';

            var array_ = [];

            var getProto = Object.getPrototypeOf;

            var slice = array_.slice;

            var flat = array_.flat
              ? function (array) {
                  return array_.flat.call(array);
                }
              : function (array) {
                  return array_.concat.apply([], array);
                };

            var push = array_.push;

            var indexOf = array_.indexOf;

            var class2type = {};

            var toString = class2type.toString;

            var hasOwn = class2type.hasOwnProperty;

            var functionToString = hasOwn.toString;

            var ObjectFunctionString = functionToString.call(Object);

            var support = {};

            var isFunction = function isFunction(object) {
              // Support: Chrome <=57, Firefox <=52
              // In some browsers, typeof returns "function" for HTML <object> elements
              // (i.e., `typeof document.createElement( "object" ) === "function"`).
              // We don't want to classify *any* DOM node as a function.
              // Support: QtWeb <=3.8.5, WebKit <=534.34, wkhtmltopdf tool <=0.12.5
              // Plus for old WebKit, typeof returns "function" for HTML collections
              // (e.g., `typeof document.getElementsByTagName("div") === "function"`). (gh-4756)
              return (
                typeof object === 'function' &&
                typeof object.nodeType !== 'number' &&
                typeof object.item !== 'function'
              );
            };

            var isWindow = function isWindow(object) {
              return object != undefined && object === object.window;
            };

            var document = window.document;

            var preservedScriptAttributes = {
              type: true,
              src: true,
              nonce: true,
              noModule: true,
            };

            function DOMEval(code, node, document_) {
              document_ = document_ || document;

              var index,
                value,
                script = document_.createElement('script');

              script.text = code;
              if (node) {
                for (index in preservedScriptAttributes) {
                  // Support: Firefox 64+, Edge 18+
                  // Some browsers don't support the "nonce" property on scripts.
                  // On the other hand, just using `getAttribute` is not enough as
                  // the `nonce` attribute is reset to an empty string whenever it
                  // becomes browsing-context connected.
                  // See https://github.com/whatwg/html/issues/2369
                  // See https://html.spec.whatwg.org/#nonce-attributes
                  // The `node.getAttribute` check was added for the sake of
                  // `jQuery.globalEval` so that it can fake a nonce-containing node
                  // via an object.
                  value = node[index] || (node.getAttribute && node.getAttribute(index));
                  if (value) {
                    script.setAttribute(index, value);
                  }
                }
              }
              document_.head.appendChild(script).parentNode.removeChild(script);
            }

            function toType(object) {
              if (object == undefined) {
                return object + '';
              }

              // Support: Android <=2.3 only (functionish RegExp)
              return typeof object === 'object' || typeof object === 'function'
                ? class2type[toString.call(object)] || 'object'
                : typeof object;
            }
            /* global Symbol */
            // Defining this global in .eslintrc.json would create a danger of using the global
            // unguarded in another place, it seems safer to define global only for this module

            var version = '3.7.1',
              rhtmlSuffix = /HTML$/i,
              // Define a local copy of jQuery
              indexQuery = function (selector, context) {
                // The jQuery object is actually just the init constructor 'enhanced'
                // Need init if jQuery is called (just allow error to be thrown if not included)
                return new indexQuery.fn.init(selector, context);
              };

            indexQuery.fn = indexQuery.prototype = {
              // The current version of jQuery being used
              jquery: version,

              constructor: indexQuery,

              // The default length of a jQuery object is 0
              length: 0,

              toArray: function () {
                return slice.call(this);
              },

              // Get the Nth element in the matched element set OR
              // Get the whole matched element set as a clean array
              get: function (number_) {
                // Return all the elements in a clean array
                if (number_ == undefined) {
                  return slice.call(this);
                }

                // Return just the one element from the set
                return number_ < 0 ? this[number_ + this.length] : this[number_];
              },

              // Take an array of elements and push it onto the stack
              // (returning the new matched element set)
              pushStack: function (elements) {
                // Build a new jQuery matched element set
                var returnValue = indexQuery.merge(this.constructor(), elements);

                // Add the old object onto the stack (as a reference)
                returnValue.prevObject = this;

                // Return the newly-formed element set
                return returnValue;
              },

              // Execute a callback for every element in the matched set.
              each: function (callback) {
                return indexQuery.each(this, callback);
              },

              map: function (callback) {
                return this.pushStack(
                  indexQuery.map(this, function (element, index) {
                    return callback.call(element, index, element);
                  }),
                );
              },

              slice: function () {
                return this.pushStack(Reflect.apply(slice, this, arguments));
              },

              first: function () {
                return this.eq(0);
              },

              last: function () {
                return this.eq(-1);
              },

              even: function () {
                return this.pushStack(
                  indexQuery.grep(this, function (_element, index) {
                    return (index + 1) % 2;
                  }),
                );
              },

              odd: function () {
                return this.pushStack(
                  indexQuery.grep(this, function (_element, index) {
                    return index % 2;
                  }),
                );
              },

              eq: function (index) {
                var length = this.length,
                  index_ = +index + (index < 0 ? length : 0);
                return this.pushStack(index_ >= 0 && index_ < length ? [this[index_]] : []);
              },

              end: function () {
                return this.prevObject || this.constructor();
              },

              // For internal use only.
              // Behaves like an Array's method, not like a jQuery method.
              push: push,
              sort: array_.sort,
              splice: array_.splice,
            };

            indexQuery.extend = indexQuery.fn.extend = function () {
              var options,
                name,
                source,
                copy,
                copyIsArray,
                clone,
                target = arguments[0] || {},
                index = 1,
                length = arguments.length,
                deep = false;

              // Handle a deep copy situation
              if (typeof target === 'boolean') {
                deep = target;

                // Skip the boolean and the target
                target = arguments[index] || {};
                index++;
              }

              // Handle case when target is a string or something (possible in deep copy)
              if (typeof target !== 'object' && !isFunction(target)) {
                target = {};
              }

              // Extend jQuery itself if only one argument is passed
              if (index === length) {
                target = this;
                index--;
              }

              for (; index < length; index++) {
                // Only deal with non-null/undefined values
                if ((options = arguments[index]) != undefined) {
                  // Extend the base object
                  for (name in options) {
                    copy = options[name];

                    // Prevent Object.prototype pollution
                    // Prevent never-ending loop
                    if (name === '__proto__' || target === copy) {
                      continue;
                    }

                    // Recurse if we're merging plain objects or arrays
                    if (
                      deep &&
                      copy &&
                      (indexQuery.isPlainObject(copy) ||
                        (copyIsArray = Array.isArray(copy)))
                    ) {
                      source = target[name];

                      // Ensure proper type for the source value
                      if (copyIsArray && !Array.isArray(source)) {
                        clone = [];
                      } else if (!copyIsArray && !indexQuery.isPlainObject(source)) {
                        clone = {};
                      } else {
                        clone = source;
                      }
                      copyIsArray = false;

                      // Never move original objects, clone them
                      target[name] = indexQuery.extend(deep, clone, copy);

                      // Don't bring in undefined values
                    } else if (copy !== undefined) {
                      target[name] = copy;
                    }
                  }
                }
              }

              // Return the modified object
              return target;
            };

            indexQuery.extend({
              // Unique for each copy of jQuery on the page
              expando: 'jQuery' + (version + Math.random()).replaceAll(/\D/g, ''),

              // Assume jQuery is ready without the ready module
              isReady: true,

              error: function (message) {
                throw new Error(message);
              },

              noop: function () {},

              isPlainObject: function (object) {
                var proto, Ctor;

                // Detect obvious negatives
                // Use toString instead of jQuery.type to catch host objects
                if (!object || toString.call(object) !== '[object Object]') {
                  return false;
                }

                proto = getProto(object);

                // Objects with no prototype (e.g., `Object.create( null )`) are plain
                if (!proto) {
                  return true;
                }

                // Objects with prototype are plain iff they were constructed by a global Object function
                Ctor = hasOwn.call(proto, 'constructor') && proto.constructor;
                return (
                  typeof Ctor === 'function' &&
                  functionToString.call(Ctor) === ObjectFunctionString
                );
              },

              isEmptyObject: function (object) {
                var name;

                for (name in object) {
                  return false;
                }
                return true;
              },

              // Evaluates a script in a provided context; falls back to the global one
              // if not specified.
              globalEval: function (code, options, document_) {
                DOMEval(code, { nonce: options && options.nonce }, document_);
              },

              each: function (object, callback) {
                var length,
                  index = 0;

                if (isArrayLike(object)) {
                  length = object.length;
                  for (; index < length; index++) {
                    if (callback.call(object[index], index, object[index]) === false) {
                      break;
                    }
                  }
                } else {
                  for (index in object) {
                    if (callback.call(object[index], index, object[index]) === false) {
                      break;
                    }
                  }
                }

                return object;
              },

              // Retrieve the text value of an array of DOM nodes
              text: function (element) {
                var node,
                  returnValue = '',
                  index = 0,
                  nodeType = element.nodeType;

                if (!nodeType) {
                  // If no nodeType, this is expected to be an array
                  while ((node = element[index++])) {
                    // Do not traverse comment nodes
                    returnValue += indexQuery.text(node);
                  }
                }
                if (nodeType === 1 || nodeType === 11) {
                  return element.textContent;
                }
                if (nodeType === 9) {
                  return element.documentElement.textContent;
                }
                if (nodeType === 3 || nodeType === 4) {
                  return element.nodeValue;
                }

                // Do not include comment or processing instruction nodes

                return returnValue;
              },

              // results is for internal usage only
              makeArray: function (array, results) {
                var returnValue = results || [];

                if (array != undefined) {
                  if (isArrayLike(new Object(array))) {
                    indexQuery.merge(returnValue, typeof array === 'string' ? [array] : array);
                  } else {
                    push.call(returnValue, array);
                  }
                }

                return returnValue;
              },

              inArray: function (element, array, index) {
                return array == undefined ? -1 : indexOf.call(array, element, index);
              },

              isXMLDoc: function (element) {
                var namespace = element && element.namespaceURI,
                  documentElement_ =
                    element && (element.ownerDocument || element).documentElement;

                // Assume HTML when documentElement doesn't yet exist, such as inside
                // document fragments.
                return !rhtmlSuffix.test(
                  namespace || (documentElement_ && documentElement_.nodeName) || 'HTML',
                );
              },

              // Support: Android <=4.0 only, PhantomJS 1 only
              // push.apply(_, arraylike) throws on ancient WebKit
              merge: function (first, second) {
                var length = +second.length,
                  index = 0,
                  index_ = first.length;

                for (; index < length; index++) {
                  first[index_++] = second[index];
                }

                first.length = index_;

                return first;
              },

              grep: function (elements, callback, invert) {
                var callbackInverse,
                  matches = [],
                  index = 0,
                  length = elements.length,
                  callbackExpect = !invert;

                // Go through the array, only saving the items
                // that pass the validator function
                for (; index < length; index++) {
                  callbackInverse = !callback(elements[index], index);
                  if (callbackInverse !== callbackExpect) {
                    matches.push(elements[index]);
                  }
                }

                return matches;
              },

              // arg is for internal usage only
              map: function (elements, callback, argument) {
                var length,
                  value,
                  index = 0,
                  returnValue = [];

                // Go through the array, translating each of the items to their new values
                if (isArrayLike(elements)) {
                  length = elements.length;
                  for (; index < length; index++) {
                    value = callback(elements[index], index, argument);

                    if (value != undefined) {
                      returnValue.push(value);
                    }
                  }

                  // Go through every key on the object,
                } else {
                  for (index in elements) {
                    value = callback(elements[index], index, argument);

                    if (value != undefined) {
                      returnValue.push(value);
                    }
                  }
                }

                // Flatten any nested arrays
                return flat(returnValue);
              },

              // A global GUID counter for objects
              guid: 1,

              // jQuery.support is not used in Core but other projects attach their
              // properties to it so it needs to exist.
              support: support,
            });

            if (typeof Symbol === 'function') {
              indexQuery.fn[Symbol.iterator] = array_[Symbol.iterator];
            }

            // Populate the class2type map
            indexQuery.each(
              'Boolean Number String Function Array Date RegExp Object Error Symbol'.split(
                ' ',
              ),
              function (_index, name) {
                class2type['[object ' + name + ']'] = name.toLowerCase();
              },
            );

            function isArrayLike(object) {
              // Support: real iOS 8.2 only (not reproducible in simulator)
              // `in` check used to prevent JIT error (gh-2145)
              // hasOwn isn't used here due to false negatives
              // regarding Nodelist length in IE
              var length = !!object && 'length' in object && object.length,
                type = toType(object);

              if (isFunction(object) || isWindow(object)) {
                return false;
              }

              return (
                type === 'array' ||
                length === 0 ||
                (typeof length === 'number' && length > 0 && length - 1 in object)
              );
            }

            function nodeName(element, name) {
              return (
                element.nodeName &&
                element.nodeName.toLowerCase() === name.toLowerCase()
              );
            }
            var pop = array_.pop;

            var sort = array_.sort;

            var splice = array_.splice;

            var whitespace = String.raw`[\x20\t\r\n\f]`;

            var rtrimCSS = new RegExp(
              '^' +
                whitespace +
                String.raw`+|((?:^|[^\\])(?:\\.)*)` +
                whitespace +
                '+$',
              'g',
            );

            // Note: an element does not contain itself
            indexQuery.contains = function (a, b) {
              var bup = b && b.parentNode;

              return (
                a === bup ||
                !!(
                  bup &&
                  bup.nodeType === 1 &&
                  // Support: IE 9 - 11+
                  // IE doesn't have `contains` on SVG.
                  (a.contains
                    ? a.contains(bup)
                    : a.compareDocumentPosition &&
                      a.compareDocumentPosition(bup) & 16)
                )
              );
            };

            // CSS string/identifier serialization
            // https://drafts.csswg.org/cssom/#common-serializing-idioms
            var rcssescape = /([\0-\u001F\u007F]|^-?\d)|^-$|[^\u0080-\uFFFF\w-]/g;

            function fcssescape(ch, asCodePoint) {
              if (asCodePoint) {
                // U+0000 NULL becomes U+FFFD REPLACEMENT CHARACTER
                if (ch === '\0') {
                  return '\uFFFD';
                }

                // Control characters and (dependent upon position) numbers get escaped as code points
                return (
                  ch.slice(0, -1) +
                  '\\' +
                  ch.charCodeAt(ch.length - 1).toString(16) +
                  ' '
                );
              }

              // Other potentially-special ASCII characters get backslash-escaped
              return '\\' + ch;
            }

            indexQuery.escapeSelector = function (sel) {
              return (sel + '').replaceAll(rcssescape, fcssescape);
            };

            var preferredDocument = document,
              pushNative = push;

            (function () {
              var index,
                Expr,
                outermostContext,
                sortInput,
                hasDuplicate,
                push = pushNative,
                // Local document vars
                document,
                documentElement,
                documentIsHTML,
                rbuggyQSA,
                matches,
                // Instance-specific data
                expando = indexQuery.expando,
                dirruns = 0,
                done = 0,
                classCache = createCache(),
                tokenCache = createCache(),
                compilerCache = createCache(),
                nonnativeSelectorCache = createCache(),
                sortOrder = function (a, b) {
                  if (a === b) {
                    hasDuplicate = true;
                  }
                  return 0;
                },
                booleans =
                  'checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|' +
                  'loop|multiple|open|readonly|required|scoped',
                // Regular expressions

                // https://www.w3.org/TR/css-syntax-3/#ident-token-diagram
                identifier =
                  String.raw`(?:\\[\da-fA-F]{1,6}` +
                  whitespace +
                  '?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+',
                // Attribute selectors: https://www.w3.org/TR/selectors/#attribute-selectors
                attributes =
                  String.raw`\[` +
                  whitespace +
                  '*(' +
                  identifier +
                  ')(?:' +
                  whitespace +
                  // Operator (capture 2)
                  '*([*^$|!~]?=)' +
                  whitespace +
                  // "Attribute values must be CSS identifiers [capture 5] or strings [capture 3 or capture 4]"
                  String.raw`*(?:'((?:\\.|[^\\'])*)'|"((?:\\.|[^\\"])*)"|(` +
                  identifier +
                  '))|)' +
                  whitespace +
                  String.raw`*\]`,
                pseudos =
                  ':(' +
                  identifier +
                  String.raw`)(?:\((` +
                  // To reduce the number of selectors needing tokenize in the preFilter, prefer arguments:
                  // 1. quoted (capture 3; capture 4 or capture 5)
                  String.raw`('((?:\\.|[^\\'])*)'|"((?:\\.|[^\\"])*)")|` +
                  // 2. simple (capture 6)
                  String.raw`((?:\\.|[^\\()[\]]|` +
                  attributes +
                  ')*)|' +
                  // 3. anything else (capture 2)
                  '.*' +
                  String.raw`)\)|)`,
                // Leading and non-escaped trailing whitespace, capturing some non-whitespace characters preceding the latter
                rwhitespace = new RegExp(whitespace + '+', 'g'),
                rcomma = new RegExp('^' + whitespace + '*,' + whitespace + '*'),
                rleadingCombinator = new RegExp(
                  '^' +
                    whitespace +
                    '*([>+~]|' +
                    whitespace +
                    ')' +
                    whitespace +
                    '*',
                ),
                rdescend = new RegExp(whitespace + '|>'),
                rpseudo = new RegExp(pseudos),
                ridentifier = new RegExp('^' + identifier + '$'),
                matchExpr = {
                  ID: new RegExp('^#(' + identifier + ')'),
                  CLASS: new RegExp(String.raw`^\.(` + identifier + ')'),
                  TAG: new RegExp('^(' + identifier + '|[*])'),
                  ATTR: new RegExp('^' + attributes),
                  PSEUDO: new RegExp('^' + pseudos),
                  CHILD: new RegExp(
                    String.raw`^:(only|first|last|nth|nth-last)-(child|of-type)(?:\(` +
                      whitespace +
                      String.raw`*(even|odd|(([+-]|)(\d*)n|)` +
                      whitespace +
                      '*(?:([+-]|)' +
                      whitespace +
                      String.raw`*(\d+)|))` +
                      whitespace +
                      String.raw`*\)|)`,
                    'i',
                  ),
                  bool: new RegExp('^(?:' + booleans + ')$', 'i'),

                  // For use in libraries implementing .is()
                  // We use this for POS matching in `select`
                  needsContext: new RegExp(
                    '^' +
                      whitespace +
                      String.raw`*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\(` +
                      whitespace +
                      String.raw`*((?:-\d)?\d*)` +
                      whitespace +
                      String.raw`*\)|)(?=[^-]|$)`,
                    'i',
                  ),
                },
                rinputs = /^(?:input|select|textarea|button)$/i,
                rheader = /^h\d$/i,
                // Easily-parseable/retrievable ID or TAG or CLASS selectors
                rquickExpr = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,
                rsibling = /[+~]/,
                // CSS escapes
                // https://www.w3.org/TR/CSS21/syndata.html#escaped-characters
                runescape = new RegExp(
                  String.raw`\\[\da-fA-F]{1,6}` + whitespace + String.raw`?|\\([^\r\n\f])`,
                  'g',
                ),
                funescape = function (escape, nonHex) {
                  var high = '0x' + escape.slice(1) - 0x1_00_00;

                  if (nonHex) {
                    // Strip the backslash prefix from a non-hex escape sequence
                    return nonHex;
                  }

                  // Replace a hexadecimal escape sequence with the encoded Unicode code point
                  // Support: IE <=11+
                  // For values outside the Basic Multilingual Plane (BMP), manually construct a
                  // surrogate pair
                  return high < 0
                    ? String.fromCharCode(high + 0x1_00_00)
                    : String.fromCharCode(
                        (high >> 10) | 0xd8_00,
                        (high & 0x3_ff) | 0xdc_00,
                      );
                },
                // Used for iframes; see `setDocument`.
                // Support: IE 9 - 11+, Edge 12 - 18+
                // Removing the function wrapper causes a "Permission Denied"
                // error in IE/Edge.
                unloadHandler = function () {
                  setDocument();
                },
                inDisabledFieldset = addCombinator(
                  function (element) {
                    return element.disabled === true && nodeName(element, 'fieldset');
                  },
                  { dir: 'parentNode', next: 'legend' },
                );

              // Support: IE <=9 only
              // Accessing document.activeElement can throw unexpectedly
              // https://bugs.jquery.com/ticket/13393
              function safeActiveElement() {
                try {
                  return document.activeElement;
                } catch {}
              }

              // Optimize for push.apply( _, NodeList )
              try {
                push.apply(
                  (array_ = slice.call(preferredDocument.childNodes)),
                  preferredDocument.childNodes,
                );

                // Support: Android <=4.0
                // Detect silently failing push.apply
                 
                array_[preferredDocument.childNodes.length].nodeType;
              } catch {
                push = {
                  apply: function (target, els) {
                    pushNative.apply(target, slice.call(els));
                  },
                  call: function (target) {
                    pushNative.apply(target, slice.call(arguments, 1));
                  },
                };
              }

              function find(selector, context, results, seed) {
                var m,
                  index,
                  element,
                  nid,
                  match,
                  groups,
                  newSelector,
                  newContext = context && context.ownerDocument,
                  // nodeType defaults to 9, since context defaults to document
                  nodeType = context ? context.nodeType : 9;

                results = results || [];

                // Return early from calls with invalid selector or context
                if (
                  typeof selector !== 'string' ||
                  !selector ||
                  (nodeType !== 1 && nodeType !== 9 && nodeType !== 11)
                ) {
                  return results;
                }

                // Try to shortcut find operations (as opposed to filters) in HTML documents
                if (!seed) {
                  setDocument(context);
                  context = context || document;

                  if (documentIsHTML) {
                    // If the selector is sufficiently simple, try using a "get*By*" DOM method
                    // (excepting DocumentFragment context, where the methods don't exist)
                    if (
                      nodeType !== 11 &&
                      (match = rquickExpr.exec(selector))
                    ) {
                      // ID selector
                      if ((m = match[1])) {
                        // Document context
                        if (nodeType === 9) {
                          if ((element = context.getElementById(m))) {
                            // Support: IE 9 only
                            // getElementById can match elements by name instead of ID
                            if (element.id === m) {
                              push.call(results, element);
                              return results;
                            }
                          } else {
                            return results;
                          }

                          // Element context
                        } else {
                          // Support: IE 9 only
                          // getElementById can match elements by name instead of ID
                          if (
                            newContext &&
                            (element = newContext.getElementById(m)) &&
                            find.contains(context, element) &&
                            element.id === m
                          ) {
                            push.call(results, element);
                            return results;
                          }
                        }

                        // Type selector
                      } else if (match[2]) {
                        push.apply(
                          results,
                          context.getElementsByTagName(selector),
                        );
                        return results;

                        // Class selector
                      } else if (
                        (m = match[3]) &&
                        context.getElementsByClassName
                      ) {
                        push.apply(results, context.getElementsByClassName(m));
                        return results;
                      }
                    }

                    // Take advantage of querySelectorAll
                    if (
                      !nonnativeSelectorCache[selector + ' '] &&
                      (!rbuggyQSA || !rbuggyQSA.test(selector))
                    ) {
                      newSelector = selector;
                      newContext = context;

                      // qSA considers elements outside a scoping root when evaluating child or
                      // descendant combinators, which is not what we want.
                      // In such cases, we work around the behavior by prefixing every selector in the
                      // list with an ID selector referencing the scope context.
                      // The technique has to be used as well when a leading combinator is used
                      // as such selectors are not recognized by querySelectorAll.
                      // Thanks to Andrew Dupont for this technique.
                      if (
                        nodeType === 1 &&
                        (rdescend.test(selector) ||
                          rleadingCombinator.test(selector))
                      ) {
                        // Expand context for sibling selectors
                        newContext =
                          (rsibling.test(selector) &&
                            testContext(context.parentNode)) ||
                          context;

                        // We can use :scope instead of the ID hack if the browser
                        // supports it & if we're not changing the context.
                        // Support: IE 11+, Edge 17 - 18+
                        // IE/Edge sometimes throw a "Permission denied" error when
                        // strict-comparing two documents; shallow comparisons work.
                         
                        if (newContext != context || !support.scope) {
                          // Capture the context ID, setting it first if necessary
                          if ((nid = context.getAttribute('id'))) {
                            nid = indexQuery.escapeSelector(nid);
                          } else {
                            context.setAttribute('id', (nid = expando));
                          }
                        }

                        // Prefix every selector in the list
                        groups = tokenize(selector);
                        index = groups.length;
                        while (index--) {
                          groups[index] =
                            (nid ? '#' + nid : ':scope') +
                            ' ' +
                            toSelector(groups[index]);
                        }
                        newSelector = groups.join(',');
                      }

                      try {
                        push.apply(
                          results,
                          newContext.querySelectorAll(newSelector),
                        );
                        return results;
                      } catch {
                        nonnativeSelectorCache(selector, true);
                      } finally {
                        if (nid === expando) {
                          context.removeAttribute('id');
                        }
                      }
                    }
                  }
                }

                // All others
                return select(
                  selector.replaceAll(rtrimCSS, '$1'),
                  context,
                  results,
                  seed,
                );
              }

              /**
               * Create key-value caches of limited size
               * @returns {function(string, object)} Returns the Object data after storing it on itself with
               *	property name the (space-suffixed) string and (if the cache is larger than Expr.cacheLength)
               *	deleting the oldest entry
               */
              function createCache() {
                var keys = [];

                function cache(key, value) {
                  // Use (key + " ") to avoid collision with native prototype properties
                  // (see https://github.com/jquery/sizzle/issues/157)
                  if (keys.push(key + ' ') > Expr.cacheLength) {
                    // Only keep the most recent entries
                    delete cache[keys.shift()];
                  }
                  return (cache[key + ' '] = value);
                }
                return cache;
              }

              /**
               * Mark a function for special use by jQuery selector module
               * @param {Function} fn The function to mark
               */
              function markFunction(function_) {
                function_[expando] = true;
                return function_;
              }

              /**
               * Support testing using an element
               * @param {Function} fn Passed the created element and returns a boolean result
               */
              function assert(function_) {
                var element = document.createElement('fieldset');

                try {
                  return !!function_(element);
                } catch {
                  return false;
                } finally {
                  // Remove from its parent by default
                  if (element.parentNode) {
                    element.remove();
                  }

                  // release memory in IE
                  element = null;
                }
              }

              /**
               * Returns a function to use in pseudos for input types
               * @param {String} type
               */
              function createInputPseudo(type) {
                return function (element) {
                  return nodeName(element, 'input') && element.type === type;
                };
              }

              /**
               * Returns a function to use in pseudos for buttons
               * @param {String} type
               */
              function createButtonPseudo(type) {
                return function (element) {
                  return (
                    (nodeName(element, 'input') || nodeName(element, 'button')) &&
                    element.type === type
                  );
                };
              }

              /**
               * Returns a function to use in pseudos for :enabled/:disabled
               * @param {Boolean} disabled true for :disabled; false for :enabled
               */
              function createDisabledPseudo(disabled) {
                // Known :disabled false positives: fieldset[disabled] > legend:nth-of-type(n+2) :can-disable
                return function (element) {
                  // Only certain elements can match :enabled or :disabled
                  // https://html.spec.whatwg.org/multipage/scripting.html#selector-enabled
                  // https://html.spec.whatwg.org/multipage/scripting.html#selector-disabled
                  if ('form' in element) {
                    // Check for inherited disabledness on relevant non-disabled elements:
                    // * listed form-associated elements in a disabled fieldset
                    //   https://html.spec.whatwg.org/multipage/forms.html#category-listed
                    //   https://html.spec.whatwg.org/multipage/forms.html#concept-fe-disabled
                    // * option elements in a disabled optgroup
                    //   https://html.spec.whatwg.org/multipage/forms.html#concept-option-disabled
                    // All such elements have a "form" property.
                    if (element.parentNode && element.disabled === false) {
                      // Option elements defer to a parent optgroup if present
                      if ('label' in element) {
                        return 'label' in element.parentNode ? element.parentNode.disabled === disabled : element.disabled === disabled;
                      }

                      // Support: IE 6 - 11+
                      // Use the isDisabled shortcut property to check for disabled fieldset ancestors
                      return (
                        element.isDisabled === disabled ||
                        // Where there is no isDisabled, check manually
                        (element.isDisabled !== !disabled &&
                          inDisabledFieldset(element) === disabled)
                      );
                    }

                    return element.disabled === disabled;

                    // Try to winnow out elements that can't be disabled before trusting the disabled property.
                    // Some victims get caught in our net (label, legend, menu, track), but it shouldn't
                    // even exist on them, let alone have a boolean value.
                  } else if ('label' in element) {
                    return element.disabled === disabled;
                  }

                  // Remaining elements are neither :enabled nor :disabled
                  return false;
                };
              }

              /**
               * Returns a function to use in pseudos for positionals
               * @param {Function} fn
               */
              function createPositionalPseudo(function_) {
                return markFunction(function (argument) {
                  argument = +argument;
                  return markFunction(function (seed, matches) {
                    var index__,
                      matchIndexes = function_([], seed.length, argument),
                      index_ = matchIndexes.length;

                    // Match elements found at the specified indexes
                    while (index_--) {
                      if (seed[(index__ = matchIndexes[index_])]) {
                        seed[index__] = !(matches[index__] = seed[index__]);
                      }
                    }
                  });
                });
              }

              /**
               * Checks a node for validity as a jQuery selector context
               * @param {Element|Object=} context
               * @returns {Element|Object|Boolean} The input node if acceptable, otherwise a falsy value
               */
              function testContext(context) {
                return (
                  context &&
                  context.getElementsByTagName !== undefined &&
                  context
                );
              }

              /**
               * Sets document-related variables once based on the current document
               * @param {Element|Object} [node] An element or document object to use to set the document
               * @returns {Object} Returns the current document
               */
              function setDocument(node) {
                var subWindow,
                  document_ = node ? node.ownerDocument || node : preferredDocument;

                // Return early if doc is invalid or already selected
                // Support: IE 11+, Edge 17 - 18+
                // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
                // two documents; shallow comparisons work.
                 
                if (
                  document_ == document ||
                  document_.nodeType !== 9 ||
                  !document_.documentElement
                ) {
                  return document;
                }

                // Update global variables
                document = document_;
                documentElement = document.documentElement;
                documentIsHTML = !indexQuery.isXMLDoc(document);

                // Support: iOS 7 only, IE 9 - 11+
                // Older browsers didn't support unprefixed `matches`.
                matches =
                  documentElement.matches ||
                  documentElement.webkitMatchesSelector ||
                  documentElement.msMatchesSelector;

                // Support: IE 9 - 11+, Edge 12 - 18+
                // Accessing iframe documents after unload throws "permission denied" errors
                // (see trac-13936).
                // Limit the fix to IE & Edge Legacy; despite Edge 15+ implementing `matches`,
                // all IE 9+ and Edge Legacy versions implement `msMatchesSelector` as well.
                if (
                  documentElement.msMatchesSelector &&
                  // Support: IE 11+, Edge 17 - 18+
                  // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
                  // two documents; shallow comparisons work.
                   
                  preferredDocument != document &&
                  (subWindow = document.defaultView) &&
                  subWindow.top !== subWindow
                ) {
                  // Support: IE 9 - 11+, Edge 12 - 18+
                  subWindow.addEventListener('unload', unloadHandler);
                }

                // Support: IE <10
                // Check if getElementById returns elements by name
                // The broken getElementById methods don't pick up programmatically-set names,
                // so use a roundabout getElementsByName test
                support.getById = assert(function (element) {
                  documentElement.appendChild(element).id = indexQuery.expando;
                  return (
                    !document.getElementsByName ||
                    document.getElementsByName(indexQuery.expando).length === 0
                  );
                });

                // Support: IE 9 only
                // Check to see if it's possible to do matchesSelector
                // on a disconnected node.
                support.disconnectedMatch = assert(function (element) {
                  return matches.call(element, '*');
                });

                // Support: IE 9 - 11+, Edge 12 - 18+
                // IE/Edge don't support the :scope pseudo-class.
                support.scope = assert(function () {
                  return document.querySelectorAll(':scope');
                });

                // Support: Chrome 105 - 111 only, Safari 15.4 - 16.3 only
                // Make sure the `:has()` argument is parsed unforgivingly.
                // We include `*` in the test to detect buggy implementations that are
                // _selectively_ forgiving (specifically when the list includes at least
                // one valid selector).
                // Note that we treat complete lack of support for `:has()` as if it were
                // spec-compliant support, which is fine because use of `:has()` in such
                // environments will fail in the qSA path and fall back to jQuery traversal
                // anyway.
                support.cssHas = assert(function () {
                  try {
                    document.querySelector(':has(*,:jqfake)');
                    return false;
                  } catch {
                    return true;
                  }
                });

                // ID filter and find
                if (support.getById) {
                  Expr.filter.ID = function (id) {
                    var attributeId = id.replaceAll(runescape, funescape);
                    return function (element) {
                      return element.getAttribute('id') === attributeId;
                    };
                  };
                  Expr.find.ID = function (id, context) {
                    if (
                      context.getElementById !== undefined &&
                      documentIsHTML
                    ) {
                      var element = context.getElementById(id);
                      return element ? [element] : [];
                    }
                  };
                } else {
                  Expr.filter.ID = function (id) {
                    var attributeId = id.replaceAll(runescape, funescape);
                    return function (element) {
                      var node =
                        element.getAttributeNode !== undefined &&
                        element.getAttributeNode('id');
                      return node && node.value === attributeId;
                    };
                  };

                  // Support: IE 6 - 7 only
                  // getElementById is not reliable as a find shortcut
                  Expr.find.ID = function (id, context) {
                    if (
                      context.getElementById !== undefined &&
                      documentIsHTML
                    ) {
                      var node,
                        index,
                        elements,
                        element = context.getElementById(id);

                      if (element) {
                        // Verify the id attribute
                        node = element.getAttributeNode('id');
                        if (node && node.value === id) {
                          return [element];
                        }

                        // Fall back on getElementsByName
                        elements = context.getElementsByName(id);
                        index = 0;
                        while ((element = elements[index++])) {
                          node = element.getAttributeNode('id');
                          if (node && node.value === id) {
                            return [element];
                          }
                        }
                      }

                      return [];
                    }
                  };
                }

                // Tag
                Expr.find.TAG = function (tag, context) {
                  if (context.getElementsByTagName === undefined) {
                    return context.querySelectorAll(tag);
                  } else {
                    return context.getElementsByTagName(tag);

                    // DocumentFragment nodes don't have gEBTN
                  }
                };

                // Class
                Expr.find.CLASS = function (className, context) {
                  if (
                    context.getElementsByClassName !== undefined &&
                    documentIsHTML
                  ) {
                    return context.getElementsByClassName(className);
                  }
                };

                /* QSA/matchesSelector
	---------------------------------------------------------------------- */

                // QSA and matchesSelector support

                rbuggyQSA = [];

                // Build QSA regex
                // Regex strategy adopted from Diego Perini
                assert(function (element) {
                  var input;

                  documentElement.appendChild(element).innerHTML =
                    "<a id='" +
                    expando +
                    "' href='' disabled='disabled'></a>" +
                    "<select id='" +
                    expando +
                    "-\r\\' disabled='disabled'>" +
                    "<option selected=''></option></select>";

                  // Support: iOS <=7 - 8 only
                  // Boolean attributes and "value" are not treated correctly in some XML documents
                  if (element.querySelectorAll('[selected]').length === 0) {
                    rbuggyQSA.push(
                      String.raw`\[` + whitespace + '*(?:value|' + booleans + ')',
                    );
                  }

                  // Support: iOS <=7 - 8 only
                  if (element.querySelectorAll('[id~=' + expando + '-]').length === 0) {
                    rbuggyQSA.push('~=');
                  }

                  // Support: iOS 8 only
                  // https://bugs.webkit.org/show_bug.cgi?id=136851
                  // In-page `selector#id sibling-combinator selector` fails
                  if (element.querySelectorAll('a#' + expando + '+*').length === 0) {
                    rbuggyQSA.push('.#.+[+~]');
                  }

                  // Support: Chrome <=105+, Firefox <=104+, Safari <=15.4+
                  // In some of the document kinds, these selectors wouldn't work natively.
                  // This is probably OK but for backwards compatibility we want to maintain
                  // handling them through jQuery traversal in jQuery 3.x.
                  if (element.querySelectorAll(':checked').length === 0) {
                    rbuggyQSA.push(':checked');
                  }

                  // Support: Windows 8 Native Apps
                  // The type and name attributes are restricted during .innerHTML assignment
                  input = document.createElement('input');
                  input.setAttribute('type', 'hidden');
                  element.appendChild(input).setAttribute('name', 'D');

                  // Support: IE 9 - 11+
                  // IE's :disabled selector does not pick up the children of disabled fieldsets
                  // Support: Chrome <=105+, Firefox <=104+, Safari <=15.4+
                  // In some of the document kinds, these selectors wouldn't work natively.
                  // This is probably OK but for backwards compatibility we want to maintain
                  // handling them through jQuery traversal in jQuery 3.x.
                  documentElement.appendChild(element).disabled = true;
                  if (element.querySelectorAll(':disabled').length !== 2) {
                    rbuggyQSA.push(':enabled', ':disabled');
                  }

                  // Support: IE 11+, Edge 15 - 18+
                  // IE 11/Edge don't find elements on a `[name='']` query in some cases.
                  // Adding a temporary attribute to the document before the selection works
                  // around the issue.
                  // Interestingly, IE 10 & older don't seem to have the issue.
                  input = document.createElement('input');
                  input.setAttribute('name', '');
                  element.append(input);
                  if (element.querySelectorAll("[name='']").length === 0) {
                    rbuggyQSA.push(
                      String.raw`\[` +
                        whitespace +
                        '*name' +
                        whitespace +
                        '*=' +
                        whitespace +
                        '*(?:\'\'|"")',
                    );
                  }
                });

                if (!support.cssHas) {
                  // Support: Chrome 105 - 110+, Safari 15.4 - 16.3+
                  // Our regular `try-catch` mechanism fails to detect natively-unsupported
                  // pseudo-classes inside `:has()` (such as `:has(:contains("Foo"))`)
                  // in browsers that parse the `:has()` argument as a forgiving selector list.
                  // https://drafts.csswg.org/selectors/#relational now requires the argument
                  // to be parsed unforgivingly, but browsers have not yet fully adjusted.
                  rbuggyQSA.push(':has');
                }

                rbuggyQSA = rbuggyQSA.length && new RegExp(rbuggyQSA.join('|'));

                /* Sorting
	---------------------------------------------------------------------- */

                // Document order sorting
                sortOrder = function (a, b) {
                  // Flag for duplicate removal
                  if (a === b) {
                    hasDuplicate = true;
                    return 0;
                  }

                  // Sort on method existence if only one input has compareDocumentPosition
                  var compare =
                    !a.compareDocumentPosition - !b.compareDocumentPosition;
                  if (compare) {
                    return compare;
                  }

                  // Calculate position if both inputs belong to the same document
                  // Support: IE 11+, Edge 17 - 18+
                  // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
                  // two documents; shallow comparisons work.
                   
                  compare =
                    (a.ownerDocument || a) == (b.ownerDocument || b)
                      ? a.compareDocumentPosition(b)
                      : // Otherwise we know they are disconnected
                        1;

                  // Disconnected nodes
                  if (
                    compare & 1 ||
                    (!support.sortDetached &&
                      b.compareDocumentPosition(a) === compare)
                  ) {
                    // Choose the first element that is related to our preferred document
                    // Support: IE 11+, Edge 17 - 18+
                    // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
                    // two documents; shallow comparisons work.
                     
                    if (
                      a === document ||
                      (a.ownerDocument == preferredDocument &&
                        find.contains(preferredDocument, a))
                    ) {
                      return -1;
                    }

                    // Support: IE 11+, Edge 17 - 18+
                    // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
                    // two documents; shallow comparisons work.
                     
                    if (
                      b === document ||
                      (b.ownerDocument == preferredDocument &&
                        find.contains(preferredDocument, b))
                    ) {
                      return 1;
                    }

                    // Maintain original order
                    return sortInput
                      ? indexOf.call(sortInput, a) - indexOf.call(sortInput, b)
                      : 0;
                  }

                  return compare & 4 ? -1 : 1;
                };

                return document;
              }

              find.matches = function (expr, elements) {
                return find(expr, null, null, elements);
              };

              find.matchesSelector = function (element, expr) {
                setDocument(element);

                if (
                  documentIsHTML &&
                  !nonnativeSelectorCache[expr + ' '] &&
                  (!rbuggyQSA || !rbuggyQSA.test(expr))
                ) {
                  try {
                    var returnValue = matches.call(element, expr);

                    // IE 9's matchesSelector returns false on disconnected nodes
                    if (
                      returnValue ||
                      support.disconnectedMatch ||
                      // As well, disconnected nodes are said to be in a document
                      // fragment in IE 9
                      (element.document && element.document.nodeType !== 11)
                    ) {
                      return returnValue;
                    }
                  } catch {
                    nonnativeSelectorCache(expr, true);
                  }
                }

                return find(expr, document, null, [element]).length > 0;
              };

              find.contains = function (context, element) {
                // Set document vars if needed
                // Support: IE 11+, Edge 17 - 18+
                // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
                // two documents; shallow comparisons work.
                 
                if ((context.ownerDocument || context) != document) {
                  setDocument(context);
                }
                return indexQuery.contains(context, element);
              };

              find.attr = function (element, name) {
                // Set document vars if needed
                // Support: IE 11+, Edge 17 - 18+
                // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
                // two documents; shallow comparisons work.
                 
                if ((element.ownerDocument || element) != document) {
                  setDocument(element);
                }

                var function_ = Expr.attrHandle[name.toLowerCase()],
                  // Don't get fooled by Object.prototype properties (see trac-13807)
                  value =
                    function_ && hasOwn.call(Expr.attrHandle, name.toLowerCase())
                      ? function_(element, name, !documentIsHTML)
                      : undefined;

                if (value !== undefined) {
                  return value;
                }

                return element.getAttribute(name);
              };

              find.error = function (message) {
                throw new Error(
                  'Syntax error, unrecognized expression: ' + message,
                );
              };

              /**
               * Document sorting and removing duplicates
               * @param {ArrayLike} results
               */
              indexQuery.uniqueSort = function (results) {
                var element,
                  duplicates = [],
                  index = 0,
                  index_ = 0;

                // Unless we *know* we can detect duplicates, assume their presence
                //
                // Support: Android <=4.0+
                // Testing for detecting duplicates is unpredictable so instead assume we can't
                // depend on duplicate detection in all browsers without a stable sort.
                hasDuplicate = !support.sortStable;
                sortInput = !support.sortStable && slice.call(results, 0);
                sort.call(results, sortOrder);

                if (hasDuplicate) {
                  while ((element = results[index_++])) {
                    if (element === results[index_]) {
                      index = duplicates.push(index_);
                    }
                  }
                  while (index--) {
                    splice.call(results, duplicates[index], 1);
                  }
                }

                // Clear input after sorting to release objects
                // See https://github.com/jquery/sizzle/pull/225
                sortInput = null;

                return results;
              };

              indexQuery.fn.uniqueSort = function () {
                return this.pushStack(indexQuery.uniqueSort(slice.apply(this)));
              };

              Expr = indexQuery.expr = {
                // Can be adjusted by the user
                cacheLength: 50,

                createPseudo: markFunction,

                match: matchExpr,

                attrHandle: {},

                find: {},

                relative: {
                  '>': { dir: 'parentNode', first: true },
                  ' ': { dir: 'parentNode' },
                  '+': { dir: 'previousSibling', first: true },
                  '~': { dir: 'previousSibling' },
                },

                preFilter: {
                  ATTR: function (match) {
                    match[1] = match[1].replaceAll(runescape, funescape);

                    // Move the given value to match[3] whether quoted or unquoted
                    match[3] = (match[3] || match[4] || match[5] || '').replaceAll(
                      runescape,
                      funescape,
                    );

                    if (match[2] === '~=') {
                      match[3] = ' ' + match[3] + ' ';
                    }

                    return match.slice(0, 4);
                  },

                  CHILD: function (match) {
                    /* matches from matchExpr["CHILD"]
				1 type (only|nth|...)
				2 what (child|of-type)
				3 argument (even|odd|\d*|\d*n([+-]\d+)?|...)
				4 xn-component of xn+y argument ([+-]?\d*n|)
				5 sign of xn-component
				6 x of xn-component
				7 sign of y-component
				8 y of y-component
			*/
                    match[1] = match[1].toLowerCase();

                    if (match[1].slice(0, 3) === 'nth') {
                      // nth-* requires argument
                      if (!match[3]) {
                        find.error(match[0]);
                      }

                      // numeric x and y parameters for Expr.filter.CHILD
                      // remember that false/true cast respectively to 0/1
                      match[4] = +(match[4]
                        ? match[5] + (match[6] || 1)
                        : 2 * (match[3] === 'even' || match[3] === 'odd'));
                      match[5] = +(match[7] + match[8] || match[3] === 'odd');

                      // other types prohibit arguments
                    } else if (match[3]) {
                      find.error(match[0]);
                    }

                    return match;
                  },

                  PSEUDO: function (match) {
                    var excess,
                      unquoted = !match[6] && match[2];

                    if (matchExpr.CHILD.test(match[0])) {
                      return null;
                    }

                    // Accept quoted arguments as-is
                    if (match[3]) {
                      match[2] = match[4] || match[5] || '';

                      // Strip excess characters from unquoted arguments
                    } else if (
                      unquoted &&
                      rpseudo.test(unquoted) &&
                      // Get excess from tokenize (recursively)
                      (excess = tokenize(unquoted, true)) &&
                      // advance to the next closing parenthesis
                      (excess =
                        unquoted.indexOf(')', unquoted.length - excess) -
                        unquoted.length)
                    ) {
                      // excess is a negative index
                      match[0] = match[0].slice(0, excess);
                      match[2] = unquoted.slice(0, excess);
                    }

                    // Return only captures needed by the pseudo filter method (type and argument)
                    return match.slice(0, 3);
                  },
                },

                filter: {
                  TAG: function (nodeNameSelector) {
                    var expectedNodeName = nodeNameSelector
                      .replaceAll(runescape, funescape)
                      .toLowerCase();
                    return nodeNameSelector === '*'
                      ? function () {
                          return true;
                        }
                      : function (element) {
                          return nodeName(element, expectedNodeName);
                        };
                  },

                  CLASS: function (className) {
                    var pattern = classCache[className + ' '];

                    return (
                      pattern ||
                      ((pattern = new RegExp(
                        '(^|' +
                          whitespace +
                          ')' +
                          className +
                          '(' +
                          whitespace +
                          '|$)',
                      )) &&
                        classCache(className, function (element) {
                          return pattern.test(
                            (typeof element.className === 'string' &&
                              element.className) ||
                              (element.getAttribute !== undefined &&
                                element.getAttribute('class')) ||
                              '',
                          );
                        }))
                    );
                  },

                  ATTR: function (name, operator, check) {
                    return function (element) {
                      var result = find.attr(element, name);

                      if (result == undefined) {
                        return operator === '!=';
                      }
                      if (!operator) {
                        return true;
                      }

                      result += '';

                      if (operator === '=') {
                        return result === check;
                      }
                      if (operator === '!=') {
                        return result !== check;
                      }
                      if (operator === '^=') {
                        return check && result.indexOf(check) === 0;
                      }
                      if (operator === '*=') {
                        return check && result.includes(check);
                      }
                      if (operator === '$=') {
                        return check && result.slice(-check.length) === check;
                      }
                      if (operator === '~=') {
                        return (
                          (
                            ' ' +
                            result.replaceAll(rwhitespace, ' ') +
                            ' '
                          ).includes(check)
                        );
                      }
                      if (operator === '|=') {
                        return (
                          result === check ||
                          result.slice(0, check.length + 1) === check + '-'
                        );
                      }

                      return false;
                    };
                  },

                  CHILD: function (type, what, _argument, first, last) {
                    var simple = type.slice(0, 3) !== 'nth',
                      forward = type.slice(-4) !== 'last',
                      ofType = what === 'of-type';

                    return first === 1 && last === 0
                      ? // Shortcut for :nth-*(n)
                        function (element) {
                          return !!element.parentNode;
                        }
                      : function (element, _context, xml) {
                          var cache,
                            outerCache,
                            node,
                            nodeIndex,
                            start,
                            dir =
                              simple === forward
                                ? 'previousSibling'
                                : 'nextSibling',
                            parent = element.parentNode,
                            name = ofType && element.nodeName.toLowerCase(),
                            useCache = !xml && !ofType,
                            diff = false;

                          if (parent) {
                            // :(first|last|only)-(child|of-type)
                            if (simple) {
                              while (dir) {
                                node = element;
                                while ((node = node[dir])) {
                                  if (
                                    ofType
                                      ? nodeName(node, name)
                                      : node.nodeType === 1
                                  ) {
                                    return false;
                                  }
                                }

                                // Reverse direction for :only-* (if we haven't yet done so)
                                start = dir =
                                  type === 'only' && !start && 'nextSibling';
                              }
                              return true;
                            }

                            start = [
                              forward ? parent.firstChild : parent.lastChild,
                            ];

                            // non-xml :nth-child(...) stores cache data on `parent`
                            if (forward && useCache) {
                              // Seek `elem` from a previously-cached index
                              outerCache =
                                parent[expando] || (parent[expando] = {});
                              cache = outerCache[type] || [];
                              nodeIndex = cache[0] === dirruns && cache[1];
                              diff = nodeIndex && cache[2];
                              node = nodeIndex && parent.childNodes[nodeIndex];

                              while (
                                (node =
                                  (++nodeIndex && node && node[dir]) ||
                                  // Fallback to seeking `elem` from the start
                                  (diff = nodeIndex = 0) ||
                                  start.pop())
                              ) {
                                // When found, cache indexes on `parent` and break
                                if (
                                  node.nodeType === 1 &&
                                  ++diff &&
                                  node === element
                                ) {
                                  outerCache[type] = [dirruns, nodeIndex, diff];
                                  break;
                                }
                              }
                            } else {
                              // Use previously-cached element index if available
                              if (useCache) {
                                outerCache =
                                  element[expando] || (element[expando] = {});
                                cache = outerCache[type] || [];
                                nodeIndex = cache[0] === dirruns && cache[1];
                                diff = nodeIndex;
                              }

                              // xml :nth-child(...)
                              // or :nth-last-child(...) or :nth(-last)?-of-type(...)
                              if (diff === false) {
                                // Use the same loop as above to seek `elem` from the start
                                while (
                                  (node =
                                    (++nodeIndex && node && node[dir]) ||
                                    (diff = nodeIndex = 0) ||
                                    start.pop())
                                ) {
                                  if (
                                    (ofType
                                      ? nodeName(node, name)
                                      : node.nodeType === 1) &&
                                    ++diff
                                  ) {
                                    // Cache the index of each encountered element
                                    if (useCache) {
                                      outerCache =
                                        node[expando] || (node[expando] = {});
                                      outerCache[type] = [dirruns, diff];
                                    }

                                    if (node === element) {
                                      break;
                                    }
                                  }
                                }
                              }
                            }

                            // Incorporate the offset, then check against cycle size
                            diff -= last;
                            return (
                              diff === first ||
                              (diff % first === 0 && diff / first >= 0)
                            );
                          }
                        };
                  },

                  PSEUDO: function (pseudo, argument) {
                    // pseudo-class names are case-insensitive
                    // https://www.w3.org/TR/selectors/#pseudo-classes
                    // Prioritize by case sensitivity in case custom pseudos are added with uppercase letters
                    // Remember that setFilters inherits from pseudos
                    var arguments_,
                      function_ =
                        Expr.pseudos[pseudo] ||
                        Expr.setFilters[pseudo.toLowerCase()] ||
                        find.error('unsupported pseudo: ' + pseudo);

                    // The user may use createPseudo to indicate that
                    // arguments are needed to create the filter function
                    // just as jQuery does
                    if (function_[expando]) {
                      return function_(argument);
                    }

                    // But maintain support for old signatures
                    if (function_.length > 1) {
                      arguments_ = [pseudo, pseudo, '', argument];
                      return Expr.setFilters.hasOwnProperty(
                        pseudo.toLowerCase(),
                      )
                        ? markFunction(function (seed, matches) {
                            var index_,
                              matched = function_(seed, argument),
                              index__ = matched.length;
                            while (index__--) {
                              index_ = indexOf.call(seed, matched[index__]);
                              seed[index_] = !(matches[index_] = matched[index__]);
                            }
                          })
                        : function (element) {
                            return function_(element, 0, arguments_);
                          };
                    }

                    return function_;
                  },
                },

                pseudos: {
                  // Potentially complex pseudos
                  not: markFunction(function (selector) {
                    // Trim the selector passed to compile
                    // to avoid treating leading and trailing
                    // spaces as combinators
                    var input = [],
                      results = [],
                      matcher = compile(selector.replaceAll(rtrimCSS, '$1'));

                    return matcher[expando]
                      ? markFunction(function (seed, matches, _context, xml) {
                          var element,
                            unmatched = matcher(seed, null, xml, []),
                            index = seed.length;

                          // Match elements unmatched by `matcher`
                          while (index--) {
                            if ((element = unmatched[index])) {
                              seed[index] = !(matches[index] = element);
                            }
                          }
                        })
                      : function (element, _context, xml) {
                          input[0] = element;
                          matcher(input, null, xml, results);

                          // Don't keep the element
                          // (see https://github.com/jquery/sizzle/issues/299)
                          input[0] = null;
                          return !results.pop();
                        };
                  }),

                  has: markFunction(function (selector) {
                    return function (element) {
                      return find(selector, element).length > 0;
                    };
                  }),

                  contains: markFunction(function (text) {
                    text = text.replaceAll(runescape, funescape);
                    return function (element) {
                      return (
                        (element.textContent || indexQuery.text(element)).includes(text)
                      );
                    };
                  }),

                  // "Whether an element is represented by a :lang() selector
                  // is based solely on the element's language value
                  // being equal to the identifier C,
                  // or beginning with the identifier C immediately followed by "-".
                  // The matching of C against the element's language value is performed case-insensitively.
                  // The identifier C does not have to be a valid language name."
                  // https://www.w3.org/TR/selectors/#lang-pseudo
                  lang: markFunction(function (lang) {
                    // lang value must be a valid identifier
                    if (!ridentifier.test(lang || '')) {
                      find.error('unsupported lang: ' + lang);
                    }
                    lang = lang.replaceAll(runescape, funescape).toLowerCase();
                    return function (element) {
                      var elementLang;
                      do {
                        if (
                          (elementLang = documentIsHTML
                            ? element.lang
                            : element.getAttribute('xml:lang') ||
                              element.getAttribute('lang'))
                        ) {
                          elementLang = elementLang.toLowerCase();
                          return (
                            elementLang === lang ||
                            elementLang.indexOf(lang + '-') === 0
                          );
                        }
                      } while ((element = element.parentNode) && element.nodeType === 1);
                      return false;
                    };
                  }),

                  // Miscellaneous
                  target: function (element) {
                    var hash = window.location && window.location.hash;
                    return hash && hash.slice(1) === element.id;
                  },

                  root: function (element) {
                    return element === documentElement;
                  },

                  focus: function (element) {
                    return (
                      element === safeActiveElement() &&
                      document.hasFocus() &&
                      !!(element.type || element.href || ~element.tabIndex)
                    );
                  },

                  // Boolean properties
                  enabled: createDisabledPseudo(false),
                  disabled: createDisabledPseudo(true),

                  checked: function (element) {
                    // In CSS3, :checked should return both checked and selected elements
                    // https://www.w3.org/TR/2011/REC-css3-selectors-20110929/#checked
                    return (
                      (nodeName(element, 'input') && !!element.checked) ||
                      (nodeName(element, 'option') && !!element.selected)
                    );
                  },

                  selected: function (element) {
                    // Support: IE <=11+
                    // Accessing the selectedIndex property
                    // forces the browser to treat the default option as
                    // selected when in an optgroup.
                    if (element.parentNode) {
                       
                      element.parentNode.selectedIndex;
                    }

                    return element.selected === true;
                  },

                  // Contents
                  empty: function (element) {
                    // https://www.w3.org/TR/selectors/#empty-pseudo
                    // :empty is negated by element (1) or content nodes (text: 3; cdata: 4; entity ref: 5),
                    //   but not by others (comment: 8; processing instruction: 7; etc.)
                    // nodeType < 6 works because attributes (2) do not appear as children
                    for (
                      element = element.firstChild;
                      element;
                      element = element.nextSibling
                    ) {
                      if (element.nodeType < 6) {
                        return false;
                      }
                    }
                    return true;
                  },

                  parent: function (element) {
                    return !Expr.pseudos.empty(element);
                  },

                  // Element/input types
                  header: function (element) {
                    return rheader.test(element.nodeName);
                  },

                  input: function (element) {
                    return rinputs.test(element.nodeName);
                  },

                  button: function (element) {
                    return (
                      (nodeName(element, 'input') && element.type === 'button') ||
                      nodeName(element, 'button')
                    );
                  },

                  text: function (element) {
                    var attribute;
                    return (
                      nodeName(element, 'input') &&
                      element.type === 'text' &&
                      // Support: IE <10 only
                      // New HTML5 attribute values (e.g., "search") appear
                      // with elem.type === "text"
                      ((attribute = element.getAttribute('type')) == undefined ||
                        attribute.toLowerCase() === 'text')
                    );
                  },

                  // Position-in-collection
                  first: createPositionalPseudo(function () {
                    return [0];
                  }),

                  last: createPositionalPseudo(
                    function (_matchIndexes, length) {
                      return [length - 1];
                    },
                  ),

                  eq: createPositionalPseudo(
                    function (_matchIndexes, length, argument) {
                      return [argument < 0 ? argument + length : argument];
                    },
                  ),

                  even: createPositionalPseudo(function (matchIndexes, length) {
                    var index = 0;
                    for (; index < length; index += 2) {
                      matchIndexes.push(index);
                    }
                    return matchIndexes;
                  }),

                  odd: createPositionalPseudo(function (matchIndexes, length) {
                    var index = 1;
                    for (; index < length; index += 2) {
                      matchIndexes.push(index);
                    }
                    return matchIndexes;
                  }),

                  lt: createPositionalPseudo(
                    function (matchIndexes, length, argument) {
                      var index;

                      if (argument < 0) {
                        index = argument + length;
                      } else if (argument > length) {
                        index = length;
                      } else {
                        index = argument;
                      }

                      for (; --index >= 0; ) {
                        matchIndexes.push(index);
                      }
                      return matchIndexes;
                    },
                  ),

                  gt: createPositionalPseudo(
                    function (matchIndexes, length, argument) {
                      var index = argument < 0 ? argument + length : argument;
                      for (; ++index < length; ) {
                        matchIndexes.push(index);
                      }
                      return matchIndexes;
                    },
                  ),
                },
              };

              Expr.pseudos.nth = Expr.pseudos.eq;

              // Add button/input type pseudos
              for (index in {
                radio: true,
                checkbox: true,
                file: true,
                password: true,
                image: true,
              }) {
                Expr.pseudos[index] = createInputPseudo(index);
              }
              for (index in { submit: true, reset: true }) {
                Expr.pseudos[index] = createButtonPseudo(index);
              }

              // Easy API for creating new setFilters
              function setFilters() {}
              setFilters.prototype = Expr.filters = Expr.pseudos;
              Expr.setFilters = new setFilters();

              function tokenize(selector, parseOnly) {
                var matched,
                  match,
                  tokens,
                  type,
                  soFar,
                  groups,
                  preFilters,
                  cached = tokenCache[selector + ' '];

                if (cached) {
                  return parseOnly ? 0 : [...cached];
                }

                soFar = selector;
                groups = [];
                preFilters = Expr.preFilter;

                while (soFar) {
                  // Comma and first run
                  if (!matched || (match = rcomma.exec(soFar))) {
                    if (match) {
                      // Don't consume trailing commas as valid
                      soFar = soFar.slice(match[0].length) || soFar;
                    }
                    groups.push((tokens = []));
                  }

                  matched = false;

                  // Combinators
                  if ((match = rleadingCombinator.exec(soFar))) {
                    matched = match.shift();
                    tokens.push({
                      value: matched,

                      // Cast descendant combinators to space
                      type: match[0].replaceAll(rtrimCSS, ' '),
                    });
                    soFar = soFar.slice(matched.length);
                  }

                  // Filters
                  for (type in Expr.filter) {
                    if (
                      (match = matchExpr[type].exec(soFar)) &&
                      (!preFilters[type] || (match = preFilters[type](match)))
                    ) {
                      matched = match.shift();
                      tokens.push({
                        value: matched,
                        type: type,
                        matches: match,
                      });
                      soFar = soFar.slice(matched.length);
                    }
                  }

                  if (!matched) {
                    break;
                  }
                }

                // Return the length of the invalid excess
                // if we're just parsing
                // Otherwise, throw an error or return tokens
                if (parseOnly) {
                  return soFar.length;
                }

                return soFar
                  ? find.error(selector)
                  : // Cache the tokens
                    [...tokenCache(selector, groups)];
              }

              function toSelector(tokens) {
                var index = 0,
                  length = tokens.length,
                  selector = '';
                for (; index < length; index++) {
                  selector += tokens[index].value;
                }
                return selector;
              }

              function addCombinator(matcher, combinator, base) {
                var dir = combinator.dir,
                  skip = combinator.next,
                  key = skip || dir,
                  checkNonElements = base && key === 'parentNode',
                  doneName = done++;

                return combinator.first
                  ? // Check against closest ancestor/preceding element
                    function (element, context, xml) {
                      while ((element = element[dir])) {
                        if (element.nodeType === 1 || checkNonElements) {
                          return matcher(element, context, xml);
                        }
                      }
                      return false;
                    }
                  : // Check against all ancestor/preceding elements
                    function (element, context, xml) {
                      var oldCache,
                        outerCache,
                        newCache = [dirruns, doneName];

                      // We can't set arbitrary data on XML nodes, so they don't benefit from combinator caching
                      if (xml) {
                        while ((element = element[dir])) {
                          if ((element.nodeType === 1 || checkNonElements) && matcher(element, context, xml)) {
                              return true;
                            }
                        }
                      } else {
                        while ((element = element[dir])) {
                          if (element.nodeType === 1 || checkNonElements) {
                            outerCache = element[expando] || (element[expando] = {});

                            if (skip && nodeName(element, skip)) {
                              element = element[dir] || element;
                            } else if (
                              (oldCache = outerCache[key]) &&
                              oldCache[0] === dirruns &&
                              oldCache[1] === doneName
                            ) {
                              // Assign to newCache so results back-propagate to previous elements
                              return (newCache[2] = oldCache[2]);
                            } else {
                              // Reuse newcache so results back-propagate to previous elements
                              outerCache[key] = newCache;

                              // A match means we're done; a fail means we have to keep checking
                              if ((newCache[2] = matcher(element, context, xml))) {
                                return true;
                              }
                            }
                          }
                        }
                      }
                      return false;
                    };
              }

              function elementMatcher(matchers) {
                return matchers.length > 1
                  ? function (element, context, xml) {
                      var index = matchers.length;
                      while (index--) {
                        if (!matchers[index](element, context, xml)) {
                          return false;
                        }
                      }
                      return true;
                    }
                  : matchers[0];
              }

              function multipleContexts(selector, contexts, results) {
                var index = 0,
                  length = contexts.length;
                for (; index < length; index++) {
                  find(selector, contexts[index], results);
                }
                return results;
              }

              function condense(unmatched, map, filter, context, xml) {
                var element,
                  newUnmatched = [],
                  index = 0,
                  length = unmatched.length,
                  mapped = map != undefined;

                for (; index < length; index++) {
                  if ((element = unmatched[index]) && (!filter || filter(element, context, xml))) {
                      newUnmatched.push(element);
                      if (mapped) {
                        map.push(index);
                      }
                    }
                }

                return newUnmatched;
              }

              function setMatcher(
                preFilter,
                selector,
                matcher,
                postFilter,
                postFinder,
                postSelector,
              ) {
                if (postFilter && !postFilter[expando]) {
                  postFilter = setMatcher(postFilter);
                }
                if (postFinder && !postFinder[expando]) {
                  postFinder = setMatcher(postFinder, postSelector);
                }
                return markFunction(function (seed, results, context, xml) {
                  var temporary,
                    index,
                    element,
                    matcherOut,
                    preMap = [],
                    postMap = [],
                    preexisting = results.length,
                    // Get initial elements from seed or context
                    elements =
                      seed ||
                      multipleContexts(
                        selector || '*',
                        context.nodeType ? [context] : context,
                        [],
                      ),
                    // Prefilter to get matcher input, preserving a map for seed-results synchronization
                    matcherIn =
                      preFilter && (seed || !selector)
                        ? condense(elements, preMap, preFilter, context, xml)
                        : elements;

                  if (matcher) {
                    // If we have a postFinder, or filtered seed, or non-seed postFilter
                    // or preexisting results,
                    matcherOut =
                      postFinder ||
                      (seed ? preFilter : preexisting || postFilter)
                        ? // ...intermediate processing is necessary
                          []
                        : // ...otherwise use results directly
                          results;

                    // Find primary matches
                    matcher(matcherIn, matcherOut, context, xml);
                  } else {
                    matcherOut = matcherIn;
                  }

                  // Apply postFilter
                  if (postFilter) {
                    temporary = condense(matcherOut, postMap);
                    postFilter(temporary, [], context, xml);

                    // Un-match failing elements by moving them back to matcherIn
                    index = temporary.length;
                    while (index--) {
                      if ((element = temporary[index])) {
                        matcherOut[postMap[index]] = !(matcherIn[postMap[index]] =
                          element);
                      }
                    }
                  }

                  if (seed) {
                    if (postFinder || preFilter) {
                      if (postFinder) {
                        // Get the final matcherOut by condensing this intermediate into postFinder contexts
                        temporary = [];
                        index = matcherOut.length;
                        while (index--) {
                          if ((element = matcherOut[index])) {
                            // Restore matcherIn since elem is not yet a final match
                            temporary.push((matcherIn[index] = element));
                          }
                        }
                        postFinder(null, (matcherOut = []), temporary, xml);
                      }

                      // Move matched elements from seed to results to keep them synchronized
                      index = matcherOut.length;
                      while (index--) {
                        if (
                          (element = matcherOut[index]) &&
                          (temporary = postFinder
                            ? indexOf.call(seed, element)
                            : preMap[index]) > -1
                        ) {
                          seed[temporary] = !(results[temporary] = element);
                        }
                      }
                    }

                    // Add elements to results, through postFinder if defined
                  } else {
                    matcherOut = condense(
                      matcherOut === results
                        ? matcherOut.splice(preexisting)
                        : matcherOut,
                    );
                    if (postFinder) {
                      postFinder(null, results, matcherOut, xml);
                    } else {
                      push.apply(results, matcherOut);
                    }
                  }
                });
              }

              function matcherFromTokens(tokens) {
                var checkContext,
                  matcher,
                  index,
                  length = tokens.length,
                  leadingRelative = Expr.relative[tokens[0].type],
                  implicitRelative = leadingRelative || Expr.relative[' '],
                  index_ = leadingRelative ? 1 : 0,
                  // The foundational matcher ensures that elements are reachable from top-level context(s)
                  matchContext = addCombinator(
                    function (element) {
                      return element === checkContext;
                    },
                    implicitRelative,
                    true,
                  ),
                  matchAnyContext = addCombinator(
                    function (element) {
                      return indexOf.call(checkContext, element) > -1;
                    },
                    implicitRelative,
                    true,
                  ),
                  matchers = [
                    function (element, context, xml) {
                      // Support: IE 11+, Edge 17 - 18+
                      // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
                      // two documents; shallow comparisons work.
                       
                      var returnValue =
                        (!leadingRelative &&
                          (xml || context != outermostContext)) ||
                        ((checkContext = context).nodeType
                          ? matchContext(element, context, xml)
                          : matchAnyContext(element, context, xml));

                      // Avoid hanging onto element
                      // (see https://github.com/jquery/sizzle/issues/299)
                      checkContext = null;
                      return returnValue;
                    },
                  ];

                for (; index_ < length; index_++) {
                  if ((matcher = Expr.relative[tokens[index_].type])) {
                    matchers = [
                      addCombinator(elementMatcher(matchers), matcher),
                    ];
                  } else {
                    matcher = Expr.filter[tokens[index_].type].apply(
                      null,
                      tokens[index_].matches,
                    );

                    // Return special upon seeing a positional matcher
                    if (matcher[expando]) {
                      // Find the next relative operator (if any) for proper handling
                      index = ++index_;
                      for (; index < length; index++) {
                        if (Expr.relative[tokens[index].type]) {
                          break;
                        }
                      }
                      return setMatcher(
                        index_ > 1 && elementMatcher(matchers),
                        index_ > 1 &&
                          toSelector(
                            // If the preceding token was a descendant combinator, insert an implicit any-element `*`
                            tokens.slice(0, index_ - 1).concat({
                              value: tokens[index_ - 2].type === ' ' ? '*' : '',
                            }),
                          ).replaceAll(rtrimCSS, '$1'),
                        matcher,
                        index_ < index && matcherFromTokens(tokens.slice(index_, index)),
                        index < length &&
                          matcherFromTokens((tokens = tokens.slice(index))),
                        index < length && toSelector(tokens),
                      );
                    }
                    matchers.push(matcher);
                  }
                }

                return elementMatcher(matchers);
              }

              function matcherFromGroupMatchers(elementMatchers, setMatchers) {
                var bySet = setMatchers.length > 0,
                  byElement = elementMatchers.length > 0,
                  superMatcher = function (
                    seed,
                    context,
                    xml,
                    results,
                    outermost,
                  ) {
                    var element,
                      index,
                      matcher,
                      matchedCount = 0,
                      index_ = '0',
                      unmatched = seed && [],
                      setMatched = [],
                      contextBackup = outermostContext,
                      // We must always have either seed elements or outermost context
                      elements =
                        seed || (byElement && Expr.find.TAG('*', outermost)),
                      // Use integer dirruns iff this is the outermost matcher
                      dirrunsUnique = (dirruns +=
                        contextBackup == undefined ? 1 : Math.random() || 0.1),
                      length = elements.length;

                    if (outermost) {
                      // Support: IE 11+, Edge 17 - 18+
                      // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
                      // two documents; shallow comparisons work.
                       
                      outermostContext =
                        context == document || context || outermost;
                    }

                    // Add elements passing elementMatchers directly to results
                    // Support: iOS <=7 - 9 only
                    // Tolerate NodeList properties (IE: "length"; Safari: <number>) matching
                    // elements by id. (see trac-14142)
                    for (; index_ !== length && (element = elements[index_]) != undefined; index_++) {
                      if (byElement && element) {
                        index = 0;

                        // Support: IE 11+, Edge 17 - 18+
                        // IE/Edge sometimes throw a "Permission denied" error when strict-comparing
                        // two documents; shallow comparisons work.
                         
                        if (!context && element.ownerDocument != document) {
                          setDocument(element);
                          xml = !documentIsHTML;
                        }
                        while ((matcher = elementMatchers[index++])) {
                          if (matcher(element, context || document, xml)) {
                            push.call(results, element);
                            break;
                          }
                        }
                        if (outermost) {
                          dirruns = dirrunsUnique;
                        }
                      }

                      // Track unmatched elements for set filters
                      if (bySet) {
                        // They will have gone through all possible matchers
                        if ((element = !matcher && element)) {
                          matchedCount--;
                        }

                        // Lengthen the array for every element, matched or not
                        if (seed) {
                          unmatched.push(element);
                        }
                      }
                    }

                    // `i` is now the count of elements visited above, and adding it to `matchedCount`
                    // makes the latter nonnegative.
                    matchedCount += index_;

                    // Apply set filters to unmatched elements
                    // NOTE: This can be skipped if there are no unmatched elements (i.e., `matchedCount`
                    // equals `i`), unless we didn't visit _any_ elements in the above loop because we have
                    // no element matchers and no seed.
                    // Incrementing an initially-string "0" `i` allows `i` to remain a string only in that
                    // case, which will result in a "00" `matchedCount` that differs from `i` but is also
                    // numerically zero.
                    if (bySet && index_ !== matchedCount) {
                      index = 0;
                      while ((matcher = setMatchers[index++])) {
                        matcher(unmatched, setMatched, context, xml);
                      }

                      if (seed) {
                        // Reintegrate element matches to eliminate the need for sorting
                        if (matchedCount > 0) {
                          while (index_--) {
                            if (!(unmatched[index_] || setMatched[index_])) {
                              setMatched[index_] = pop.call(results);
                            }
                          }
                        }

                        // Discard index placeholder values to get only actual matches
                        setMatched = condense(setMatched);
                      }

                      // Add matches to results
                      push.apply(results, setMatched);

                      // Seedless set matches succeeding multiple successful matchers stipulate sorting
                      if (
                        outermost &&
                        !seed &&
                        setMatched.length > 0 &&
                        matchedCount + setMatchers.length > 1
                      ) {
                        indexQuery.uniqueSort(results);
                      }
                    }

                    // Override manipulation of globals by nested matchers
                    if (outermost) {
                      dirruns = dirrunsUnique;
                      outermostContext = contextBackup;
                    }

                    return unmatched;
                  };

                return bySet ? markFunction(superMatcher) : superMatcher;
              }

              function compile(selector, match /* Internal Use Only */) {
                var index,
                  setMatchers = [],
                  elementMatchers = [],
                  cached = compilerCache[selector + ' '];

                if (!cached) {
                  // Generate a function of recursive functions that can be used to check each element
                  if (!match) {
                    match = tokenize(selector);
                  }
                  index = match.length;
                  while (index--) {
                    cached = matcherFromTokens(match[index]);
                    if (cached[expando]) {
                      setMatchers.push(cached);
                    } else {
                      elementMatchers.push(cached);
                    }
                  }

                  // Cache the compiled function
                  cached = compilerCache(
                    selector,
                    matcherFromGroupMatchers(elementMatchers, setMatchers),
                  );

                  // Save selector and tokenization
                  cached.selector = selector;
                }
                return cached;
              }

              /**
               * A low-level selection function that works with jQuery's compiled
               *  selector functions
               * @param {String|Function} selector A selector or a pre-compiled
               *  selector function built with jQuery selector compile
               * @param {Element} context
               * @param {Array} [results]
               * @param {Array} [seed] A set of elements to match against
               */
              function select(selector, context, results, seed) {
                var index,
                  tokens,
                  token,
                  type,
                  find,
                  compiled = typeof selector === 'function' && selector,
                  match =
                    !seed &&
                    tokenize((selector = compiled.selector || selector));

                results = results || [];

                // Try to minimize operations if there is only one selector in the list and no seed
                // (the latter of which guarantees us context)
                if (match.length === 1) {
                  // Reduce context if the leading compound selector is an ID
                  tokens = match[0] = [...match[0]];
                  if (
                    tokens.length > 2 &&
                    (token = tokens[0]).type === 'ID' &&
                    context.nodeType === 9 &&
                    documentIsHTML &&
                    Expr.relative[tokens[1].type]
                  ) {
                    context = (Expr.find.ID(
                      token.matches[0].replaceAll(runescape, funescape),
                      context,
                    ) || [])[0];
                    if (!context) {
                      return results;

                      // Precompiled matchers will still verify ancestry, so step up a level
                    } else if (compiled) {
                      context = context.parentNode;
                    }

                    selector = selector.slice(tokens.shift().value.length);
                  }

                  // Fetch a seed set for right-to-left matching
                  index = matchExpr.needsContext.test(selector) ? 0 : tokens.length;
                  while (index--) {
                    token = tokens[index];

                    // Abort if we hit a combinator
                    if (Expr.relative[(type = token.type)]) {
                      break;
                    }
                    if ((find = Expr.find[type]) && // Search, expanding context for leading sibling combinators
                      
                        (seed = find(
                          token.matches[0].replaceAll(runescape, funescape),
                          (rsibling.test(tokens[0].type) &&
                            testContext(context.parentNode)) ||
                            context,
                        ))
                      ) {
                        // If seed is empty or no tokens remain, we can return early
                        tokens.splice(index, 1);
                        selector = seed.length && toSelector(tokens);
                        if (!selector) {
                          push.apply(results, seed);
                          return results;
                        }

                        break;
                      }
                  }
                }

                // Compile and execute a filtering function if one is not provided
                // Provide `match` to avoid retokenization if we modified the selector above
                (compiled || compile(selector, match))(
                  seed,
                  context,
                  !documentIsHTML,
                  results,
                  !context ||
                    (rsibling.test(selector) &&
                      testContext(context.parentNode)) ||
                    context,
                );
                return results;
              }

              // One-time assignments

              // Support: Android <=4.0 - 4.1+
              // Sort stability
              support.sortStable =
                expando.split('').sort(sortOrder).join('') === expando;

              // Initialize against the default document
              setDocument();

              // Support: Android <=4.0 - 4.1+
              // Detached nodes confoundingly follow *each other*
              support.sortDetached = assert(function (element) {
                // Should return 1, but returns 4 (following)
                return (
                  element.compareDocumentPosition(
                    document.createElement('fieldset'),
                  ) & 1
                );
              });

              indexQuery.find = find;

              // Deprecated
              indexQuery.expr[':'] = indexQuery.expr.pseudos;
              indexQuery.unique = indexQuery.uniqueSort;

              // These have always been private, but they used to be documented as part of
              // Sizzle so let's maintain them for now for backwards compatibility purposes.
              find.compile = compile;
              find.select = select;
              find.setDocument = setDocument;
              find.tokenize = tokenize;

              find.escape = indexQuery.escapeSelector;
              find.getText = indexQuery.text;
              find.isXML = indexQuery.isXMLDoc;
              find.selectors = indexQuery.expr;
              find.support = indexQuery.support;
              find.uniqueSort = indexQuery.uniqueSort;

               
            })();

            var dir = function (element, dir, until) {
              var matched = [],
                truncate = until !== undefined;

              while ((element = element[dir]) && element.nodeType !== 9) {
                if (element.nodeType === 1) {
                  if (truncate && indexQuery(element).is(until)) {
                    break;
                  }
                  matched.push(element);
                }
              }
              return matched;
            };

            var siblings = function (n, element) {
              var matched = [];

              for (; n; n = n.nextSibling) {
                if (n.nodeType === 1 && n !== element) {
                  matched.push(n);
                }
              }

              return matched;
            };

            var rneedsContext = indexQuery.expr.match.needsContext;

            var rsingleTag =
              /^<([a-z][^\/\0>:\u0020\t\r\n\f]*)[\u0020\t\r\n\f]*\/?>(?:<\/\1>|)$/i;

            // Implement the identical functionality for filter and not
            function winnow(elements, qualifier, not) {
              if (isFunction(qualifier)) {
                return indexQuery.grep(elements, function (element, index) {
                  return !!qualifier.call(element, index, element) !== not;
                });
              }

              // Single element
              if (qualifier.nodeType) {
                return indexQuery.grep(elements, function (element) {
                  return (element === qualifier) !== not;
                });
              }

              // Arraylike of elements (jQuery, arguments, Array)
              if (typeof qualifier !== 'string') {
                return indexQuery.grep(elements, function (element) {
                  return indexOf.call(qualifier, element) > -1 !== not;
                });
              }

              // Filtered directly for both simple and complex selectors
              return indexQuery.filter(qualifier, elements, not);
            }

            indexQuery.filter = function (expr, elements, not) {
              var element = elements[0];

              if (not) {
                expr = ':not(' + expr + ')';
              }

              if (elements.length === 1 && element.nodeType === 1) {
                return indexQuery.find.matchesSelector(element, expr) ? [element] : [];
              }

              return indexQuery.find.matches(
                expr,
                indexQuery.grep(elements, function (element) {
                  return element.nodeType === 1;
                }),
              );
            };

            indexQuery.fn.extend({
              find: function (selector) {
                var index,
                  returnValue,
                  length = this.length,
                  self = this;

                if (typeof selector !== 'string') {
                  return this.pushStack(
                    indexQuery(selector).filter(function () {
                      for (index = 0; index < length; index++) {
                        if (indexQuery.contains(self[index], this)) {
                          return true;
                        }
                      }
                    }),
                  );
                }

                returnValue = this.pushStack([]);

                for (index = 0; index < length; index++) {
                  indexQuery.find(selector, self[index], returnValue);
                }

                return length > 1 ? indexQuery.uniqueSort(returnValue) : returnValue;
              },
              filter: function (selector) {
                return this.pushStack(winnow(this, selector || [], false));
              },
              not: function (selector) {
                return this.pushStack(winnow(this, selector || [], true));
              },
              is: function (selector) {
                return winnow(
                  this,

                  // If this is a positional/relative selector, check membership in the returned set
                  // so $("p:first").is("p:last") won't return true for a doc with two "p".
                  typeof selector === 'string' && rneedsContext.test(selector)
                    ? indexQuery(selector)
                    : selector || [],
                  false,
                ).length > 0;
              },
            });

            // Initialize a jQuery object

            // A central reference to the root jQuery(document)
            var rootjQuery,
              // A simple way to check for HTML strings
              // Prioritize #id over <tag> to avoid XSS via location.hash (trac-9521)
              // Strict HTML recognition (trac-11290: must start with <)
              // Shortcut simple #id case for speed
              rquickExpr = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/,
              init = (indexQuery.fn.init = function (selector, context, root) {
                var match, element;

                // HANDLE: $(""), $(null), $(undefined), $(false)
                if (!selector) {
                  return this;
                }

                // Method init() accepts an alternate rootjQuery
                // so migrate can support jQuery.sub (gh-2101)
                root = root || rootjQuery;

                // Handle HTML strings
                if (typeof selector === 'string') {
                  if (
                    selector[0] === '<' &&
                    selector.at(-1) === '>' &&
                    selector.length >= 3
                  ) {
                    // Assume that strings that start and end with <> are HTML and skip the regex check
                    match = [null, selector, null];
                  } else {
                    match = rquickExpr.exec(selector);
                  }

                  // Match html or make sure no context is specified for #id
                  if (match && (match[1] || !context)) {
                    // HANDLE: $(html) -> $(array)
                    if (match[1]) {
                      context =
                        context instanceof indexQuery ? context[0] : context;

                      // Option to run scripts is true for back-compat
                      // Intentionally let the error be thrown if parseHTML is not present
                      indexQuery.merge(
                        this,
                        indexQuery.parseHTML(
                          match[1],
                          context && context.nodeType
                            ? context.ownerDocument || context
                            : document,
                          true,
                        ),
                      );

                      // HANDLE: $(html, props)
                      if (
                        rsingleTag.test(match[1]) &&
                        indexQuery.isPlainObject(context)
                      ) {
                        for (match in context) {
                          // Properties of context are called as methods if possible
                          if (isFunction(this[match])) {
                            this[match](context[match]);

                            // ...and otherwise set as attributes
                          } else {
                            this.attr(match, context[match]);
                          }
                        }
                      }

                      return this;

                      // HANDLE: $(#id)
                    } else {
                      element = document.getElementById(match[2]);

                      if (element) {
                        // Inject the element directly into the jQuery object
                        this[0] = element;
                        this.length = 1;
                      }
                      return this;
                    }

                    // HANDLE: $(expr, $(...))
                  } else if (!context || context.jquery) {
                    return (context || root).find(selector);

                    // HANDLE: $(expr, context)
                    // (which is just equivalent to: $(context).find(expr)
                  } else {
                    return this.constructor(context).find(selector);
                  }

                  // HANDLE: $(DOMElement)
                } else if (selector.nodeType) {
                  this[0] = selector;
                  this.length = 1;
                  return this;

                  // HANDLE: $(function)
                  // Shortcut for document ready
                } else if (isFunction(selector)) {
                  return root.ready === undefined
                    ? selector(indexQuery)
                    : // Execute immediately if ready is not present
                      root.ready(selector);
                }

                return indexQuery.makeArray(selector, this);
              });

            // Give the init function the jQuery prototype for later instantiation
            init.prototype = indexQuery.fn;

            // Initialize central reference
            rootjQuery = indexQuery(document);

            var rparentsprev = /^(?:parents|prev(?:Until|All))/,
              // Methods guaranteed to produce a unique set when starting from a unique set
              guaranteedUnique = {
                children: true,
                contents: true,
                next: true,
                prev: true,
              };

            indexQuery.fn.extend({
              has: function (target) {
                var targets = indexQuery(target, this),
                  l = targets.length;

                return this.filter(function () {
                  var index = 0;
                  for (; index < l; index++) {
                    if (indexQuery.contains(this, targets[index])) {
                      return true;
                    }
                  }
                });
              },

              closest: function (selectors, context) {
                var current,
                  index = 0,
                  l = this.length,
                  matched = [],
                  targets = typeof selectors !== 'string' && indexQuery(selectors);

                // Positional selectors never match, since there's no _selection_ context
                if (!rneedsContext.test(selectors)) {
                  for (; index < l; index++) {
                    for (
                      current = this[index];
                      current && current !== context;
                      current = current.parentNode
                    ) {
                      // Always skip document fragments
                      if (
                        current.nodeType < 11 &&
                        (targets
                          ? targets.index(current) > -1
                          : // Don't pass non-elements to jQuery#find
                            current.nodeType === 1 &&
                            indexQuery.find.matchesSelector(current, selectors))
                      ) {
                        matched.push(current);
                        break;
                      }
                    }
                  }
                }

                return this.pushStack(
                  matched.length > 1 ? indexQuery.uniqueSort(matched) : matched,
                );
              },

              // Determine the position of an element within the set
              index: function (element) {
                // No argument, return index in parent
                if (!element) {
                  return this[0] && this[0].parentNode
                    ? this.first().prevAll().length
                    : -1;
                }

                // Index in selector
                if (typeof element === 'string') {
                  return indexOf.call(indexQuery(element), this[0]);
                }

                // Locate the position of the desired element
                return indexOf.call(
                  this,

                  // If it receives a jQuery object, the first element is used
                  element.jquery ? element[0] : element,
                );
              },

              add: function (selector, context) {
                return this.pushStack(
                  indexQuery.uniqueSort(
                    indexQuery.merge(this.get(), indexQuery(selector, context)),
                  ),
                );
              },

              addBack: function (selector) {
                return this.add(
                  selector == undefined
                    ? this.prevObject
                    : this.prevObject.filter(selector),
                );
              },
            });

            function sibling(current, dir) {
              while ((current = current[dir]) && current.nodeType !== 1) {}
              return current;
            }

            indexQuery.each(
              {
                parent: function (element) {
                  var parent = element.parentNode;
                  return parent && parent.nodeType !== 11 ? parent : null;
                },
                parents: function (element) {
                  return dir(element, 'parentNode');
                },
                parentsUntil: function (element, _index, until) {
                  return dir(element, 'parentNode', until);
                },
                next: function (element) {
                  return sibling(element, 'nextSibling');
                },
                prev: function (element) {
                  return sibling(element, 'previousSibling');
                },
                nextAll: function (element) {
                  return dir(element, 'nextSibling');
                },
                prevAll: function (element) {
                  return dir(element, 'previousSibling');
                },
                nextUntil: function (element, _index, until) {
                  return dir(element, 'nextSibling', until);
                },
                prevUntil: function (element, _index, until) {
                  return dir(element, 'previousSibling', until);
                },
                siblings: function (element) {
                  return siblings((element.parentNode || {}).firstChild, element);
                },
                children: function (element) {
                  return siblings(element.firstChild);
                },
                contents: function (element) {
                  if (
                    element.contentDocument != undefined &&
                    // Support: IE 11+
                    // <object> elements with no `data` attribute has an object
                    // `contentDocument` with a `null` prototype.
                    getProto(element.contentDocument)
                  ) {
                    return element.contentDocument;
                  }

                  // Support: IE 9 - 11 only, iOS 7 only, Android Browser <=4.3 only
                  // Treat the template element as a regular one in browsers that
                  // don't support it.
                  if (nodeName(element, 'template')) {
                    element = element.content || element;
                  }

                  return indexQuery.merge([], element.childNodes);
                },
              },
              function (name, function_) {
                indexQuery.fn[name] = function (until, selector) {
                  var matched = indexQuery.map(this, function_, until);

                  if (name.slice(-5) !== 'Until') {
                    selector = until;
                  }

                  if (selector && typeof selector === 'string') {
                    matched = indexQuery.filter(selector, matched);
                  }

                  if (this.length > 1) {
                    // Remove duplicates
                    if (!guaranteedUnique[name]) {
                      indexQuery.uniqueSort(matched);
                    }

                    // Reverse order for parents* and prev-derivatives
                    if (rparentsprev.test(name)) {
                      matched.reverse();
                    }
                  }

                  return this.pushStack(matched);
                };
              },
            );
            var rnothtmlwhite = /[^\u0020\t\r\n\f]+/g;

            // Convert String-formatted options into Object-formatted ones
            function createOptions(options) {
              var object = {};
              indexQuery.each(
                options.match(rnothtmlwhite) || [],
                function (_, flag) {
                  object[flag] = true;
                },
              );
              return object;
            }

            /*
             * Create a callback list using the following parameters:
             *
             *	options: an optional list of space-separated options that will change how
             *			the callback list behaves or a more traditional option object
             *
             * By default a callback list will act like an event callback list and can be
             * "fired" multiple times.
             *
             * Possible options:
             *
             *	once:			will ensure the callback list can only be fired once (like a Deferred)
             *
             *	memory:			will keep track of previous values and will call any callback added
             *					after the list has been fired right away with the latest "memorized"
             *					values (like a Deferred)
             *
             *	unique:			will ensure a callback can only be added once (no duplicate in the list)
             *
             *	stopOnFalse:	interrupt callings when a callback returns false
             *
             */
            indexQuery.Callbacks = function (options) {
              // Convert options from String-formatted to Object-formatted if needed
              // (we check in cache first)
              options =
                typeof options === 'string'
                  ? createOptions(options)
                  : indexQuery.extend({}, options);

              var // Flag to know if list is currently firing
                firing,
                // Last fire value for non-forgettable lists
                memory,
                // Flag to know if list was already fired
                fired,
                // Flag to prevent firing
                locked,
                // Actual callback list
                list = [],
                // Queue of execution data for repeatable lists
                queue = [],
                // Index of currently firing callback (modified by add/remove as needed)
                firingIndex = -1,
                // Fire callbacks
                fire = function () {
                  // Enforce single-firing
                  locked = locked || options.once;

                  // Execute callbacks for all pending executions,
                  // respecting firingIndex overrides and runtime changes
                  fired = firing = true;
                  for (; queue.length > 0; firingIndex = -1) {
                    memory = queue.shift();
                    while (++firingIndex < list.length) {
                      // Run callback and check for early termination
                      if (
                        list[firingIndex].apply(memory[0], memory[1]) ===
                          false &&
                        options.stopOnFalse
                      ) {
                        // Jump to end and forget the data so .add doesn't re-fire
                        firingIndex = list.length;
                        memory = false;
                      }
                    }
                  }

                  // Forget the data if we're done with it
                  if (!options.memory) {
                    memory = false;
                  }

                  firing = false;

                  // Clean up if we're done firing for good
                  if (locked) {
                    // Keep an empty list if we have data for future add calls
                    if (memory) {
                      list = [];

                      // Otherwise, this object is spent
                    } else {
                      list = '';
                    }
                  }
                },
                // Actual Callbacks object
                self = {
                  // Add a callback or a collection of callbacks to the list
                  add: function () {
                    if (list) {
                      // If we have memory from a past run, we should fire after adding
                      if (memory && !firing) {
                        firingIndex = list.length - 1;
                        queue.push(memory);
                      }

                      (function add(arguments_) {
                        indexQuery.each(arguments_, function (_, argument) {
                          if (isFunction(argument)) {
                            if (!options.unique || !self.has(argument)) {
                              list.push(argument);
                            }
                          } else if (
                            argument &&
                            argument.length > 0 &&
                            toType(argument) !== 'string'
                          ) {
                            // Inspect recursively
                            add(argument);
                          }
                        });
                      })(arguments);

                      if (memory && !firing) {
                        fire();
                      }
                    }
                    return this;
                  },

                  // Remove a callback from the list
                  remove: function () {
                    indexQuery.each(arguments, function (_, argument) {
                      var index;
                      while ((index = indexQuery.inArray(argument, list, index)) > -1) {
                        list.splice(index, 1);

                        // Handle firing indexes
                        if (index <= firingIndex) {
                          firingIndex--;
                        }
                      }
                    });
                    return this;
                  },

                  // Check if a given callback is in the list.
                  // If no argument is given, return whether or not list has callbacks attached.
                  has: function (function_) {
                    return function_ ? indexQuery.inArray(function_, list) > -1 : list.length > 0;
                  },

                  // Remove all callbacks from the list
                  empty: function () {
                    if (list) {
                      list = [];
                    }
                    return this;
                  },

                  // Disable .fire and .add
                  // Abort any current/pending executions
                  // Clear all callbacks and values
                  disable: function () {
                    locked = queue = [];
                    list = memory = '';
                    return this;
                  },
                  disabled: function () {
                    return !list;
                  },

                  // Disable .fire
                  // Also disable .add unless we have memory (since it would have no effect)
                  // Abort any pending executions
                  lock: function () {
                    locked = queue = [];
                    if (!memory && !firing) {
                      list = memory = '';
                    }
                    return this;
                  },
                  locked: function () {
                    return !!locked;
                  },

                  // Call all callbacks with the given context and arguments
                  fireWith: function (context, arguments_) {
                    if (!locked) {
                      arguments_ = arguments_ || [];
                      arguments_ = [context, arguments_.slice ? [...arguments_] : arguments_];
                      queue.push(arguments_);
                      if (!firing) {
                        fire();
                      }
                    }
                    return this;
                  },

                  // Call all the callbacks with the given arguments
                  fire: function () {
                    self.fireWith(this, arguments);
                    return this;
                  },

                  // To know if the callbacks have already been called at least once
                  fired: function () {
                    return !!fired;
                  },
                };

              return self;
            };

            function Identity(v) {
              return v;
            }
            function Thrower(ex) {
              throw ex;
            }

            function adoptValue(value, resolve, reject, noValue) {
              var method;

              try {
                // Check for promise aspect first to privilege synchronous behavior
                if (value && isFunction((method = value.promise))) {
                  method.call(value).done(resolve).fail(reject);

                  // Other thenables
                } else if (value && isFunction((method = value.then))) {
                  method.call(value, resolve, reject);

                  // Other non-thenables
                } else {
                  // Control `resolve` arguments by letting Array#slice cast boolean `noValue` to integer:
                  // * false: [ value ].slice( 0 ) => resolve( value )
                  // * true: [ value ].slice( 1 ) => resolve()
                  resolve.apply(undefined, [value].slice(noValue));
                }

                // For Promises/A+, convert exceptions into rejections
                // Since jQuery.when doesn't unwrap thenables, we can skip the extra checks appearing in
                // Deferred#then to conditionally suppress rejection.
              } catch (error) {
                // Support: Android 4.0 only
                // Strict mode functions invoked without .call/.apply get global-object context
                reject.apply(undefined, [error]);
              }
            }

            indexQuery.extend({
              Deferred: function (function_) {
                var tuples = [
                    // action, add listener, callbacks,
                    // ... .then handlers, argument index, [final state]
                    [
                      'notify',
                      'progress',
                      indexQuery.Callbacks('memory'),
                      indexQuery.Callbacks('memory'),
                      2,
                    ],
                    [
                      'resolve',
                      'done',
                      indexQuery.Callbacks('once memory'),
                      indexQuery.Callbacks('once memory'),
                      0,
                      'resolved',
                    ],
                    [
                      'reject',
                      'fail',
                      indexQuery.Callbacks('once memory'),
                      indexQuery.Callbacks('once memory'),
                      1,
                      'rejected',
                    ],
                  ],
                  state = 'pending',
                  promise = {
                    state: function () {
                      return state;
                    },
                    always: function () {
                      deferred.done(arguments).fail(arguments);
                      return this;
                    },
                    catch: function (function__) {
                      return promise.then(null, function__);
                    },

                    // Keep pipe for back-compat
                    pipe: function (/* fnDone, fnFail, fnProgress */) {
                      var fns = arguments;

                      return indexQuery
                        .Deferred(function (newDefer) {
                          indexQuery.each(tuples, function (_index, tuple) {
                            // Map tuples (progress, done, fail) to arguments (done, fail, progress)
                            var function__ = isFunction(fns[tuple[4]]) && fns[tuple[4]];

                            // deferred.progress(function() { bind to newDefer or newDefer.notify })
                            // deferred.done(function() { bind to newDefer or newDefer.resolve })
                            // deferred.fail(function() { bind to newDefer or newDefer.reject })
                            deferred[tuple[1]](function () {
                              var returned = function__ && Reflect.apply(function__, this, arguments);
                              if (returned && isFunction(returned.promise)) {
                                returned
                                  .promise()
                                  .progress(newDefer.notify)
                                  .done(newDefer.resolve)
                                  .fail(newDefer.reject);
                              } else {
                                newDefer[tuple[0] + 'With'](
                                  this,
                                  function__ ? [returned] : arguments,
                                );
                              }
                            });
                          });
                          fns = null;
                        })
                        .promise();
                    },
                    then: function (onFulfilled, onRejected, onProgress) {
                      var maxDepth = 0;
                      function resolve(depth, deferred, handler, special) {
                        return function () {
                          var that = this,
                            arguments_ = arguments,
                            mightThrow = function () {
                              var returned, then;

                              // Support: Promises/A+ section 2.3.3.3.3
                              // https://promisesaplus.com/#point-59
                              // Ignore double-resolution attempts
                              if (depth < maxDepth) {
                                return;
                              }

                              returned = handler.apply(that, arguments_);

                              // Support: Promises/A+ section 2.3.1
                              // https://promisesaplus.com/#point-48
                              if (returned === deferred.promise()) {
                                throw new TypeError('Thenable self-resolution');
                              }

                              // Support: Promises/A+ sections 2.3.3.1, 3.5
                              // https://promisesaplus.com/#point-54
                              // https://promisesaplus.com/#point-75
                              // Retrieve `then` only once
                              then =
                                returned &&
                                // Support: Promises/A+ section 2.3.4
                                // https://promisesaplus.com/#point-64
                                // Only check objects and functions for thenability
                                (typeof returned === 'object' ||
                                  typeof returned === 'function') &&
                                returned.then;

                              // Handle a returned thenable
                              if (isFunction(then)) {
                                // Special processors (notify) just wait for resolution
                                if (special) {
                                  then.call(
                                    returned,
                                    resolve(
                                      maxDepth,
                                      deferred,
                                      Identity,
                                      special,
                                    ),
                                    resolve(
                                      maxDepth,
                                      deferred,
                                      Thrower,
                                      special,
                                    ),
                                  );

                                  // Normal processors (resolve) also hook into progress
                                } else {
                                  // ...and disregard older resolution values
                                  maxDepth++;

                                  then.call(
                                    returned,
                                    resolve(
                                      maxDepth,
                                      deferred,
                                      Identity,
                                      special,
                                    ),
                                    resolve(
                                      maxDepth,
                                      deferred,
                                      Thrower,
                                      special,
                                    ),
                                    resolve(
                                      maxDepth,
                                      deferred,
                                      Identity,
                                      deferred.notifyWith,
                                    ),
                                  );
                                }

                                // Handle all other returned values
                              } else {
                                // Only substitute handlers pass on context
                                // and multiple values (non-spec behavior)
                                if (handler !== Identity) {
                                  that = undefined;
                                  arguments_ = [returned];
                                }

                                // Process the value(s)
                                // Default process is resolve
                                (special || deferred.resolveWith)(that, arguments_);
                              }
                            },
                            // Only normal processors (resolve) catch and reject exceptions
                            process = special
                              ? mightThrow
                              : function () {
                                  try {
                                    mightThrow();
                                  } catch (error) {
                                    if (indexQuery.Deferred.exceptionHook) {
                                      indexQuery.Deferred.exceptionHook(
                                        error,
                                        process.error,
                                      );
                                    }

                                    // Support: Promises/A+ section 2.3.3.3.4.1
                                    // https://promisesaplus.com/#point-61
                                    // Ignore post-resolution exceptions
                                    if (depth + 1 >= maxDepth) {
                                      // Only substitute handlers pass on context
                                      // and multiple values (non-spec behavior)
                                      if (handler !== Thrower) {
                                        that = undefined;
                                        arguments_ = [error];
                                      }

                                      deferred.rejectWith(that, arguments_);
                                    }
                                  }
                                };

                          // Support: Promises/A+ section 2.3.3.3.1
                          // https://promisesaplus.com/#point-57
                          // Re-resolve promises immediately to dodge false rejection from
                          // subsequent errors
                          if (depth) {
                            process();
                          } else {
                            // Call an optional hook to record the error, in case of exception
                            // since it's otherwise lost when execution goes async
                            if (indexQuery.Deferred.getErrorHook) {
                              process.error = indexQuery.Deferred.getErrorHook();

                              // The deprecated alias of the above. While the name suggests
                              // returning the stack, not an error instance, jQuery just passes
                              // it directly to `console.warn` so both will work; an instance
                              // just better cooperates with source maps.
                            } else if (indexQuery.Deferred.getStackHook) {
                              process.error = indexQuery.Deferred.getStackHook();
                            }
                            window.setTimeout(process);
                          }
                        };
                      }

                      return indexQuery
                        .Deferred(function (newDefer) {
                          // progress_handlers.add( ... )
                          tuples[0][3].add(
                            resolve(
                              0,
                              newDefer,
                              isFunction(onProgress) ? onProgress : Identity,
                              newDefer.notifyWith,
                            ),
                          );

                          // fulfilled_handlers.add( ... )
                          tuples[1][3].add(
                            resolve(
                              0,
                              newDefer,
                              isFunction(onFulfilled) ? onFulfilled : Identity,
                            ),
                          );

                          // rejected_handlers.add( ... )
                          tuples[2][3].add(
                            resolve(
                              0,
                              newDefer,
                              isFunction(onRejected) ? onRejected : Thrower,
                            ),
                          );
                        })
                        .promise();
                    },

                    // Get a promise for this deferred
                    // If obj is provided, the promise aspect is added to the object
                    promise: function (object) {
                      return object == undefined
                        ? promise
                        : indexQuery.extend(object, promise);
                    },
                  },
                  deferred = {};

                // Add list-specific methods
                indexQuery.each(tuples, function (index, tuple) {
                  var list = tuple[2],
                    stateString = tuple[5];

                  // promise.progress = list.add
                  // promise.done = list.add
                  // promise.fail = list.add
                  promise[tuple[1]] = list.add;

                  // Handle state
                  if (stateString) {
                    list.add(
                      function () {
                        // state = "resolved" (i.e., fulfilled)
                        // state = "rejected"
                        state = stateString;
                      },

                      // rejected_callbacks.disable
                      // fulfilled_callbacks.disable
                      tuples[3 - index][2].disable,

                      // rejected_handlers.disable
                      // fulfilled_handlers.disable
                      tuples[3 - index][3].disable,

                      // progress_callbacks.lock
                      tuples[0][2].lock,

                      // progress_handlers.lock
                      tuples[0][3].lock,
                    );
                  }

                  // progress_handlers.fire
                  // fulfilled_handlers.fire
                  // rejected_handlers.fire
                  list.add(tuple[3].fire);

                  // deferred.notify = function() { deferred.notifyWith(...) }
                  // deferred.resolve = function() { deferred.resolveWith(...) }
                  // deferred.reject = function() { deferred.rejectWith(...) }
                  deferred[tuple[0]] = function () {
                    deferred[tuple[0] + 'With'](
                      this === deferred ? undefined : this,
                      arguments,
                    );
                    return this;
                  };

                  // deferred.notifyWith = list.fireWith
                  // deferred.resolveWith = list.fireWith
                  // deferred.rejectWith = list.fireWith
                  deferred[tuple[0] + 'With'] = list.fireWith;
                });

                // Make the deferred a promise
                promise.promise(deferred);

                // Call given func if any
                if (function_) {
                  function_.call(deferred, deferred);
                }

                // All done!
                return deferred;
              },

              // Deferred helper
              when: function (singleValue) {
                var // count of uncompleted subordinates
                  remaining = arguments.length,
                  // count of unprocessed arguments
                  index = remaining,
                  // subordinate fulfillment data
                  resolveContexts = new Array(index),
                  resolveValues = slice.call(arguments),
                  // the primary Deferred
                  primary = indexQuery.Deferred(),
                  // subordinate callback factory
                  updateFunction = function (index_) {
                    return function (value) {
                      resolveContexts[index_] = this;
                      resolveValues[index_] =
                        arguments.length > 1 ? slice.call(arguments) : value;
                      if (!--remaining) {
                        primary.resolveWith(resolveContexts, resolveValues);
                      }
                    };
                  };

                // Single- and empty arguments are adopted like Promise.resolve
                if (remaining <= 1) {
                  adoptValue(
                    singleValue,
                    primary.done(updateFunction(index)).resolve,
                    primary.reject,
                    !remaining,
                  );

                  // Use .then() to unwrap secondary thenables (cf. gh-3000)
                  if (
                    primary.state() === 'pending' ||
                    isFunction(resolveValues[index] && resolveValues[index].then)
                  ) {
                    return primary.then();
                  }
                }

                // Multiple arguments are aggregated like Promise.all array elements
                while (index--) {
                  adoptValue(resolveValues[index], updateFunction(index), primary.reject);
                }

                return primary.promise();
              },
            });

            // These usually indicate a programmer mistake during development,
            // warn about them ASAP rather than swallowing them by default.
            var rerrorNames =
              /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;

            // If `jQuery.Deferred.getErrorHook` is defined, `asyncError` is an error
            // captured before the async barrier to get the original error cause
            // which may otherwise be hidden.
            indexQuery.Deferred.exceptionHook = function (error, asyncError) {
              // Support: IE 8 - 9 only
              // Console exists when dev tools are open, which can happen at any time
              if (
                window.console &&
                window.console.warn &&
                error &&
                rerrorNames.test(error.name)
              ) {
                window.console.warn(
                  'jQuery.Deferred exception: ' + error.message,
                  error.stack,
                  asyncError,
                );
              }
            };

            indexQuery.readyException = function (error) {
              window.setTimeout(function () {
                throw error;
              });
            };

            // The deferred used on DOM ready
            var readyList = indexQuery.Deferred();

            indexQuery.fn.ready = function (function_) {
              readyList
                .then(function_)

                // Wrap jQuery.readyException in a function so that the lookup
                // happens at the time of error handling instead of callback
                // registration.
                .catch(function (error) {
                  indexQuery.readyException(error);
                });

              return this;
            };

            indexQuery.extend({
              // Is the DOM ready to be used? Set to true once it occurs.
              isReady: false,

              // A counter to track how many items to wait for before
              // the ready event fires. See trac-6781
              readyWait: 1,

              // Handle when the DOM is ready
              ready: function (wait) {
                // Abort if there are pending holds or we're already ready
                if (wait === true ? --indexQuery.readyWait : indexQuery.isReady) {
                  return;
                }

                // Remember that the DOM is ready
                indexQuery.isReady = true;

                // If a normal DOM Ready event fired, decrement, and wait if need be
                if (wait !== true && --indexQuery.readyWait > 0) {
                  return;
                }

                // If there are functions bound, to execute
                readyList.resolveWith(document, [indexQuery]);
              },
            });

            indexQuery.ready.then = readyList.then;

            // The ready event handler and self cleanup method
            function completed() {
              document.removeEventListener('DOMContentLoaded', completed);
              window.removeEventListener('load', completed);
              indexQuery.ready();
            }

            // Catch cases where $(document).ready() is called
            // after the browser event has already occurred.
            // Support: IE <=9 - 10 only
            // Older IE sometimes signals "interactive" too soon
            if (
              document.readyState === 'complete' ||
              (document.readyState !== 'loading' &&
                !document.documentElement.doScroll)
            ) {
              // Handle it asynchronously to allow scripts the opportunity to delay ready
              window.setTimeout(indexQuery.ready);
            } else {
              // Use the handy event callback
              document.addEventListener('DOMContentLoaded', completed);

              // A fallback to window.onload, that will always work
              window.addEventListener('load', completed);
            }

            // Multifunctional method to get and set values of a collection
            // The value/s can optionally be executed if it's a function
            var access = function (
              elements,
              function_,
              key,
              value,
              chainable,
              emptyGet,
              raw,
            ) {
              var index = 0,
                length = elements.length,
                bulk = key == undefined;

              // Sets many values
              if (toType(key) === 'object') {
                chainable = true;
                for (index in key) {
                  access(elements, function_, index, key[index], true, emptyGet, raw);
                }

                // Sets one value
              } else if (value !== undefined) {
                chainable = true;

                if (!isFunction(value)) {
                  raw = true;
                }

                if (bulk) {
                  // Bulk operations run against the entire set
                  if (raw) {
                    function_.call(elements, value);
                    function_ = null;

                    // ...except when executing function values
                  } else {
                    bulk = function_;
                    function_ = function (element, _key, value) {
                      return bulk.call(indexQuery(element), value);
                    };
                  }
                }

                if (function_) {
                  for (; index < length; index++) {
                    function_(
                      elements[index],
                      key,
                      raw ? value : value.call(elements[index], index, function_(elements[index], key)),
                    );
                  }
                }
              }

              if (chainable) {
                return elements;
              }

              // Gets
              if (bulk) {
                return function_.call(elements);
              }

              return length ? function_(elements[0], key) : emptyGet;
            };

            // Matches dashed string for camelizing
            var rmsPrefix = /^-ms-/,
              rdashAlpha = /-([a-z])/g;

            // Used by camelCase as callback to replace()
            function fcamelCase(_all, letter) {
              return letter.toUpperCase();
            }

            // Convert dashed to camelCase; used by the css and data modules
            // Support: IE <=9 - 11, Edge 12 - 15
            // Microsoft forgot to hump their vendor prefix (trac-9572)
            function camelCase(string) {
              return string
                .replace(rmsPrefix, 'ms-')
                .replaceAll(rdashAlpha, fcamelCase);
            }
            var acceptData = function (owner) {
              // Accepts only:
              //  - Node
              //    - Node.ELEMENT_NODE
              //    - Node.DOCUMENT_NODE
              //  - Object
              //    - Any
              return (
                owner.nodeType === 1 || owner.nodeType === 9 || !+owner.nodeType
              );
            };

            function Data() {
              this.expando = indexQuery.expando + Data.uid++;
            }

            Data.uid = 1;

            Data.prototype = {
              cache: function (owner) {
                // Check if the owner object already has a cache
                var value = owner[this.expando];

                // If not, create one
                if (!value) {
                  value = {};

                  // We can accept data for non-element nodes in modern browsers,
                  // but we should not, see trac-8335.
                  // Always return an empty object.
                  if (acceptData(owner)) {
                    // If it is a node unlikely to be stringify-ed or looped over
                    // use plain assignment
                    if (owner.nodeType) {
                      owner[this.expando] = value;

                      // Otherwise secure it in a non-enumerable property
                      // configurable must be true to allow the property to be
                      // deleted when data is removed
                    } else {
                      Object.defineProperty(owner, this.expando, {
                        value: value,
                        configurable: true,
                      });
                    }
                  }
                }

                return value;
              },
              set: function (owner, data, value) {
                var property,
                  cache = this.cache(owner);

                // Handle: [ owner, key, value ] args
                // Always use camelCase key (gh-2257)
                if (typeof data === 'string') {
                  cache[camelCase(data)] = value;

                  // Handle: [ owner, { properties } ] args
                } else {
                  // Copy the properties one-by-one to the cache object
                  for (property in data) {
                    cache[camelCase(property)] = data[property];
                  }
                }
                return cache;
              },
              get: function (owner, key) {
                return key === undefined
                  ? this.cache(owner)
                  : // Always use camelCase key (gh-2257)
                    owner[this.expando] && owner[this.expando][camelCase(key)];
              },
              access: function (owner, key, value) {
                // In cases where either:
                //
                //   1. No key was specified
                //   2. A string key was specified, but no value provided
                //
                // Take the "read" path and allow the get method to determine
                // which value to return, respectively either:
                //
                //   1. The entire cache object
                //   2. The data stored at the key
                //
                if (
                  key === undefined ||
                  (key && typeof key === 'string' && value === undefined)
                ) {
                  return this.get(owner, key);
                }

                // When the key is not a string, or both a key and value
                // are specified, set or extend (existing objects) with either:
                //
                //   1. An object of properties
                //   2. A key and value
                //
                this.set(owner, key, value);

                // Since the "set" path can have two possible entry points
                // return the expected data based on which path was taken[*]
                return value === undefined ? key : value;
              },
              remove: function (owner, key) {
                var index,
                  cache = owner[this.expando];

                if (cache === undefined) {
                  return;
                }

                if (key !== undefined) {
                  // Support array or space separated string of keys
                  if (Array.isArray(key)) {
                    // If key is an array of keys...
                    // We always set camelCase keys, so remove that.
                    key = key.map(camelCase);
                  } else {
                    key = camelCase(key);

                    // If a key with the spaces exists, use it.
                    // Otherwise, create an array by matching non-whitespace
                    key = key in cache ? [key] : key.match(rnothtmlwhite) || [];
                  }

                  index = key.length;

                  while (index--) {
                    delete cache[key[index]];
                  }
                }

                // Remove the expando if there's no more data
                if (key === undefined || indexQuery.isEmptyObject(cache)) {
                  // Support: Chrome <=35 - 45
                  // Webkit & Blink performance suffers when deleting properties
                  // from DOM nodes, so set to undefined instead
                  // https://bugs.chromium.org/p/chromium/issues/detail?id=378607 (bug restricted)
                  if (owner.nodeType) {
                    owner[this.expando] = undefined;
                  } else {
                    delete owner[this.expando];
                  }
                }
              },
              hasData: function (owner) {
                var cache = owner[this.expando];
                return cache !== undefined && !indexQuery.isEmptyObject(cache);
              },
            };
            var dataPriv = new Data();

            var dataUser = new Data();

            //	Implementation Summary
            //
            //	1. Enforce API surface and semantic compatibility with 1.9.x branch
            //	2. Improve the module's maintainability by reducing the storage
            //		paths to a single mechanism.
            //	3. Use the same single mechanism to support "private" and "user" data.
            //	4. _Never_ expose "private" data to user code (TODO: Drop _data, _removeData)
            //	5. Avoid exposing implementation details on user objects (eg. expando properties)
            //	6. Provide a clear path for implementation upgrade to WeakMap in 2014

            var rbrace = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,
              rmultiDash = /[A-Z]/g;

            function getData(data) {
              if (data === 'true') {
                return true;
              }

              if (data === 'false') {
                return false;
              }

              if (data === 'null') {
                return null;
              }

              // Only convert to a number if it doesn't change the string
              if (data === +data + '') {
                return +data;
              }

              if (rbrace.test(data)) {
                return JSON.parse(data);
              }

              return data;
            }

            function dataAttribute(element, key, data) {
              var name;

              // If nothing was found internally, try to fetch any
              // data from the HTML5 data-* attribute
              if (data === undefined && element.nodeType === 1) {
                name = 'data-' + key.replaceAll(rmultiDash, '-$&').toLowerCase();
                data = element.getAttribute(name);

                if (typeof data === 'string') {
                  try {
                    data = getData(data);
                  } catch {}

                  // Make sure we set the data so it isn't changed later
                  dataUser.set(element, key, data);
                } else {
                  data = undefined;
                }
              }
              return data;
            }

            indexQuery.extend({
              hasData: function (element) {
                return dataUser.hasData(element) || dataPriv.hasData(element);
              },

              data: function (element, name, data) {
                return dataUser.access(element, name, data);
              },

              removeData: function (element, name) {
                dataUser.remove(element, name);
              },

              // TODO: Now that all calls to _data and _removeData have been replaced
              // with direct calls to dataPriv methods, these can be deprecated.
              _data: function (element, name, data) {
                return dataPriv.access(element, name, data);
              },

              _removeData: function (element, name) {
                dataPriv.remove(element, name);
              },
            });

            indexQuery.fn.extend({
              data: function (key, value) {
                var index,
                  name,
                  data,
                  element = this[0],
                  attributes = element && element.attributes;

                // Gets all values
                if (key === undefined) {
                  if (this.length) {
                    data = dataUser.get(element);

                    if (
                      element.nodeType === 1 &&
                      !dataPriv.get(element, 'hasDataAttrs')
                    ) {
                      index = attributes.length;
                      while (index--) {
                        // Support: IE 11 only
                        // The attrs elements can be null (trac-14894)
                        if (attributes[index]) {
                          name = attributes[index].name;
                          if (name.indexOf('data-') === 0) {
                            name = camelCase(name.slice(5));
                            dataAttribute(element, name, data[name]);
                          }
                        }
                      }
                      dataPriv.set(element, 'hasDataAttrs', true);
                    }
                  }

                  return data;
                }

                // Sets multiple values
                if (typeof key === 'object') {
                  return this.each(function () {
                    dataUser.set(this, key);
                  });
                }

                return access(
                  this,
                  function (value) {
                    var data;

                    // The calling jQuery object (element matches) is not empty
                    // (and therefore has an element appears at this[ 0 ]) and the
                    // `value` parameter was not undefined. An empty jQuery object
                    // will result in `undefined` for elem = this[ 0 ] which will
                    // throw an exception if an attempt to read a data cache is made.
                    if (element && value === undefined) {
                      // Attempt to get data from the cache
                      // The key will always be camelCased in Data
                      data = dataUser.get(element, key);
                      if (data !== undefined) {
                        return data;
                      }

                      // Attempt to "discover" the data in
                      // HTML5 custom data-* attrs
                      data = dataAttribute(element, key);
                      if (data !== undefined) {
                        return data;
                      }

                      // We tried really hard, but the data doesn't exist.
                      return;
                    }

                    // Set the data...
                    this.each(function () {
                      // We always store the camelCased key
                      dataUser.set(this, key, value);
                    });
                  },
                  null,
                  value,
                  arguments.length > 1,
                  null,
                  true,
                );
              },

              removeData: function (key) {
                return this.each(function () {
                  dataUser.remove(this, key);
                });
              },
            });

            indexQuery.extend({
              queue: function (element, type, data) {
                var queue;

                if (element) {
                  type = (type || 'fx') + 'queue';
                  queue = dataPriv.get(element, type);

                  // Speed up dequeue by getting out quickly if this is just a lookup
                  if (data) {
                    if (!queue || Array.isArray(data)) {
                      queue = dataPriv.access(
                        element,
                        type,
                        indexQuery.makeArray(data),
                      );
                    } else {
                      queue.push(data);
                    }
                  }
                  return queue || [];
                }
              },

              dequeue: function (element, type) {
                type = type || 'fx';

                var queue = indexQuery.queue(element, type),
                  startLength = queue.length,
                  function_ = queue.shift(),
                  hooks = indexQuery._queueHooks(element, type),
                  next = function () {
                    indexQuery.dequeue(element, type);
                  };

                // If the fx queue is dequeued, always remove the progress sentinel
                if (function_ === 'inprogress') {
                  function_ = queue.shift();
                  startLength--;
                }

                if (function_) {
                  // Add a progress sentinel to prevent the fx queue from being
                  // automatically dequeued
                  if (type === 'fx') {
                    queue.unshift('inprogress');
                  }

                  // Clear up the last queue stop function
                  delete hooks.stop;
                  function_.call(element, next, hooks);
                }

                if (!startLength && hooks) {
                  hooks.empty.fire();
                }
              },

              // Not public - generate a queueHooks object, or return the current one
              _queueHooks: function (element, type) {
                var key = type + 'queueHooks';
                return (
                  dataPriv.get(element, key) ||
                  dataPriv.access(element, key, {
                    empty: indexQuery.Callbacks('once memory').add(function () {
                      dataPriv.remove(element, [type + 'queue', key]);
                    }),
                  })
                );
              },
            });

            indexQuery.fn.extend({
              queue: function (type, data) {
                var setter = 2;

                if (typeof type !== 'string') {
                  data = type;
                  type = 'fx';
                  setter--;
                }

                if (arguments.length < setter) {
                  return indexQuery.queue(this[0], type);
                }

                return data === undefined
                  ? this
                  : this.each(function () {
                      var queue = indexQuery.queue(this, type, data);

                      // Ensure a hooks for this queue
                      indexQuery._queueHooks(this, type);

                      if (type === 'fx' && queue[0] !== 'inprogress') {
                        indexQuery.dequeue(this, type);
                      }
                    });
              },
              dequeue: function (type) {
                return this.each(function () {
                  indexQuery.dequeue(this, type);
                });
              },
              clearQueue: function (type) {
                return this.queue(type || 'fx', []);
              },

              // Get a promise resolved when queues of a certain type
              // are emptied (fx is the type by default)
              promise: function (type, object) {
                var temporary,
                  count = 1,
                  defer = indexQuery.Deferred(),
                  elements = this,
                  index = this.length,
                  resolve = function () {
                    if (!--count) {
                      defer.resolveWith(elements, [elements]);
                    }
                  };

                if (typeof type !== 'string') {
                  object = type;
                  type = undefined;
                }
                type = type || 'fx';

                while (index--) {
                  temporary = dataPriv.get(elements[index], type + 'queueHooks');
                  if (temporary && temporary.empty) {
                    count++;
                    temporary.empty.add(resolve);
                  }
                }
                resolve();
                return defer.promise(object);
              },
            });
            var pnum = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source;

            var rcssNumber = new RegExp(
              '^(?:([+-])=|)(' + pnum + ')([a-z%]*)$',
              'i',
            );

            var cssExpand = ['Top', 'Right', 'Bottom', 'Left'];

            var documentElement = document.documentElement;

            var isAttached = function (element) {
                return indexQuery.contains(element.ownerDocument, element);
              },
              composed = { composed: true };

            // Support: IE 9 - 11+, Edge 12 - 18+, iOS 10.0 - 10.2 only
            // Check attachment across shadow DOM boundaries when possible (gh-3504)
            // Support: iOS 10.0-10.2 only
            // Early iOS 10 versions support `attachShadow` but not `getRootNode`,
            // leading to errors. We need to check for `getRootNode`.
            if (documentElement.getRootNode) {
              isAttached = function (element) {
                return (
                  indexQuery.contains(element.ownerDocument, element) ||
                  element.getRootNode(composed) === element.ownerDocument
                );
              };
            }
            var isHiddenWithinTree = function (element, element_) {
              // isHiddenWithinTree might be called from jQuery#filter function;
              // in that case, element will be second argument
              element = element_ || element;

              // Inline style trumps all
              return (
                element.style.display === 'none' ||
                (element.style.display === '' &&
                  // Otherwise, check computed style
                  // Support: Firefox <=43 - 45
                  // Disconnected elements can have computed display: none, so first confirm that elem is
                  // in the document.
                  isAttached(element) &&
                  indexQuery.css(element, 'display') === 'none')
              );
            };

            function adjustCSS(element, property, valueParts, tween) {
              var adjusted,
                scale,
                maxIterations = 20,
                currentValue = tween
                  ? function () {
                      return tween.cur();
                    }
                  : function () {
                      return indexQuery.css(element, property, '');
                    },
                initial = currentValue(),
                unit =
                  (valueParts && valueParts[3]) ||
                  (indexQuery.cssNumber[property] ? '' : 'px'),
                // Starting value computation is required for potential unit mismatches
                initialInUnit =
                  element.nodeType &&
                  (indexQuery.cssNumber[property] || (unit !== 'px' && +initial)) &&
                  rcssNumber.exec(indexQuery.css(element, property));

              if (initialInUnit && initialInUnit[3] !== unit) {
                // Support: Firefox <=54
                // Halve the iteration target value to prevent interference from CSS upper bounds (gh-2144)
                initial = initial / 2;

                // Trust units reported by jQuery.css
                unit = unit || initialInUnit[3];

                // Iteratively approximate from a nonzero starting point
                initialInUnit = +initial || 1;

                while (maxIterations--) {
                  // Evaluate and update our best guess (doubling guesses that zero out).
                  // Finish if the scale equals or crosses 1 (making the old*new product non-positive).
                  indexQuery.style(element, property, initialInUnit + unit);
                  if (
                    (1 - scale) *
                      (1 - (scale = currentValue() / initial || 0.5)) <=
                    0
                  ) {
                    maxIterations = 0;
                  }
                  initialInUnit = initialInUnit / scale;
                }

                initialInUnit = initialInUnit * 2;
                indexQuery.style(element, property, initialInUnit + unit);

                // Make sure we update the tween properties later on
                valueParts = valueParts || [];
              }

              if (valueParts) {
                initialInUnit = +initialInUnit || +initial || 0;

                // Apply relative offset (+=/-=) if specified
                adjusted = valueParts[1]
                  ? initialInUnit + (valueParts[1] + 1) * valueParts[2]
                  : +valueParts[2];
                if (tween) {
                  tween.unit = unit;
                  tween.start = initialInUnit;
                  tween.end = adjusted;
                }
              }
              return adjusted;
            }

            var defaultDisplayMap = {};

            function getDefaultDisplay(element) {
              var temporary,
                document_ = element.ownerDocument,
                nodeName = element.nodeName,
                display = defaultDisplayMap[nodeName];

              if (display) {
                return display;
              }

              temporary = document_.body.appendChild(document_.createElement(nodeName));
              display = indexQuery.css(temporary, 'display');

              temporary.remove();

              if (display === 'none') {
                display = 'block';
              }
              defaultDisplayMap[nodeName] = display;

              return display;
            }

            function showHide(elements, show) {
              var display,
                element,
                values = [],
                index = 0,
                length = elements.length;

              // Determine new display value for elements that need to change
              for (; index < length; index++) {
                element = elements[index];
                if (!element.style) {
                  continue;
                }

                display = element.style.display;
                if (show) {
                  // Since we force visibility upon cascade-hidden elements, an immediate (and slow)
                  // check is required in this first loop unless we have a nonempty display value (either
                  // inline or about-to-be-restored)
                  if (display === 'none') {
                    values[index] = dataPriv.get(element, 'display') || null;
                    if (!values[index]) {
                      element.style.display = '';
                    }
                  }
                  if (element.style.display === '' && isHiddenWithinTree(element)) {
                    values[index] = getDefaultDisplay(element);
                  }
                } else {
                  if (display !== 'none') {
                    values[index] = 'none';

                    // Remember what we're overwriting
                    dataPriv.set(element, 'display', display);
                  }
                }
              }

              // Set the display of the elements in a second loop to avoid constant reflow
              for (index = 0; index < length; index++) {
                if (values[index] != undefined) {
                  elements[index].style.display = values[index];
                }
              }

              return elements;
            }

            indexQuery.fn.extend({
              show: function () {
                return showHide(this, true);
              },
              hide: function () {
                return showHide(this);
              },
              toggle: function (state) {
                if (typeof state === 'boolean') {
                  return state ? this.show() : this.hide();
                }

                return this.each(function () {
                  if (isHiddenWithinTree(this)) {
                    indexQuery(this).show();
                  } else {
                    indexQuery(this).hide();
                  }
                });
              },
            });
            var rcheckableType = /^(?:checkbox|radio)$/i;

            var rtagName = /<([a-z][^\/\0>\u0020\t\r\n\f]*)/i;

            var rscriptType = /^$|^module$|\/(?:java|ecma)script/i;

            (function () {
              var fragment = document.createDocumentFragment(),
                div = fragment.appendChild(document.createElement('div')),
                input = document.createElement('input');

              // Support: Android 4.0 - 4.3 only
              // Check state lost if the name is set (trac-11217)
              // Support: Windows Web Apps (WWA)
              // `name` and `type` must use .setAttribute for WWA (trac-14901)
              input.setAttribute('type', 'radio');
              input.setAttribute('checked', 'checked');
              input.setAttribute('name', 't');

              div.append(input);

              // Support: Android <=4.1 only
              // Older WebKit doesn't clone checked state correctly in fragments
              support.checkClone = div
                .cloneNode(true)
                .cloneNode(true).lastChild.checked;

              // Support: IE <=11 only
              // Make sure textarea (and checkbox) defaultValue is properly cloned
              div.innerHTML = '<textarea>x</textarea>';
              support.noCloneChecked =
                !!div.cloneNode(true).lastChild.defaultValue;

              // Support: IE <=9 only
              // IE <=9 replaces <option> tags with their contents when inserted outside of
              // the select element.
              div.innerHTML = '<option></option>';
              support.option = !!div.lastChild;
            })();

            // We have to close these tags to support XHTML (trac-13200)
            var wrapMap = {
              // XHTML parsers do not magically insert elements in the
              // same way that tag soup parsers do. So we cannot shorten
              // this by omitting <tbody> or other required elements.
              thead: [1, '<table>', '</table>'],
              col: [2, '<table><colgroup>', '</colgroup></table>'],
              tr: [2, '<table><tbody>', '</tbody></table>'],
              td: [3, '<table><tbody><tr>', '</tr></tbody></table>'],

              _default: [0, '', ''],
            };

            wrapMap.tbody =
              wrapMap.tfoot =
              wrapMap.colgroup =
              wrapMap.caption =
                wrapMap.thead;
            wrapMap.th = wrapMap.td;

            // Support: IE <=9 only
            if (!support.option) {
              wrapMap.optgroup = wrapMap.option = [
                1,
                "<select multiple='multiple'>",
                '</select>',
              ];
            }

            function getAll(context, tag) {
              // Support: IE <=9 - 11 only
              // Use typeof to avoid zero-argument method invocation on host objects (trac-15151)
              var returnValue;

              if (context.getElementsByTagName !== undefined) {
                returnValue = context.getElementsByTagName(tag || '*');
              } else if (context.querySelectorAll === undefined) {
                returnValue = [];
              } else {
                returnValue = context.querySelectorAll(tag || '*');
              }

              if (tag === undefined || (tag && nodeName(context, tag))) {
                return indexQuery.merge([context], returnValue);
              }

              return returnValue;
            }

            // Mark scripts as having already been evaluated
            function setGlobalEval(elements, referenceElements) {
              var index = 0,
                l = elements.length;

              for (; index < l; index++) {
                dataPriv.set(
                  elements[index],
                  'globalEval',
                  !referenceElements || dataPriv.get(referenceElements[index], 'globalEval'),
                );
              }
            }

            var rhtml = /<|&#?\w+;/;

            function buildFragment(
              elements,
              context,
              scripts,
              selection,
              ignored,
            ) {
              var element,
                temporary,
                tag,
                wrap,
                attached,
                index,
                fragment = context.createDocumentFragment(),
                nodes = [],
                index_ = 0,
                l = elements.length;

              for (; index_ < l; index_++) {
                element = elements[index_];

                if (element || element === 0) {
                  // Add nodes directly
                  if (toType(element) === 'object') {
                    // Support: Android <=4.0 only, PhantomJS 1 only
                    // push.apply(_, arraylike) throws on ancient WebKit
                    indexQuery.merge(nodes, element.nodeType ? [element] : element);

                    // Convert non-html into a text node
                  } else if (rhtml.test(element)) {
                    temporary =
                      temporary || fragment.appendChild(context.createElement('div'));

                    // Deserialize a standard representation
                    tag = (rtagName.exec(element) || ['', ''])[1].toLowerCase();
                    wrap = wrapMap[tag] || wrapMap._default;
                    temporary.innerHTML =
                      wrap[1] + indexQuery.htmlPrefilter(element) + wrap[2];

                    // Descend through wrappers to the right content
                    index = wrap[0];
                    while (index--) {
                      temporary = temporary.lastChild;
                    }

                    // Support: Android <=4.0 only, PhantomJS 1 only
                    // push.apply(_, arraylike) throws on ancient WebKit
                    indexQuery.merge(nodes, temporary.childNodes);

                    // Remember the top-level container
                    temporary = fragment.firstChild;

                    // Ensure the created nodes are orphaned (trac-12392)
                    temporary.textContent = '';
                  } else {
                    nodes.push(context.createTextNode(element));

                    // Convert html into DOM nodes
                  }
                }
              }

              // Remove wrapper from fragment
              fragment.textContent = '';

              index_ = 0;
              while ((element = nodes[index_++])) {
                // Skip elements already in the context collection (trac-4087)
                if (selection && indexQuery.inArray(element, selection) > -1) {
                  if (ignored) {
                    ignored.push(element);
                  }
                  continue;
                }

                attached = isAttached(element);

                // Append to fragment
                temporary = getAll(fragment.appendChild(element), 'script');

                // Preserve script evaluation history
                if (attached) {
                  setGlobalEval(temporary);
                }

                // Capture executables
                if (scripts) {
                  index = 0;
                  while ((element = temporary[index++])) {
                    if (rscriptType.test(element.type || '')) {
                      scripts.push(element);
                    }
                  }
                }
              }

              return fragment;
            }

            var rtypenamespace = /^([^.]*)(?:\.(.+)|)/;

            function returnTrue() {
              return true;
            }

            function returnFalse() {
              return false;
            }

            function on(element, types, selector, data, function_, one) {
              var origFunction, type;

              // Types can be a map of types/handlers
              if (typeof types === 'object') {
                // ( types-Object, selector, data )
                if (typeof selector !== 'string') {
                  // ( types-Object, data )
                  data = data || selector;
                  selector = undefined;
                }
                for (type in types) {
                  on(element, type, selector, data, types[type], one);
                }
                return element;
              }

              if (data == undefined && function_ == undefined) {
                // ( types, fn )
                function_ = selector;
                data = selector = undefined;
              } else if (function_ == undefined) {
                if (typeof selector === 'string') {
                  // ( types, selector, fn )
                  function_ = data;
                  data = undefined;
                } else {
                  // ( types, data, fn )
                  function_ = data;
                  data = selector;
                  selector = undefined;
                }
              }
              if (function_ === false) {
                function_ = returnFalse;
              } else if (!function_) {
                return element;
              }

              if (one === 1) {
                origFunction = function_;
                function_ = function (event) {
                  // Can use an empty set, since event contains the info
                  indexQuery().off(event);
                  return Reflect.apply(origFunction, this, arguments);
                };

                // Use same guid so caller can remove using origFn
                function_.guid = origFunction.guid || (origFunction.guid = indexQuery.guid++);
              }
              return element.each(function () {
                indexQuery.event.add(this, types, function_, data, selector);
              });
            }

            /*
             * Helper functions for managing events -- not part of the public interface.
             * Props to Dean Edwards' addEvent library for many of the ideas.
             */
            indexQuery.event = {
              global: {},

              add: function (element, types, handler, data, selector) {
                var handleObjectIn,
                  eventHandle,
                  temporary,
                  events,
                  t,
                  handleObject,
                  special,
                  handlers,
                  type,
                  namespaces,
                  origType,
                  elementData = dataPriv.get(element);

                // Only attach events to objects that accept data
                if (!acceptData(element)) {
                  return;
                }

                // Caller can pass in an object of custom data in lieu of the handler
                if (handler.handler) {
                  handleObjectIn = handler;
                  handler = handleObjectIn.handler;
                  selector = handleObjectIn.selector;
                }

                // Ensure that invalid selectors throw exceptions at attach time
                // Evaluate against documentElement in case elem is a non-element node (e.g., document)
                if (selector) {
                  indexQuery.find.matchesSelector(documentElement, selector);
                }

                // Make sure that the handler has a unique ID, used to find/remove it later
                if (!handler.guid) {
                  handler.guid = indexQuery.guid++;
                }

                // Init the element's event structure and main handler, if this is the first
                if (!(events = elementData.events)) {
                  events = elementData.events = Object.create(null);
                }
                if (!(eventHandle = elementData.handle)) {
                  eventHandle = elementData.handle = function (e) {
                    // Discard the second event of a jQuery.event.trigger() and
                    // when an event is called after a page has unloaded
                    return indexQuery !== undefined &&
                      indexQuery.event.triggered !== e.type
                      ? indexQuery.event.dispatch.apply(element, arguments)
                      : undefined;
                  };
                }

                // Handle multiple events separated by a space
                types = (types || '').match(rnothtmlwhite) || [''];
                t = types.length;
                while (t--) {
                  temporary = rtypenamespace.exec(types[t]) || [];
                  type = origType = temporary[1];
                  namespaces = (temporary[2] || '').split('.').sort();

                  // There *must* be a type, no attaching namespace-only handlers
                  if (!type) {
                    continue;
                  }

                  // If event changes its type, use the special event handlers for the changed type
                  special = indexQuery.event.special[type] || {};

                  // If selector defined, determine special event api type, otherwise given type
                  type =
                    (selector ? special.delegateType : special.bindType) ||
                    type;

                  // Update special based on newly reset type
                  special = indexQuery.event.special[type] || {};

                  // handleObj is passed to all event handlers
                  handleObject = indexQuery.extend(
                    {
                      type: type,
                      origType: origType,
                      data: data,
                      handler: handler,
                      guid: handler.guid,
                      selector: selector,
                      needsContext:
                        selector &&
                        indexQuery.expr.match.needsContext.test(selector),
                      namespace: namespaces.join('.'),
                    },
                    handleObjectIn,
                  );

                  // Init the event handler queue if we're the first
                  if (!(handlers = events[type])) {
                    handlers = events[type] = [];
                    handlers.delegateCount = 0;

                    // Only use addEventListener if the special events handler returns false
                    if ((
                      !special.setup ||
                      special.setup.call(
                        element,
                        data,
                        namespaces,
                        eventHandle,
                      ) === false
                    ) && element.addEventListener) {
                        element.addEventListener(type, eventHandle);
                      }
                  }

                  if (special.add) {
                    special.add.call(element, handleObject);

                    if (!handleObject.handler.guid) {
                      handleObject.handler.guid = handler.guid;
                    }
                  }

                  // Add to the element's handler list, delegates in front
                  if (selector) {
                    handlers.splice(handlers.delegateCount++, 0, handleObject);
                  } else {
                    handlers.push(handleObject);
                  }

                  // Keep track of which events have ever been used, for event optimization
                  indexQuery.event.global[type] = true;
                }
              },

              // Detach an event or set of events from an element
              remove: function (element, types, handler, selector, mappedTypes) {
                var index,
                  origCount,
                  temporary,
                  events,
                  t,
                  handleObject,
                  special,
                  handlers,
                  type,
                  namespaces,
                  origType,
                  elementData = dataPriv.hasData(element) && dataPriv.get(element);

                if (!elementData || !(events = elementData.events)) {
                  return;
                }

                // Once for each type.namespace in types; type may be omitted
                types = (types || '').match(rnothtmlwhite) || [''];
                t = types.length;
                while (t--) {
                  temporary = rtypenamespace.exec(types[t]) || [];
                  type = origType = temporary[1];
                  namespaces = (temporary[2] || '').split('.').sort();

                  // Unbind all events (on this namespace, if provided) for the element
                  if (!type) {
                    for (type in events) {
                      indexQuery.event.remove(
                        element,
                        type + types[t],
                        handler,
                        selector,
                        true,
                      );
                    }
                    continue;
                  }

                  special = indexQuery.event.special[type] || {};
                  type =
                    (selector ? special.delegateType : special.bindType) ||
                    type;
                  handlers = events[type] || [];
                  temporary =
                    temporary[2] &&
                    new RegExp(
                      String.raw`(^|\.)` + namespaces.join(String.raw`\.(?:.*\.|)`) + String.raw`(\.|$)`,
                    );

                  // Remove matching events
                  origCount = index = handlers.length;
                  while (index--) {
                    handleObject = handlers[index];

                    if (
                      (mappedTypes || origType === handleObject.origType) &&
                      (!handler || handler.guid === handleObject.guid) &&
                      (!temporary || temporary.test(handleObject.namespace)) &&
                      (!selector ||
                        selector === handleObject.selector ||
                        (selector === '**' && handleObject.selector))
                    ) {
                      handlers.splice(index, 1);

                      if (handleObject.selector) {
                        handlers.delegateCount--;
                      }
                      if (special.remove) {
                        special.remove.call(element, handleObject);
                      }
                    }
                  }

                  // Remove generic event handler if we removed something and no more handlers exist
                  // (avoids potential for endless recursion during removal of special event handlers)
                  if (origCount && handlers.length === 0) {
                    if (
                      !special.teardown ||
                      special.teardown.call(
                        element,
                        namespaces,
                        elementData.handle,
                      ) === false
                    ) {
                      indexQuery.removeEvent(element, type, elementData.handle);
                    }

                    delete events[type];
                  }
                }

                // Remove data and the expando if it's no longer used
                if (indexQuery.isEmptyObject(events)) {
                  dataPriv.remove(element, 'handle events');
                }
              },

              dispatch: function (nativeEvent) {
                var index,
                  index_,
                  returnValue,
                  matched,
                  handleObject,
                  handlerQueue,
                  arguments_ = Array.from({length: arguments.length}),
                  // Make a writable jQuery.Event from the native event object
                  event = indexQuery.event.fix(nativeEvent),
                  handlers =
                    (dataPriv.get(this, 'events') || Object.create(null))[
                      event.type
                    ] || [],
                  special = indexQuery.event.special[event.type] || {};

                // Use the fix-ed jQuery.Event rather than the (read-only) native event
                arguments_[0] = event;

                for (index = 1; index < arguments.length; index++) {
                  arguments_[index] = arguments[index];
                }

                event.delegateTarget = this;

                // Call the preDispatch hook for the mapped type, and let it bail if desired
                if (
                  special.preDispatch &&
                  special.preDispatch.call(this, event) === false
                ) {
                  return;
                }

                // Determine handlers
                handlerQueue = indexQuery.event.handlers.call(
                  this,
                  event,
                  handlers,
                );

                // Run delegates first; they may want to stop propagation beneath us
                index = 0;
                while (
                  (matched = handlerQueue[index++]) &&
                  !event.isPropagationStopped()
                ) {
                  event.currentTarget = matched.elem;

                  index_ = 0;
                  while (
                    (handleObject = matched.handlers[index_++]) &&
                    !event.isImmediatePropagationStopped()
                  ) {
                    // If the event is namespaced, then each handler is only invoked if it is
                    // specially universal or its namespaces are a superset of the event's.
                    if (
                      !event.rnamespace ||
                      handleObject.namespace === false ||
                      event.rnamespace.test(handleObject.namespace)
                    ) {
                      event.handleObj = handleObject;
                      event.data = handleObject.data;

                      returnValue = (
                        (indexQuery.event.special[handleObject.origType] || {})
                          .handle || handleObject.handler
                      ).apply(matched.elem, arguments_);

                      if (returnValue !== undefined && (event.result = returnValue) === false) {
                          event.preventDefault();
                          event.stopPropagation();
                        }
                    }
                  }
                }

                // Call the postDispatch hook for the mapped type
                if (special.postDispatch) {
                  special.postDispatch.call(this, event);
                }

                return event.result;
              },

              handlers: function (event, handlers) {
                var index,
                  handleObject,
                  sel,
                  matchedHandlers,
                  matchedSelectors,
                  handlerQueue = [],
                  delegateCount = handlers.delegateCount,
                  current = event.target;

                // Find delegate handlers
                if (
                  delegateCount &&
                  // Support: IE <=9
                  // Black-hole SVG <use> instance trees (trac-13180)
                  current.nodeType &&
                  // Support: Firefox <=42
                  // Suppress spec-violating clicks indicating a non-primary pointer button (trac-3861)
                  // https://www.w3.org/TR/DOM-Level-3-Events/#event-type-click
                  // Support: IE 11 only
                  // ...but not arrow key "clicks" of radio inputs, which can have `button` -1 (gh-2343)
                  !(event.type === 'click' && event.button >= 1)
                ) {
                  for (; current !== this; current = current.parentNode || this) {
                    // Don't check non-elements (trac-13208)
                    // Don't process clicks on disabled elements (trac-6911, trac-8165, trac-11382, trac-11764)
                    if (
                      current.nodeType === 1 &&
                      !(event.type === 'click' && current.disabled === true)
                    ) {
                      matchedHandlers = [];
                      matchedSelectors = {};
                      for (index = 0; index < delegateCount; index++) {
                        handleObject = handlers[index];

                        // Don't conflict with Object.prototype properties (trac-13203)
                        sel = handleObject.selector + ' ';

                        if (matchedSelectors[sel] === undefined) {
                          matchedSelectors[sel] = handleObject.needsContext
                            ? indexQuery(sel, this).index(current) > -1
                            : indexQuery.find(sel, this, null, [current]).length;
                        }
                        if (matchedSelectors[sel]) {
                          matchedHandlers.push(handleObject);
                        }
                      }
                      if (matchedHandlers.length > 0) {
                        handlerQueue.push({
                          elem: current,
                          handlers: matchedHandlers,
                        });
                      }
                    }
                  }
                }

                // Add the remaining (directly-bound) handlers
                current = this;
                if (delegateCount < handlers.length) {
                  handlerQueue.push({
                    elem: current,
                    handlers: handlers.slice(delegateCount),
                  });
                }

                return handlerQueue;
              },

              addProp: function (name, hook) {
                Object.defineProperty(indexQuery.Event.prototype, name, {
                  enumerable: true,
                  configurable: true,

                  get: isFunction(hook)
                    ? function () {
                        if (this.originalEvent) {
                          return hook(this.originalEvent);
                        }
                      }
                    : function () {
                        if (this.originalEvent) {
                          return this.originalEvent[name];
                        }
                      },

                  set: function (value) {
                    Object.defineProperty(this, name, {
                      enumerable: true,
                      configurable: true,
                      writable: true,
                      value: value,
                    });
                  },
                });
              },

              fix: function (originalEvent) {
                return originalEvent[indexQuery.expando]
                  ? originalEvent
                  : new indexQuery.Event(originalEvent);
              },

              special: {
                load: {
                  // Prevent triggered image.load events from bubbling to window.load
                  noBubble: true,
                },
                click: {
                  // Utilize native event to ensure correct state for checkable inputs
                  setup: function (data) {
                    // For mutual compressibility with _default, replace `this` access with a local var.
                    // `|| data` is dead code meant only to preserve the variable through minification.
                    var element = this || data;

                    // Claim the first handler
                    if (
                      rcheckableType.test(element.type) &&
                      element.click &&
                      nodeName(element, 'input')
                    ) {
                      // dataPriv.set( el, "click", ... )
                      leverageNative(element, 'click', true);
                    }

                    // Return false to allow normal processing in the caller
                    return false;
                  },
                  trigger: function (data) {
                    // For mutual compressibility with _default, replace `this` access with a local var.
                    // `|| data` is dead code meant only to preserve the variable through minification.
                    var element = this || data;

                    // Force setup before triggering a click
                    if (
                      rcheckableType.test(element.type) &&
                      element.click &&
                      nodeName(element, 'input')
                    ) {
                      leverageNative(element, 'click');
                    }

                    // Return non-false to allow normal event-path propagation
                    return true;
                  },

                  // For cross-browser consistency, suppress native .click() on links
                  // Also prevent it if we're currently inside a leveraged native-event stack
                  _default: function (event) {
                    var target = event.target;
                    return (
                      (rcheckableType.test(target.type) &&
                        target.click &&
                        nodeName(target, 'input') &&
                        dataPriv.get(target, 'click')) ||
                      nodeName(target, 'a')
                    );
                  },
                },

                beforeunload: {
                  postDispatch: function (event) {
                    // Support: Firefox 20+
                    // Firefox doesn't alert if the returnValue field is not set.
                    if (event.result !== undefined && event.originalEvent) {
                      event.originalEvent.returnValue = event.result;
                    }
                  },
                },
              },
            };

            // Ensure the presence of an event listener that handles manually-triggered
            // synthetic events by interrupting progress until reinvoked in response to
            // *native* events that it fires directly, ensuring that state changes have
            // already occurred before other listeners are invoked.
            function leverageNative(element, type, isSetup) {
              // Missing `isSetup` indicates a trigger call, which must force setup through jQuery.event.add
              if (!isSetup) {
                if (dataPriv.get(element, type) === undefined) {
                  indexQuery.event.add(element, type, returnTrue);
                }
                return;
              }

              // Register the controller as a special universal handler for all event namespaces
              dataPriv.set(element, type, false);
              indexQuery.event.add(element, type, {
                namespace: false,
                handler: function (event) {
                  var result,
                    saved = dataPriv.get(this, type);

                  if (event.isTrigger & 1 && this[type]) {
                    // Interrupt processing of the outer synthetic .trigger()ed event
                    if (!saved) {
                      // Store arguments for use when handling the inner native event
                      // There will always be at least one argument (an event object), so this array
                      // will not be confused with a leftover capture object.
                      saved = slice.call(arguments);
                      dataPriv.set(this, type, saved);

                      // Trigger the native event and capture its result
                      this[type]();
                      result = dataPriv.get(this, type);
                      dataPriv.set(this, type, false);

                      if (saved !== result) {
                        // Cancel the outer synthetic event
                        event.stopImmediatePropagation();
                        event.preventDefault();

                        return result;
                      }

                      // If this is an inner synthetic event for an event with a bubbling surrogate
                      // (focus or blur), assume that the surrogate already propagated from triggering
                      // the native event and prevent that from happening again here.
                      // This technically gets the ordering wrong w.r.t. to `.trigger()` (in which the
                      // bubbling surrogate propagates *after* the non-bubbling base), but that seems
                      // less bad than duplication.
                    } else if (
                      (indexQuery.event.special[type] || {}).delegateType
                    ) {
                      event.stopPropagation();
                    }

                    // If this is a native event triggered above, everything is now in order
                    // Fire an inner synthetic event with the original arguments
                  } else if (saved) {
                    // ...and capture the result
                    dataPriv.set(
                      this,
                      type,
                      indexQuery.event.trigger(saved[0], saved.slice(1), this),
                    );

                    // Abort handling of the native event by all jQuery handlers while allowing
                    // native handlers on the same element to run. On target, this is achieved
                    // by stopping immediate propagation just on the jQuery event. However,
                    // the native event is re-wrapped by a jQuery one on each level of the
                    // propagation so the only way to stop it for jQuery is to stop it for
                    // everyone via native `stopPropagation()`. This is not a problem for
                    // focus/blur which don't bubble, but it does also stop click on checkboxes
                    // and radios. We accept this limitation.
                    event.stopPropagation();
                    event.isImmediatePropagationStopped = returnTrue;
                  }
                },
              });
            }

            indexQuery.removeEvent = function (element, type, handle) {
              // This "if" is needed for plain objects
              if (element.removeEventListener) {
                element.removeEventListener(type, handle);
              }
            };

            indexQuery.Event = function (source, properties) {
              // Allow instantiation without the 'new' keyword
              if (!(this instanceof indexQuery.Event)) {
                return new indexQuery.Event(source, properties);
              }

              // Event object
              if (source && source.type) {
                this.originalEvent = source;
                this.type = source.type;

                // Events bubbling up the document may have been marked as prevented
                // by a handler lower down the tree; reflect the correct value.
                this.isDefaultPrevented =
                  source.defaultPrevented ||
                  (source.defaultPrevented === undefined &&
                    // Support: Android <=2.3 only
                    source.returnValue === false)
                    ? returnTrue
                    : returnFalse;

                // Create target properties
                // Support: Safari <=6 - 7 only
                // Target should not be a text node (trac-504, trac-13143)
                this.target =
                  source.target && source.target.nodeType === 3
                    ? source.target.parentNode
                    : source.target;

                this.currentTarget = source.currentTarget;
                this.relatedTarget = source.relatedTarget;

                // Event type
              } else {
                this.type = source;
              }

              // Put explicitly provided properties onto the event object
              if (properties) {
                indexQuery.extend(this, properties);
              }

              // Create a timestamp if incoming event doesn't have one
              this.timeStamp = (source && source.timeStamp) || Date.now();

              // Mark it as fixed
              this[indexQuery.expando] = true;
            };

            // jQuery.Event is based on DOM3 Events as specified by the ECMAScript Language Binding
            // https://www.w3.org/TR/2003/WD-DOM-Level-3-Events-20030331/ecma-script-binding.html
            indexQuery.Event.prototype = {
              constructor: indexQuery.Event,
              isDefaultPrevented: returnFalse,
              isPropagationStopped: returnFalse,
              isImmediatePropagationStopped: returnFalse,
              isSimulated: false,

              preventDefault: function () {
                var e = this.originalEvent;

                this.isDefaultPrevented = returnTrue;

                if (e && !this.isSimulated) {
                  e.preventDefault();
                }
              },
              stopPropagation: function () {
                var e = this.originalEvent;

                this.isPropagationStopped = returnTrue;

                if (e && !this.isSimulated) {
                  e.stopPropagation();
                }
              },
              stopImmediatePropagation: function () {
                var e = this.originalEvent;

                this.isImmediatePropagationStopped = returnTrue;

                if (e && !this.isSimulated) {
                  e.stopImmediatePropagation();
                }

                this.stopPropagation();
              },
            };

            // Includes all common event props including KeyEvent and MouseEvent specific props
            indexQuery.each(
              {
                altKey: true,
                bubbles: true,
                cancelable: true,
                changedTouches: true,
                ctrlKey: true,
                detail: true,
                eventPhase: true,
                metaKey: true,
                pageX: true,
                pageY: true,
                shiftKey: true,
                view: true,
                char: true,
                code: true,
                charCode: true,
                key: true,
                keyCode: true,
                button: true,
                buttons: true,
                clientX: true,
                clientY: true,
                offsetX: true,
                offsetY: true,
                pointerId: true,
                pointerType: true,
                screenX: true,
                screenY: true,
                targetTouches: true,
                toElement: true,
                touches: true,
                which: true,
              },
              indexQuery.event.addProp,
            );

            indexQuery.each(
              { focus: 'focusin', blur: 'focusout' },
              function (type, delegateType) {
                function focusMappedHandler(nativeEvent) {
                  if (document.documentMode) {
                    // Support: IE 11+
                    // Attach a single focusin/focusout handler on the document while someone wants
                    // focus/blur. This is because the former are synchronous in IE while the latter
                    // are async. In other browsers, all those handlers are invoked synchronously.

                    // `handle` from private data would already wrap the event, but we need
                    // to change the `type` here.
                    var handle = dataPriv.get(this, 'handle'),
                      event = indexQuery.event.fix(nativeEvent);
                    event.type =
                      nativeEvent.type === 'focusin' ? 'focus' : 'blur';
                    event.isSimulated = true;

                    // First, handle focusin/focusout
                    handle(nativeEvent);

                    // ...then, handle focus/blur
                    //
                    // focus/blur don't bubble while focusin/focusout do; simulate the former by only
                    // invoking the handler at the lower level.
                    if (event.target === event.currentTarget) {
                      // The setup part calls `leverageNative`, which, in turn, calls
                      // `jQuery.event.add`, so event handle will already have been set
                      // by this point.
                      handle(event);
                    }
                  } else {
                    // For non-IE browsers, attach a single capturing handler on the document
                    // while someone wants focusin/focusout.
                    indexQuery.event.simulate(
                      delegateType,
                      nativeEvent.target,
                      indexQuery.event.fix(nativeEvent),
                    );
                  }
                }

                indexQuery.event.special[type] = {
                  // Utilize native event if possible so blur/focus sequence is correct
                  setup: function () {
                    var attaches;

                    // Claim the first handler
                    // dataPriv.set( this, "focus", ... )
                    // dataPriv.set( this, "blur", ... )
                    leverageNative(this, type, true);

                    if (document.documentMode) {
                      // Support: IE 9 - 11+
                      // We use the same native handler for focusin & focus (and focusout & blur)
                      // so we need to coordinate setup & teardown parts between those events.
                      // Use `delegateType` as the key as `type` is already used by `leverageNative`.
                      attaches = dataPriv.get(this, delegateType);
                      if (!attaches) {
                        this.addEventListener(delegateType, focusMappedHandler);
                      }
                      dataPriv.set(this, delegateType, (attaches || 0) + 1);
                    } else {
                      // Return false to allow normal processing in the caller
                      return false;
                    }
                  },
                  trigger: function () {
                    // Force setup before trigger
                    leverageNative(this, type);

                    // Return non-false to allow normal event-path propagation
                    return true;
                  },

                  teardown: function () {
                    var attaches;

                    if (document.documentMode) {
                      attaches = dataPriv.get(this, delegateType) - 1;
                      if (attaches) {
                        dataPriv.set(this, delegateType, attaches);
                      } else {
                        this.removeEventListener(
                          delegateType,
                          focusMappedHandler,
                        );
                        dataPriv.remove(this, delegateType);
                      }
                    } else {
                      // Return false to indicate standard teardown should be applied
                      return false;
                    }
                  },

                  // Suppress native focus or blur if we're currently inside
                  // a leveraged native-event stack
                  _default: function (event) {
                    return dataPriv.get(event.target, type);
                  },

                  delegateType: delegateType,
                };

                // Support: Firefox <=44
                // Firefox doesn't have focus(in | out) events
                // Related ticket - https://bugzilla.mozilla.org/show_bug.cgi?id=687787
                //
                // Support: Chrome <=48 - 49, Safari <=9.0 - 9.1
                // focus(in | out) events fire after focus & blur events,
                // which is spec violation - http://www.w3.org/TR/DOM-Level-3-Events/#events-focusevent-event-order
                // Related ticket - https://bugs.chromium.org/p/chromium/issues/detail?id=449857
                //
                // Support: IE 9 - 11+
                // To preserve relative focusin/focus & focusout/blur event order guaranteed on the 3.x branch,
                // attach a single handler for both events in IE.
                indexQuery.event.special[delegateType] = {
                  setup: function () {
                    // Handle: regular nodes (via `this.ownerDocument`), window
                    // (via `this.document`) & document (via `this`).
                    var document_ = this.ownerDocument || this.document || this,
                      dataHolder = document.documentMode ? this : document_,
                      attaches = dataPriv.get(dataHolder, delegateType);

                    // Support: IE 9 - 11+
                    // We use the same native handler for focusin & focus (and focusout & blur)
                    // so we need to coordinate setup & teardown parts between those events.
                    // Use `delegateType` as the key as `type` is already used by `leverageNative`.
                    if (!attaches) {
                      if (document.documentMode) {
                        this.addEventListener(delegateType, focusMappedHandler);
                      } else {
                        document_.addEventListener(type, focusMappedHandler, true);
                      }
                    }
                    dataPriv.set(dataHolder, delegateType, (attaches || 0) + 1);
                  },
                  teardown: function () {
                    var document_ = this.ownerDocument || this.document || this,
                      dataHolder = document.documentMode ? this : document_,
                      attaches = dataPriv.get(dataHolder, delegateType) - 1;

                    if (attaches) {
                      dataPriv.set(dataHolder, delegateType, attaches);
                    } else {
                      if (document.documentMode) {
                        this.removeEventListener(
                          delegateType,
                          focusMappedHandler,
                        );
                      } else {
                        document_.removeEventListener(type, focusMappedHandler, true);
                      }
                      dataPriv.remove(dataHolder, delegateType);
                    }
                  },
                };
              },
            );

            // Create mouseenter/leave events using mouseover/out and event-time checks
            // so that event delegation works in jQuery.
            // Do the same for pointerenter/pointerleave and pointerover/pointerout
            //
            // Support: Safari 7 only
            // Safari sends mouseenter too often; see:
            // https://bugs.chromium.org/p/chromium/issues/detail?id=470258
            // for the description of the bug (it existed in older Chrome versions as well).
            indexQuery.each(
              {
                mouseenter: 'mouseover',
                mouseleave: 'mouseout',
                pointerenter: 'pointerover',
                pointerleave: 'pointerout',
              },
              function (orig, fix) {
                indexQuery.event.special[orig] = {
                  delegateType: fix,
                  bindType: fix,

                  handle: function (event) {
                    var returnValue,
                      target = this,
                      related = event.relatedTarget,
                      handleObject = event.handleObj;

                    // For mouseenter/leave call the handler if related is outside the target.
                    // NB: No relatedTarget if the mouse left/entered the browser window
                    if (
                      !related ||
                      (related !== target && !indexQuery.contains(target, related))
                    ) {
                      event.type = handleObject.origType;
                      returnValue = Reflect.apply(handleObject.handler, this, arguments);
                      event.type = fix;
                    }
                    return returnValue;
                  },
                };
              },
            );

            indexQuery.fn.extend({
              on: function (types, selector, data, function_) {
                return on(this, types, selector, data, function_);
              },
              one: function (types, selector, data, function_) {
                return on(this, types, selector, data, function_, 1);
              },
              off: function (types, selector, function_) {
                var handleObject, type;
                if (types && types.preventDefault && types.handleObj) {
                  // ( event )  dispatched jQuery.Event
                  handleObject = types.handleObj;
                  indexQuery(types.delegateTarget).off(
                    handleObject.namespace
                      ? handleObject.origType + '.' + handleObject.namespace
                      : handleObject.origType,
                    handleObject.selector,
                    handleObject.handler,
                  );
                  return this;
                }
                if (typeof types === 'object') {
                  // ( types-object [, selector] )
                  for (type in types) {
                    this.off(type, selector, types[type]);
                  }
                  return this;
                }
                if (selector === false || typeof selector === 'function') {
                  // ( types [, fn] )
                  function_ = selector;
                  selector = undefined;
                }
                if (function_ === false) {
                  function_ = returnFalse;
                }
                return this.each(function () {
                  indexQuery.event.remove(this, types, function_, selector);
                });
              },
            });

            var // Support: IE <=10 - 11, Edge 12 - 13 only
              // In IE/Edge using regex groups here causes severe slowdowns.
              // See https://connect.microsoft.com/IE/feedback/details/1736512/
              rnoInnerhtml = /<script|<style|<link/i,
              // checked="checked" or checked
              rchecked = /checked\s*(?:[^=]|=\s*.checked.)/i,
              rcleanScript = /^\s*<!\[CDATA\[|\]\]>\s*$/g;

            // Prefer a tbody over its parent table for containing new rows
            function manipulationTarget(element, content) {
              if (
                nodeName(element, 'table') &&
                nodeName(
                  content.nodeType === 11 ? content.firstChild : content,
                  'tr',
                )
              ) {
                return indexQuery(element).children('tbody')[0] || element;
              }

              return element;
            }

            // Replace/restore the type attribute of script elements for safe DOM manipulation
            function disableScript(element) {
              element.type =
                (element.getAttribute('type') !== null) + '/' + element.type;
              return element;
            }
            function restoreScript(element) {
              if ((element.type || '').slice(0, 5) === 'true/') {
                element.type = element.type.slice(5);
              } else {
                element.removeAttribute('type');
              }

              return element;
            }

            function cloneCopyEvent(source, destination) {
              var index, l, type, pdataOld, udataOld, udataCurrent, events;

              if (destination.nodeType !== 1) {
                return;
              }

              // 1. Copy private data: events, handlers, etc.
              if (dataPriv.hasData(source)) {
                pdataOld = dataPriv.get(source);
                events = pdataOld.events;

                if (events) {
                  dataPriv.remove(destination, 'handle events');

                  for (type in events) {
                    for (index = 0, l = events[type].length; index < l; index++) {
                      indexQuery.event.add(destination, type, events[type][index]);
                    }
                  }
                }
              }

              // 2. Copy user data
              if (dataUser.hasData(source)) {
                udataOld = dataUser.access(source);
                udataCurrent = indexQuery.extend({}, udataOld);

                dataUser.set(destination, udataCurrent);
              }
            }

            // Fix IE bugs, see support tests
            function fixInput(source, destination) {
              var nodeName = destination.nodeName.toLowerCase();

              // Fails to persist the checked state of a cloned checkbox or radio button.
              if (nodeName === 'input' && rcheckableType.test(source.type)) {
                destination.checked = source.checked;

                // Fails to return the selected option to the default selected state when cloning options
              } else if (nodeName === 'input' || nodeName === 'textarea') {
                destination.defaultValue = source.defaultValue;
              }
            }

            function domManip(collection, arguments_, callback, ignored) {
              // Flatten any nested arrays
              arguments_ = flat(arguments_);

              var fragment,
                first,
                scripts,
                hasScripts,
                node,
                document_,
                index = 0,
                l = collection.length,
                indexNoClone = l - 1,
                value = arguments_[0],
                valueIsFunction = isFunction(value);

              // We can't cloneNode fragments that contain checked, in WebKit
              if (
                valueIsFunction ||
                (l > 1 &&
                  typeof value === 'string' &&
                  !support.checkClone &&
                  rchecked.test(value))
              ) {
                return collection.each(function (index) {
                  var self = collection.eq(index);
                  if (valueIsFunction) {
                    arguments_[0] = value.call(this, index, self.html());
                  }
                  domManip(self, arguments_, callback, ignored);
                });
              }

              if (l) {
                fragment = buildFragment(
                  arguments_,
                  collection[0].ownerDocument,
                  false,
                  collection,
                  ignored,
                );
                first = fragment.firstChild;

                if (fragment.childNodes.length === 1) {
                  fragment = first;
                }

                // Require either new content or an interest in ignored elements to invoke the callback
                if (first || ignored) {
                  scripts = indexQuery.map(
                    getAll(fragment, 'script'),
                    disableScript,
                  );
                  hasScripts = scripts.length;

                  // Use the original fragment for the last item
                  // instead of the first because it can end up
                  // being emptied incorrectly in certain situations (trac-8070).
                  for (; index < l; index++) {
                    node = fragment;

                    if (index !== indexNoClone) {
                      node = indexQuery.clone(node, true, true);

                      // Keep references to cloned scripts for later restoration
                      if (hasScripts) {
                        // Support: Android <=4.0 only, PhantomJS 1 only
                        // push.apply(_, arraylike) throws on ancient WebKit
                        indexQuery.merge(scripts, getAll(node, 'script'));
                      }
                    }

                    callback.call(collection[index], node, index);
                  }

                  if (hasScripts) {
                    document_ = scripts.at(-1).ownerDocument;

                    // Re-enable scripts
                    indexQuery.map(scripts, restoreScript);

                    // Evaluate executable scripts on first document insertion
                    for (index = 0; index < hasScripts; index++) {
                      node = scripts[index];
                      if (
                        rscriptType.test(node.type || '') &&
                        !dataPriv.access(node, 'globalEval') &&
                        indexQuery.contains(document_, node)
                      ) {
                        if (
                          node.src &&
                          (node.type || '').toLowerCase() !== 'module'
                        ) {
                          // Optional AJAX dependency, but won't run scripts if not present
                          if (indexQuery._evalUrl && !node.noModule) {
                            indexQuery._evalUrl(
                              node.src,
                              {
                                nonce: node.nonce || node.getAttribute('nonce'),
                              },
                              document_,
                            );
                          }
                        } else {
                          // Unwrap a CDATA section containing script contents. This shouldn't be
                          // needed as in XML documents they're already not visible when
                          // inspecting element contents and in HTML documents they have no
                          // meaning but we're preserving that logic for backwards compatibility.
                          // This will be removed completely in 4.0. See gh-4904.
                          DOMEval(
                            node.textContent.replaceAll(rcleanScript, ''),
                            node,
                            document_,
                          );
                        }
                      }
                    }
                  }
                }
              }

              return collection;
            }

            function remove(element, selector, keepData) {
              var node,
                nodes = selector ? indexQuery.filter(selector, element) : element,
                index = 0;

              for (; (node = nodes[index]) != undefined; index++) {
                if (!keepData && node.nodeType === 1) {
                  indexQuery.cleanData(getAll(node));
                }

                if (node.parentNode) {
                  if (keepData && isAttached(node)) {
                    setGlobalEval(getAll(node, 'script'));
                  }
                  node.remove();
                }
              }

              return element;
            }

            indexQuery.extend({
              htmlPrefilter: function (html) {
                return html;
              },

              clone: function (element, dataAndEvents, deepDataAndEvents) {
                var index,
                  l,
                  sourceElements,
                  destinationElements,
                  clone = element.cloneNode(true),
                  inPage = isAttached(element);

                // Fix IE cloning issues
                if (
                  !support.noCloneChecked &&
                  (element.nodeType === 1 || element.nodeType === 11) &&
                  !indexQuery.isXMLDoc(element)
                ) {
                  // We eschew jQuery#find here for performance reasons:
                  // https://jsperf.com/getall-vs-sizzle/2
                  destinationElements = getAll(clone);
                  sourceElements = getAll(element);

                  for (index = 0, l = sourceElements.length; index < l; index++) {
                    fixInput(sourceElements[index], destinationElements[index]);
                  }
                }

                // Copy the events from the original to the clone
                if (dataAndEvents) {
                  if (deepDataAndEvents) {
                    sourceElements = sourceElements || getAll(element);
                    destinationElements = destinationElements || getAll(clone);

                    for (index = 0, l = sourceElements.length; index < l; index++) {
                      cloneCopyEvent(sourceElements[index], destinationElements[index]);
                    }
                  } else {
                    cloneCopyEvent(element, clone);
                  }
                }

                // Preserve script evaluation history
                destinationElements = getAll(clone, 'script');
                if (destinationElements.length > 0) {
                  setGlobalEval(
                    destinationElements,
                    !inPage && getAll(element, 'script'),
                  );
                }

                // Return the cloned set
                return clone;
              },

              cleanData: function (elements) {
                var data,
                  element,
                  type,
                  special = indexQuery.event.special,
                  index = 0;

                for (; (element = elements[index]) !== undefined; index++) {
                  if (acceptData(element)) {
                    if ((data = element[dataPriv.expando])) {
                      if (data.events) {
                        for (type in data.events) {
                          if (special[type]) {
                            indexQuery.event.remove(element, type);

                            // This is a shortcut to avoid jQuery.event.remove's overhead
                          } else {
                            indexQuery.removeEvent(element, type, data.handle);
                          }
                        }
                      }

                      // Support: Chrome <=35 - 45+
                      // Assign undefined instead of using delete, see Data#remove
                      element[dataPriv.expando] = undefined;
                    }
                    if (element[dataUser.expando]) {
                      // Support: Chrome <=35 - 45+
                      // Assign undefined instead of using delete, see Data#remove
                      element[dataUser.expando] = undefined;
                    }
                  }
                }
              },
            });

            indexQuery.fn.extend({
              detach: function (selector) {
                return remove(this, selector, true);
              },

              remove: function (selector) {
                return remove(this, selector);
              },

              text: function (value) {
                return access(
                  this,
                  function (value) {
                    return value === undefined
                      ? indexQuery.text(this)
                      : this.empty().each(function () {
                          if (
                            this.nodeType === 1 ||
                            this.nodeType === 11 ||
                            this.nodeType === 9
                          ) {
                            this.textContent = value;
                          }
                        });
                  },
                  null,
                  value,
                  arguments.length,
                );
              },

              append: function () {
                return domManip(this, arguments, function (element) {
                  if (
                    this.nodeType === 1 ||
                    this.nodeType === 11 ||
                    this.nodeType === 9
                  ) {
                    var target = manipulationTarget(this, element);
                    target.append(element);
                  }
                });
              },

              prepend: function () {
                return domManip(this, arguments, function (element) {
                  if (
                    this.nodeType === 1 ||
                    this.nodeType === 11 ||
                    this.nodeType === 9
                  ) {
                    var target = manipulationTarget(this, element);
                    target.insertBefore(element, target.firstChild);
                  }
                });
              },

              before: function () {
                return domManip(this, arguments, function (element) {
                  if (this.parentNode) {
                    this.parentNode.insertBefore(element, this);
                  }
                });
              },

              after: function () {
                return domManip(this, arguments, function (element) {
                  if (this.parentNode) {
                    this.parentNode.insertBefore(element, this.nextSibling);
                  }
                });
              },

              empty: function () {
                var element,
                  index = 0;

                for (; (element = this[index]) != undefined; index++) {
                  if (element.nodeType === 1) {
                    // Prevent memory leaks
                    indexQuery.cleanData(getAll(element, false));

                    // Remove any remaining nodes
                    element.textContent = '';
                  }
                }

                return this;
              },

              clone: function (dataAndEvents, deepDataAndEvents) {
                dataAndEvents = dataAndEvents == undefined ? false : dataAndEvents;
                deepDataAndEvents =
                  deepDataAndEvents == undefined ? dataAndEvents : deepDataAndEvents;

                return this.map(function () {
                  return indexQuery.clone(this, dataAndEvents, deepDataAndEvents);
                });
              },

              html: function (value) {
                return access(
                  this,
                  function (value) {
                    var element = this[0] || {},
                      index = 0,
                      l = this.length;

                    if (value === undefined && element.nodeType === 1) {
                      return element.innerHTML;
                    }

                    // See if we can take a shortcut and just use innerHTML
                    if (
                      typeof value === 'string' &&
                      !rnoInnerhtml.test(value) &&
                      !wrapMap[
                        (rtagName.exec(value) || ['', ''])[1].toLowerCase()
                      ]
                    ) {
                      value = indexQuery.htmlPrefilter(value);

                      try {
                        for (; index < l; index++) {
                          element = this[index] || {};

                          // Remove element nodes and prevent memory leaks
                          if (element.nodeType === 1) {
                            indexQuery.cleanData(getAll(element, false));
                            element.innerHTML = value;
                          }
                        }

                        element = 0;

                        // If using innerHTML throws an exception, use the fallback method
                      } catch {}
                    }

                    if (element) {
                      this.empty().append(value);
                    }
                  },
                  null,
                  value,
                  arguments.length,
                );
              },

              replaceWith: function () {
                var ignored = [];

                // Make the changes, replacing each non-ignored context element with the new content
                return domManip(
                  this,
                  arguments,
                  function (element) {
                    var parent = this.parentNode;

                    if (indexQuery.inArray(this, ignored) < 0) {
                      indexQuery.cleanData(getAll(this));
                      if (parent) {
                        parent.replaceChild(element, this);
                      }
                    }

                    // Force callback invocation
                  },
                  ignored,
                );
              },
            });

            indexQuery.each(
              {
                appendTo: 'append',
                prependTo: 'prepend',
                insertBefore: 'before',
                insertAfter: 'after',
                replaceAll: 'replaceWith',
              },
              function (name, original) {
                indexQuery.fn[name] = function (selector) {
                  var elements,
                    returnValue = [],
                    insert = indexQuery(selector),
                    last = insert.length - 1,
                    index = 0;

                  for (; index <= last; index++) {
                    elements = index === last ? this : this.clone(true);
                    indexQuery(insert[index])[original](elements);

                    // Support: Android <=4.0 only, PhantomJS 1 only
                    // .get() because push.apply(_, arraylike) throws on ancient WebKit
                    push.apply(returnValue, elements.get());
                  }

                  return this.pushStack(returnValue);
                };
              },
            );
            var rnumnonpx = new RegExp('^(' + pnum + ')(?!px)[a-z%]+$', 'i');

            var rcustomProperty = /^--/;

            var getStyles = function (element) {
              // Support: IE <=11 only, Firefox <=30 (trac-15098, trac-14150)
              // IE throws on elements created in popups
              // FF meanwhile throws on frame elements through "defaultView.getComputedStyle"
              var view = element.ownerDocument.defaultView;

              if (!view || !view.opener) {
                view = window;
              }

              return view.getComputedStyle(element);
            };

            var swap = function (element, options, callback) {
              var returnValue,
                name,
                old = {};

              // Remember the old values, and insert the new ones
              for (name in options) {
                old[name] = element.style[name];
                element.style[name] = options[name];
              }

              returnValue = callback.call(element);

              // Revert the old values
              for (name in options) {
                element.style[name] = old[name];
              }

              return returnValue;
            };

            var rboxStyle = new RegExp(cssExpand.join('|'), 'i');

            (function () {
              // Executing both pixelPosition & boxSizingReliable tests require only one layout
              // so they're executed at the same time to save the second computation.
              function computeStyleTests() {
                // This is a singleton, we need to execute it only once
                if (!div) {
                  return;
                }

                container.style.cssText =
                  'position:absolute;left:-11111px;width:60px;' +
                  'margin-top:1px;padding:0;border:0';
                div.style.cssText =
                  'position:relative;display:block;box-sizing:border-box;overflow:scroll;' +
                  'margin:auto;border:1px;padding:1px;' +
                  'width:60%;top:1%';
                documentElement.appendChild(container).append(div);

                var divStyle = window.getComputedStyle(div);
                pixelPositionValue = divStyle.top !== '1%';

                // Support: Android 4.0 - 4.3 only, Firefox <=3 - 44
                reliableMarginLeftValue =
                  roundPixelMeasures(divStyle.marginLeft) === 12;

                // Support: Android 4.0 - 4.3 only, Safari <=9.1 - 10.1, iOS <=7.0 - 9.3
                // Some styles come back with percentage values, even though they shouldn't
                div.style.right = '60%';
                pixelBoxStylesValue = roundPixelMeasures(divStyle.right) === 36;

                // Support: IE 9 - 11 only
                // Detect misreporting of content dimensions for box-sizing:border-box elements
                boxSizingReliableValue =
                  roundPixelMeasures(divStyle.width) === 36;

                // Support: IE 9 only
                // Detect overflow:scroll screwiness (gh-3699)
                // Support: Chrome <=64
                // Don't get tricked when zoom affects offsetWidth (gh-4029)
                div.style.position = 'absolute';
                scrollboxSizeValue =
                  roundPixelMeasures(div.offsetWidth / 3) === 12;

                container.remove();

                // Nullify the div so it wouldn't be stored in the memory and
                // it will also be a sign that checks already performed
                div = null;
              }

              function roundPixelMeasures(measure) {
                return Math.round(Number.parseFloat(measure));
              }

              var pixelPositionValue,
                boxSizingReliableValue,
                scrollboxSizeValue,
                pixelBoxStylesValue,
                reliableTrDimensionsValue,
                reliableMarginLeftValue,
                container = document.createElement('div'),
                div = document.createElement('div');

              // Finish early in limited (non-browser) environments
              if (!div.style) {
                return;
              }

              // Support: IE <=9 - 11 only
              // Style of cloned element affects source element cloned (trac-8908)
              div.style.backgroundClip = 'content-box';
              div.cloneNode(true).style.backgroundClip = '';
              support.clearCloneStyle =
                div.style.backgroundClip === 'content-box';

              indexQuery.extend(support, {
                boxSizingReliable: function () {
                  computeStyleTests();
                  return boxSizingReliableValue;
                },
                pixelBoxStyles: function () {
                  computeStyleTests();
                  return pixelBoxStylesValue;
                },
                pixelPosition: function () {
                  computeStyleTests();
                  return pixelPositionValue;
                },
                reliableMarginLeft: function () {
                  computeStyleTests();
                  return reliableMarginLeftValue;
                },
                scrollboxSize: function () {
                  computeStyleTests();
                  return scrollboxSizeValue;
                },

                // Support: IE 9 - 11+, Edge 15 - 18+
                // IE/Edge misreport `getComputedStyle` of table rows with width/height
                // set in CSS while `offset*` properties report correct values.
                // Behavior in IE 9 is more subtle than in newer versions & it passes
                // some versions of this test; make sure not to make it pass there!
                //
                // Support: Firefox 70+
                // Only Firefox includes border widths
                // in computed dimensions. (gh-4529)
                reliableTrDimensions: function () {
                  var table, tr, trChild, trStyle;
                  if (reliableTrDimensionsValue == undefined) {
                    table = document.createElement('table');
                    tr = document.createElement('tr');
                    trChild = document.createElement('div');

                    table.style.cssText =
                      'position:absolute;left:-11111px;border-collapse:separate';
                    tr.style.cssText =
                      'box-sizing:content-box;border:1px solid';

                    // Support: Chrome 86+
                    // Height set through cssText does not get applied.
                    // Computed height then comes back as 0.
                    tr.style.height = '1px';
                    trChild.style.height = '9px';

                    // Support: Android 8 Chrome 86+
                    // In our bodyBackground.html iframe,
                    // display for all div elements is set to "inline",
                    // which causes a problem only in Android 8 Chrome 86.
                    // Ensuring the div is `display: block`
                    // gets around this issue.
                    trChild.style.display = 'block';

                    documentElement
                      .appendChild(table)
                      .appendChild(tr)
                      .append(trChild);

                    trStyle = window.getComputedStyle(tr);
                    reliableTrDimensionsValue =
                      Number.parseInt(trStyle.height, 10) +
                        Number.parseInt(trStyle.borderTopWidth, 10) +
                        Number.parseInt(trStyle.borderBottomWidth, 10) ===
                      tr.offsetHeight;

                    table.remove();
                  }
                  return reliableTrDimensionsValue;
                },
              });
            })();

            function currentCS(element, name, computed) {
              var width,
                minWidth,
                maxWidth,
                returnValue,
                isCustomProperty = rcustomProperty.test(name),
                // Support: Firefox 51+
                // Retrieving style before computed somehow
                // fixes an issue with getting wrong values
                // on detached elements
                style = element.style;

              computed = computed || getStyles(element);

              // getPropertyValue is needed for:
              //   .css('filter') (IE 9 only, trac-12537)
              //   .css('--customProperty) (gh-3144)
              if (computed) {
                // Support: IE <=9 - 11+
                // IE only supports `"float"` in `getPropertyValue`; in computed styles
                // it's only available as `"cssFloat"`. We no longer modify properties
                // sent to `.css()` apart from camelCasing, so we need to check both.
                // Normally, this would create difference in behavior: if
                // `getPropertyValue` returns an empty string, the value returned
                // by `.css()` would be `undefined`. This is usually the case for
                // disconnected elements. However, in IE even disconnected elements
                // with no styles return `"none"` for `getPropertyValue( "float" )`
                returnValue = computed.getPropertyValue(name) || computed[name];

                if (isCustomProperty && returnValue) {
                  // Support: Firefox 105+, Chrome <=105+
                  // Spec requires trimming whitespace for custom properties (gh-4926).
                  // Firefox only trims leading whitespace. Chrome just collapses
                  // both leading & trailing whitespace to a single space.
                  //
                  // Fall back to `undefined` if empty string returned.
                  // This collapses a missing definition with property defined
                  // and set to an empty string but there's no standard API
                  // allowing us to differentiate them without a performance penalty
                  // and returning `undefined` aligns with older jQuery.
                  //
                  // rtrimCSS treats U+000D CARRIAGE RETURN and U+000C FORM FEED
                  // as whitespace while CSS does not, but this is not a problem
                  // because CSS preprocessing replaces them with U+000A LINE FEED
                  // (which *is* CSS whitespace)
                  // https://www.w3.org/TR/css-syntax-3/#input-preprocessing
                  returnValue = returnValue.replaceAll(rtrimCSS, '$1') || undefined;
                }

                if (returnValue === '' && !isAttached(element)) {
                  returnValue = indexQuery.style(element, name);
                }

                // A tribute to the "awesome hack by Dean Edwards"
                // Android Browser returns percentage for some values,
                // but width seems to be reliably pixels.
                // This is against the CSSOM draft spec:
                // https://drafts.csswg.org/cssom/#resolved-values
                if (
                  !support.pixelBoxStyles() &&
                  rnumnonpx.test(returnValue) &&
                  rboxStyle.test(name)
                ) {
                  // Remember the original values
                  width = style.width;
                  minWidth = style.minWidth;
                  maxWidth = style.maxWidth;

                  // Put in the new values to get a computed value out
                  style.minWidth = style.maxWidth = style.width = returnValue;
                  returnValue = computed.width;

                  // Revert the changed values
                  style.width = width;
                  style.minWidth = minWidth;
                  style.maxWidth = maxWidth;
                }
              }

              return returnValue === undefined
                ? // Support: IE <=9 - 11 only
                  // IE returns zIndex value as an integer.
                  returnValue
                : returnValue + '';
            }

            function addGetHookIf(conditionFunction, hookFunction) {
              // Define the hook, we'll check on the first run if it's really needed.
              return {
                get: function () {
                  if (conditionFunction()) {
                    // Hook not needed (or it's not possible to use it due
                    // to missing dependency), remove it.
                    delete this.get;
                    return;
                  }

                  // Hook needed; redefine it so that the support test is not executed again.
                  return Reflect.apply(this.get = hookFunction, this, arguments);
                },
              };
            }

            var cssPrefixes = ['Webkit', 'Moz', 'ms'],
              emptyStyle = document.createElement('div').style,
              vendorProperties = {};

            // Return a vendor-prefixed property or undefined
            function vendorPropertyName(name) {
              // Check for vendor prefixed names
              var capName = name[0].toUpperCase() + name.slice(1),
                index = cssPrefixes.length;

              while (index--) {
                name = cssPrefixes[index] + capName;
                if (name in emptyStyle) {
                  return name;
                }
              }
            }

            // Return a potentially-mapped jQuery.cssProps or vendor prefixed property
            function finalPropertyName(name) {
              var final = indexQuery.cssProps[name] || vendorProperties[name];

              if (final) {
                return final;
              }
              if (name in emptyStyle) {
                return name;
              }
              return (vendorProperties[name] = vendorPropertyName(name) || name);
            }

            var // Swappable if display is none or starts with table
              // except "table", "table-cell", or "table-caption"
              // See here for display values: https://developer.mozilla.org/en-US/docs/CSS/display
              rdisplayswap = /^(none|table(?!-c[ea]).+)/,
              cssShow = {
                position: 'absolute',
                visibility: 'hidden',
                display: 'block',
              },
              cssNormalTransform = {
                letterSpacing: '0',
                fontWeight: '400',
              };

            function setPositiveNumber(_element, value, subtract) {
              // Any relative (+/-) values have already been
              // normalized at this point
              var matches = rcssNumber.exec(value);
              return matches
                ? // Guard against undefined "subtract", e.g., when used as in cssHooks
                  Math.max(0, matches[2] - (subtract || 0)) +
                    (matches[3] || 'px')
                : value;
            }

            function boxModelAdjustment(
              element,
              dimension,
              box,
              isBorderBox,
              styles,
              computedValue,
            ) {
              var index = dimension === 'width' ? 1 : 0,
                extra = 0,
                delta = 0,
                marginDelta = 0;

              // Adjustment may not be necessary
              if (box === (isBorderBox ? 'border' : 'content')) {
                return 0;
              }

              for (; index < 4; index += 2) {
                // Both box models exclude margin
                // Count margin delta separately to only add it after scroll gutter adjustment.
                // This is needed to make negative margins work with `outerHeight( true )` (gh-3982).
                if (box === 'margin') {
                  marginDelta += indexQuery.css(
                    element,
                    box + cssExpand[index],
                    true,
                    styles,
                  );
                }

                // If we get here with a content-box, we're seeking "padding" or "border" or "margin"
                if (isBorderBox) {
                  // For "content", subtract padding
                  if (box === 'content') {
                    delta -= indexQuery.css(
                      element,
                      'padding' + cssExpand[index],
                      true,
                      styles,
                    );
                  }

                  // For "content" or "padding", subtract border
                  if (box !== 'margin') {
                    delta -= indexQuery.css(
                      element,
                      'border' + cssExpand[index] + 'Width',
                      true,
                      styles,
                    );
                  }
                } else {
                  // Add padding
                  delta += indexQuery.css(
                    element,
                    'padding' + cssExpand[index],
                    true,
                    styles,
                  );

                  // For "border" or "margin", add border
                  if (box === 'padding') {
                    extra += indexQuery.css(
                      element,
                      'border' + cssExpand[index] + 'Width',
                      true,
                      styles,
                    );
                  } else {
                    delta += indexQuery.css(
                      element,
                      'border' + cssExpand[index] + 'Width',
                      true,
                      styles,
                    );

                    // But still keep track of it otherwise
                  }

                  // If we get here with a border-box (content + padding + border), we're seeking "content" or
                  // "padding" or "margin"
                }
              }

              // Account for positive content-box scroll gutter when requested by providing computedVal
              if (!isBorderBox && computedValue >= 0) {
                // offsetWidth/offsetHeight is a rounded sum of content, padding, scroll gutter, and border
                // Assuming integer scroll gutter, subtract the rest and round down
                delta +=
                  Math.max(
                    0,
                    Math.ceil(
                      element[
                        'offset' +
                          dimension[0].toUpperCase() +
                          dimension.slice(1)
                      ] -
                        computedValue -
                        delta -
                        extra -
                        0.5,

                      // If offsetWidth/offsetHeight is unknown, then we can't determine content-box scroll gutter
                      // Use an explicit zero to avoid NaN (gh-3964)
                    ),
                  ) || 0;
              }

              return delta + marginDelta;
            }

            function getWidthOrHeight(element, dimension, extra) {
              // Start with computed style
              var styles = getStyles(element),
                // To avoid forcing a reflow, only fetch boxSizing if we need it (gh-4322).
                // Fake content-box until we know it's needed to know the true value.
                boxSizingNeeded = !support.boxSizingReliable() || extra,
                isBorderBox =
                  boxSizingNeeded &&
                  indexQuery.css(element, 'boxSizing', false, styles) === 'border-box',
                valueIsBorderBox = isBorderBox,
                value = currentCS(element, dimension, styles),
                offsetProperty =
                  'offset' + dimension[0].toUpperCase() + dimension.slice(1);

              // Support: Firefox <=54
              // Return a confounding non-pixel value or feign ignorance, as appropriate.
              if (rnumnonpx.test(value)) {
                if (!extra) {
                  return value;
                }
                value = 'auto';
              }

              // Support: IE 9 - 11 only
              // Use offsetWidth/offsetHeight for when box sizing is unreliable.
              // In those cases, the computed value can be trusted to be border-box.
              if (
                ((!support.boxSizingReliable() && isBorderBox) ||
                  // Support: IE 10 - 11+, Edge 15 - 18+
                  // IE/Edge misreport `getComputedStyle` of table rows with width/height
                  // set in CSS while `offset*` properties report correct values.
                  // Interestingly, in some cases IE 9 doesn't suffer from this issue.
                  (!support.reliableTrDimensions() && nodeName(element, 'tr')) ||
                  // Fall back to offsetWidth/offsetHeight when value is "auto"
                  // This happens for inline elements with no explicit setting (gh-3571)
                  value === 'auto' ||
                  // Support: Android <=4.1 - 4.3 only
                  // Also use offsetWidth/offsetHeight for misreported inline dimensions (gh-3602)
                  (!Number.parseFloat(value) &&
                    indexQuery.css(element, 'display', false, styles) === 'inline')) &&
                // Make sure the element is visible & connected
                element.getClientRects().length > 0
              ) {
                isBorderBox =
                  indexQuery.css(element, 'boxSizing', false, styles) === 'border-box';

                // Where available, offsetWidth/offsetHeight approximate border box dimensions.
                // Where not available (e.g., SVG), assume unreliable box-sizing and interpret the
                // retrieved value as a content box dimension.
                valueIsBorderBox = offsetProperty in element;
                if (valueIsBorderBox) {
                  value = element[offsetProperty];
                }
              }

              // Normalize "" and auto
              value = Number.parseFloat(value) || 0;

              // Adjust for the element's box model
              return (
                value +
                boxModelAdjustment(
                  element,
                  dimension,
                  extra || (isBorderBox ? 'border' : 'content'),
                  valueIsBorderBox,
                  styles,

                  // Provide the current computed size to request scroll gutter calculation (gh-3589)
                  value,
                ) +
                'px'
              );
            }

            indexQuery.extend({
              // Add in style property hooks for overriding the default
              // behavior of getting and setting a style property
              cssHooks: {
                opacity: {
                  get: function (element, computed) {
                    if (computed) {
                      // We should always get a number back from opacity
                      var returnValue = currentCS(element, 'opacity');
                      return returnValue === '' ? '1' : returnValue;
                    }
                  },
                },
              },

              // Don't automatically add "px" to these possibly-unitless properties
              cssNumber: {
                animationIterationCount: true,
                aspectRatio: true,
                borderImageSlice: true,
                columnCount: true,
                flexGrow: true,
                flexShrink: true,
                fontWeight: true,
                gridArea: true,
                gridColumn: true,
                gridColumnEnd: true,
                gridColumnStart: true,
                gridRow: true,
                gridRowEnd: true,
                gridRowStart: true,
                lineHeight: true,
                opacity: true,
                order: true,
                orphans: true,
                scale: true,
                widows: true,
                zIndex: true,
                zoom: true,

                // SVG-related
                fillOpacity: true,
                floodOpacity: true,
                stopOpacity: true,
                strokeMiterlimit: true,
                strokeOpacity: true,
              },

              // Add in properties whose names you wish to fix before
              // setting or getting the value
              cssProps: {},

              // Get and set the style property on a DOM Node
              style: function (element, name, value, extra) {
                // Don't set styles on text and comment nodes
                if (
                  !element ||
                  element.nodeType === 3 ||
                  element.nodeType === 8 ||
                  !element.style
                ) {
                  return;
                }

                // Make sure that we're working with the right name
                var returnValue,
                  type,
                  hooks,
                  origName = camelCase(name),
                  isCustomProperty = rcustomProperty.test(name),
                  style = element.style;

                // Make sure that we're working with the right name. We don't
                // want to query the value if it is a CSS custom property
                // since they are user-defined.
                if (!isCustomProperty) {
                  name = finalPropertyName(origName);
                }

                // Gets hook for the prefixed version, then unprefixed version
                hooks = indexQuery.cssHooks[name] || indexQuery.cssHooks[origName];

                // Check if we're setting a value
                if (value === undefined) {
                  // If a hook was provided get the non-computed value from there
                  if (
                    hooks &&
                    'get' in hooks &&
                    (returnValue = hooks.get(element, false, extra)) !== undefined
                  ) {
                    return returnValue;
                  }

                  // Otherwise just get the value from the style object
                  return style[name];
                } else {
                  type = typeof value;

                  // Convert "+=" or "-=" to relative numbers (trac-7345)
                  if (
                    type === 'string' &&
                    (returnValue = rcssNumber.exec(value)) &&
                    returnValue[1]
                  ) {
                    value = adjustCSS(element, name, returnValue);

                    // Fixes bug trac-9237
                    type = 'number';
                  }

                  // Make sure that null and NaN values aren't set (trac-7116)
                  if (value == undefined || value !== value) {
                    return;
                  }

                  // If a number was passed in, add the unit (except for certain CSS properties)
                  // The isCustomProp check can be removed in jQuery 4.0 when we only auto-append
                  // "px" to a few hardcoded values.
                  if (type === 'number' && !isCustomProperty) {
                    value +=
                      (returnValue && returnValue[3]) ||
                      (indexQuery.cssNumber[origName] ? '' : 'px');
                  }

                  // background-* props affect original clone's values
                  if (
                    !support.clearCloneStyle &&
                    value === '' &&
                    name.indexOf('background') === 0
                  ) {
                    style[name] = 'inherit';
                  }

                  // If a hook was provided, use that value, otherwise just set the specified value
                  if (
                    !hooks ||
                    !('set' in hooks) ||
                    (value = hooks.set(element, value, extra)) !== undefined
                  ) {
                    if (isCustomProperty) {
                      style.setProperty(name, value);
                    } else {
                      style[name] = value;
                    }
                  }
                }
              },

              css: function (element, name, extra, styles) {
                var value,
                  number_,
                  hooks,
                  origName = camelCase(name),
                  isCustomProperty = rcustomProperty.test(name);

                // Make sure that we're working with the right name. We don't
                // want to modify the value if it is a CSS custom property
                // since they are user-defined.
                if (!isCustomProperty) {
                  name = finalPropertyName(origName);
                }

                // Try prefixed name followed by the unprefixed name
                hooks = indexQuery.cssHooks[name] || indexQuery.cssHooks[origName];

                // If a hook was provided get the computed value from there
                if (hooks && 'get' in hooks) {
                  value = hooks.get(element, true, extra);
                }

                // Otherwise, if a way to get the computed value exists, use that
                if (value === undefined) {
                  value = currentCS(element, name, styles);
                }

                // Convert "normal" to computed value
                if (value === 'normal' && name in cssNormalTransform) {
                  value = cssNormalTransform[name];
                }

                // Make numeric if forced or a qualifier was provided and val looks numeric
                if (extra === '' || extra) {
                  number_ = Number.parseFloat(value);
                  return extra === true || isFinite(number_) ? number_ || 0 : value;
                }

                return value;
              },
            });

            indexQuery.each(['height', 'width'], function (_index, dimension) {
              indexQuery.cssHooks[dimension] = {
                get: function (element, computed, extra) {
                  if (computed) {
                    // Certain elements can have dimension info if we invisibly show them
                    // but it must have a current display style that would benefit
                    return rdisplayswap.test(indexQuery.css(element, 'display')) &&
                      // Support: Safari 8+
                      // Table columns in Safari have non-zero offsetWidth & zero
                      // getBoundingClientRect().width unless display is changed.
                      // Support: IE <=11 only
                      // Running getBoundingClientRect on a disconnected node
                      // in IE throws an error.
                      (element.getClientRects().length === 0 ||
                        !element.getBoundingClientRect().width)
                      ? swap(element, cssShow, function () {
                          return getWidthOrHeight(element, dimension, extra);
                        })
                      : getWidthOrHeight(element, dimension, extra);
                  }
                },

                set: function (element, value, extra) {
                  var matches,
                    styles = getStyles(element),
                    // Only read styles.position if the test has a chance to fail
                    // to avoid forcing a reflow.
                    scrollboxSizeBuggy =
                      !support.scrollboxSize() &&
                      styles.position === 'absolute',
                    // To avoid forcing a reflow, only fetch boxSizing if we need it (gh-3991)
                    boxSizingNeeded = scrollboxSizeBuggy || extra,
                    isBorderBox =
                      boxSizingNeeded &&
                      indexQuery.css(element, 'boxSizing', false, styles) ===
                        'border-box',
                    subtract = extra
                      ? boxModelAdjustment(
                          element,
                          dimension,
                          extra,
                          isBorderBox,
                          styles,
                        )
                      : 0;

                  // Account for unreliable border-box dimensions by comparing offset* to computed and
                  // faking a content-box to get border and padding (gh-3699)
                  if (isBorderBox && scrollboxSizeBuggy) {
                    subtract -= Math.ceil(
                      element[
                        'offset' +
                          dimension[0].toUpperCase() +
                          dimension.slice(1)
                      ] -
                        Number.parseFloat(styles[dimension]) -
                        boxModelAdjustment(
                          element,
                          dimension,
                          'border',
                          false,
                          styles,
                        ) -
                        0.5,
                    );
                  }

                  // Convert to pixels if value adjustment is needed
                  if (
                    subtract &&
                    (matches = rcssNumber.exec(value)) &&
                    (matches[3] || 'px') !== 'px'
                  ) {
                    element.style[dimension] = value;
                    value = indexQuery.css(element, dimension);
                  }

                  return setPositiveNumber(element, value, subtract);
                },
              };
            });

            indexQuery.cssHooks.marginLeft = addGetHookIf(
              support.reliableMarginLeft,
              function (element, computed) {
                if (computed) {
                  return (
                    (Number.parseFloat(currentCS(element, 'marginLeft')) ||
                      element.getBoundingClientRect().left -
                        swap(element, { marginLeft: 0 }, function () {
                          return element.getBoundingClientRect().left;
                        })) + 'px'
                  );
                }
              },
            );

            // These hooks are used by animate to expand properties
            indexQuery.each(
              {
                margin: '',
                padding: '',
                border: 'Width',
              },
              function (prefix, suffix) {
                indexQuery.cssHooks[prefix + suffix] = {
                  expand: function (value) {
                    var index = 0,
                      expanded = {},
                      // Assumes a single number if not a string
                      parts =
                        typeof value === 'string' ? value.split(' ') : [value];

                    for (; index < 4; index++) {
                      expanded[prefix + cssExpand[index] + suffix] =
                        parts[index] || parts[index - 2] || parts[0];
                    }

                    return expanded;
                  },
                };

                if (prefix !== 'margin') {
                  indexQuery.cssHooks[prefix + suffix].set = setPositiveNumber;
                }
              },
            );

            indexQuery.fn.extend({
              css: function (name, value) {
                return access(
                  this,
                  function (element, name, value) {
                    var styles,
                      length,
                      map = {},
                      index = 0;

                    if (Array.isArray(name)) {
                      styles = getStyles(element);
                      length = name.length;

                      for (; index < length; index++) {
                        map[name[index]] = indexQuery.css(element, name[index], false, styles);
                      }

                      return map;
                    }

                    return value === undefined
                      ? indexQuery.css(element, name)
                      : indexQuery.style(element, name, value);
                  },
                  name,
                  value,
                  arguments.length > 1,
                );
              },
            });

            function Tween(element, options, property, end, easing) {
              return new Tween.prototype.init(element, options, property, end, easing);
            }
            indexQuery.Tween = Tween;

            Tween.prototype = {
              constructor: Tween,
              init: function (element, options, property, end, easing, unit) {
                this.elem = element;
                this.prop = property;
                this.easing = easing || indexQuery.easing._default;
                this.options = options;
                this.start = this.now = this.cur();
                this.end = end;
                this.unit = unit || (indexQuery.cssNumber[property] ? '' : 'px');
              },
              cur: function () {
                var hooks = Tween.propHooks[this.prop];

                return hooks && hooks.get
                  ? hooks.get(this)
                  : Tween.propHooks._default.get(this);
              },
              run: function (percent) {
                var eased,
                  hooks = Tween.propHooks[this.prop];

                this.pos = eased = this.options.duration ? indexQuery.easing[this.easing](
                    percent,
                    this.options.duration * percent,
                    0,
                    1,
                    this.options.duration,
                  ) : percent;
                this.now = (this.end - this.start) * eased + this.start;

                if (this.options.step) {
                  this.options.step.call(this.elem, this.now, this);
                }

                if (hooks && hooks.set) {
                  hooks.set(this);
                } else {
                  Tween.propHooks._default.set(this);
                }
                return this;
              },
            };

            Tween.prototype.init.prototype = Tween.prototype;

            Tween.propHooks = {
              _default: {
                get: function (tween) {
                  var result;

                  // Use a property on the element directly when it is not a DOM element,
                  // or when there is no matching style property that exists.
                  if (
                    tween.elem.nodeType !== 1 ||
                    (tween.elem[tween.prop] != undefined &&
                      tween.elem.style[tween.prop] == undefined)
                  ) {
                    return tween.elem[tween.prop];
                  }

                  // Passing an empty string as a 3rd parameter to .css will automatically
                  // attempt a parseFloat and fallback to a string if the parse fails.
                  // Simple values such as "10px" are parsed to Float;
                  // complex values such as "rotate(1rad)" are returned as-is.
                  result = indexQuery.css(tween.elem, tween.prop, '');

                  // Empty strings, null, undefined and "auto" are converted to 0.
                  return !result || result === 'auto' ? 0 : result;
                },
                set: function (tween) {
                  // Use step hook for back compat.
                  // Use cssHook if its there.
                  // Use .style if available and use plain properties where available.
                  if (indexQuery.fx.step[tween.prop]) {
                    indexQuery.fx.step[tween.prop](tween);
                  } else if (
                    tween.elem.nodeType === 1 &&
                    (indexQuery.cssHooks[tween.prop] ||
                      tween.elem.style[finalPropertyName(tween.prop)] != undefined)
                  ) {
                    indexQuery.style(
                      tween.elem,
                      tween.prop,
                      tween.now + tween.unit,
                    );
                  } else {
                    tween.elem[tween.prop] = tween.now;
                  }
                },
              },
            };

            // Support: IE <=9 only
            // Panic based approach to setting things on disconnected nodes
            Tween.propHooks.scrollTop = Tween.propHooks.scrollLeft = {
              set: function (tween) {
                if (tween.elem.nodeType && tween.elem.parentNode) {
                  tween.elem[tween.prop] = tween.now;
                }
              },
            };

            indexQuery.easing = {
              linear: function (p) {
                return p;
              },
              swing: function (p) {
                return 0.5 - Math.cos(p * Math.PI) / 2;
              },
              _default: 'swing',
            };

            indexQuery.fx = Tween.prototype.init;

            // Back compat <1.8 extension point
            indexQuery.fx.step = {};

            var fxNow,
              inProgress,
              rfxtypes = /^(?:toggle|show|hide)$/,
              rrun = /queueHooks$/;

            function schedule() {
              if (inProgress) {
                if (document.hidden === false && window.requestAnimationFrame) {
                  window.requestAnimationFrame(schedule);
                } else {
                  window.setTimeout(schedule, indexQuery.fx.interval);
                }

                indexQuery.fx.tick();
              }
            }

            // Animations created synchronously will run synchronously
            function createFxNow() {
              window.setTimeout(function () {
                fxNow = undefined;
              });
              return (fxNow = Date.now());
            }

            // Generate parameters to create a standard animation
            function genFx(type, includeWidth) {
              var which,
                index = 0,
                attributes = { height: type };

              // If we include width, step value is 1 to do all cssExpand values,
              // otherwise step value is 2 to skip over Left and Right
              includeWidth = includeWidth ? 1 : 0;
              for (; index < 4; index += 2 - includeWidth) {
                which = cssExpand[index];
                attributes['margin' + which] = attributes['padding' + which] = type;
              }

              if (includeWidth) {
                attributes.opacity = attributes.width = type;
              }

              return attributes;
            }

            function createTween(value, property, animation) {
              var tween,
                collection = (Animation.tweeners[property] || []).concat(
                  Animation.tweeners['*'],
                ),
                index = 0,
                length = collection.length;
              for (; index < length; index++) {
                if ((tween = collection[index].call(animation, property, value))) {
                  // We're done with this property
                  return tween;
                }
              }
            }

            function defaultPrefilter(element, properties, options) {
              var property,
                value,
                toggle,
                hooks,
                oldfire,
                propertyTween,
                restoreDisplay,
                display,
                isBox = 'width' in properties || 'height' in properties,
                anim = this,
                orig = {},
                style = element.style,
                hidden = element.nodeType && isHiddenWithinTree(element),
                dataShow = dataPriv.get(element, 'fxshow');

              // Queue-skipping animations hijack the fx hooks
              if (!options.queue) {
                hooks = indexQuery._queueHooks(element, 'fx');
                if (hooks.unqueued == undefined) {
                  hooks.unqueued = 0;
                  oldfire = hooks.empty.fire;
                  hooks.empty.fire = function () {
                    if (!hooks.unqueued) {
                      oldfire();
                    }
                  };
                }
                hooks.unqueued++;

                anim.always(function () {
                  // Ensure the complete handler is called before this completes
                  anim.always(function () {
                    hooks.unqueued--;
                    if (indexQuery.queue(element, 'fx').length === 0) {
                      hooks.empty.fire();
                    }
                  });
                });
              }

              // Detect show/hide animations
              for (property in properties) {
                value = properties[property];
                if (rfxtypes.test(value)) {
                  delete properties[property];
                  toggle = toggle || value === 'toggle';
                  if (value === (hidden ? 'hide' : 'show')) {
                    // Pretend to be hidden if this is a "show" and
                    // there is still data from a stopped show/hide
                    if (
                      value === 'show' &&
                      dataShow &&
                      dataShow[property] !== undefined
                    ) {
                      hidden = true;

                      // Ignore all other no-op show/hide data
                    } else {
                      continue;
                    }
                  }
                  orig[property] =
                    (dataShow && dataShow[property]) || indexQuery.style(element, property);
                }
              }

              // Bail out if this is a no-op like .hide().hide()
              propertyTween = !indexQuery.isEmptyObject(properties);
              if (!propertyTween && indexQuery.isEmptyObject(orig)) {
                return;
              }

              // Restrict "overflow" and "display" styles during box animations
              if (isBox && element.nodeType === 1) {
                // Support: IE <=9 - 11, Edge 12 - 15
                // Record all 3 overflow attributes because IE does not infer the shorthand
                // from identically-valued overflowX and overflowY and Edge just mirrors
                // the overflowX value there.
                options.overflow = [
                  style.overflow,
                  style.overflowX,
                  style.overflowY,
                ];

                // Identify a display type, preferring old show/hide data over the CSS cascade
                restoreDisplay = dataShow && dataShow.display;
                if (restoreDisplay == undefined) {
                  restoreDisplay = dataPriv.get(element, 'display');
                }
                display = indexQuery.css(element, 'display');
                if (display === 'none') {
                  if (restoreDisplay) {
                    display = restoreDisplay;
                  } else {
                    // Get nonempty value(s) by temporarily forcing visibility
                    showHide([element], true);
                    restoreDisplay = element.style.display || restoreDisplay;
                    display = indexQuery.css(element, 'display');
                    showHide([element]);
                  }
                }

                // Animate inline elements as inline-block
                if ((
                  display === 'inline' ||
                  (display === 'inline-block' && restoreDisplay != undefined)
                ) && indexQuery.css(element, 'float') === 'none') {
                    // Restore the original display value at the end of pure show/hide animations
                    if (!propertyTween) {
                      anim.done(function () {
                        style.display = restoreDisplay;
                      });
                      if (restoreDisplay == undefined) {
                        display = style.display;
                        restoreDisplay = display === 'none' ? '' : display;
                      }
                    }
                    style.display = 'inline-block';
                  }
              }

              if (options.overflow) {
                style.overflow = 'hidden';
                anim.always(function () {
                  style.overflow = options.overflow[0];
                  style.overflowX = options.overflow[1];
                  style.overflowY = options.overflow[2];
                });
              }

              // Implement show/hide animations
              propertyTween = false;
              for (property in orig) {
                // General show/hide setup for this element animation
                if (!propertyTween) {
                  if (dataShow) {
                    if ('hidden' in dataShow) {
                      hidden = dataShow.hidden;
                    }
                  } else {
                    dataShow = dataPriv.access(element, 'fxshow', {
                      display: restoreDisplay,
                    });
                  }

                  // Store hidden/visible for toggle so `.stop().toggle()` "reverses"
                  if (toggle) {
                    dataShow.hidden = !hidden;
                  }

                  // Show elements before animating them
                  if (hidden) {
                    showHide([element], true);
                  }

                   

                  anim.done(function () {
                     

                    // The final step of a "hide" animation is actually hiding the element
                    if (!hidden) {
                      showHide([element]);
                    }
                    dataPriv.remove(element, 'fxshow');
                    for (property in orig) {
                      indexQuery.style(element, property, orig[property]);
                    }
                  });
                }

                // Per-property setup
                propertyTween = createTween(
                  hidden ? dataShow[property] : 0,
                  property,
                  anim,
                );
                if (!(property in dataShow)) {
                  dataShow[property] = propertyTween.start;
                  if (hidden) {
                    propertyTween.end = propertyTween.start;
                    propertyTween.start = 0;
                  }
                }
              }
            }

            function propertyFilter(properties, specialEasing) {
              var index, name, easing, value, hooks;

              // camelCase, specialEasing and expand cssHook pass
              for (index in properties) {
                name = camelCase(index);
                easing = specialEasing[name];
                value = properties[index];
                if (Array.isArray(value)) {
                  easing = value[1];
                  value = properties[index] = value[0];
                }

                if (index !== name) {
                  properties[name] = value;
                  delete properties[index];
                }

                hooks = indexQuery.cssHooks[name];
                if (hooks && 'expand' in hooks) {
                  value = hooks.expand(value);
                  delete properties[name];

                  // Not quite $.extend, this won't overwrite existing keys.
                  // Reusing 'index' because we have the correct "name"
                  for (index in value) {
                    if (!(index in properties)) {
                      properties[index] = value[index];
                      specialEasing[index] = easing;
                    }
                  }
                } else {
                  specialEasing[name] = easing;
                }
              }
            }

            function Animation(element, properties, options) {
              var result,
                stopped,
                index = 0,
                length = Animation.prefilters.length,
                deferred = indexQuery.Deferred().always(function () {
                  // Don't match elem in the :animated selector
                  delete tick.elem;
                }),
                tick = function () {
                  if (stopped) {
                    return false;
                  }
                  var currentTime = fxNow || createFxNow(),
                    remaining = Math.max(
                      0,
                      animation.startTime + animation.duration - currentTime,
                    ),
                    // Support: Android 2.3 only
                    // Archaic crash bug won't allow us to use `1 - ( 0.5 || 0 )` (trac-12497)
                    temporary = remaining / animation.duration || 0,
                    percent = 1 - temporary,
                    index = 0,
                    length = animation.tweens.length;

                  for (; index < length; index++) {
                    animation.tweens[index].run(percent);
                  }

                  deferred.notifyWith(element, [animation, percent, remaining]);

                  // If there's more to do, yield
                  if (percent < 1 && length) {
                    return remaining;
                  }

                  // If this was an empty animation, synthesize a final progress notification
                  if (!length) {
                    deferred.notifyWith(element, [animation, 1, 0]);
                  }

                  // Resolve the animation and report its conclusion
                  deferred.resolveWith(element, [animation]);
                  return false;
                },
                animation = deferred.promise({
                  elem: element,
                  props: indexQuery.extend({}, properties),
                  opts: indexQuery.extend(
                    true,
                    {
                      specialEasing: {},
                      easing: indexQuery.easing._default,
                    },
                    options,
                  ),
                  originalProperties: properties,
                  originalOptions: options,
                  startTime: fxNow || createFxNow(),
                  duration: options.duration,
                  tweens: [],
                  createTween: function (property, end) {
                    var tween = indexQuery.Tween(
                      element,
                      animation.opts,
                      property,
                      end,
                      animation.opts.specialEasing[property] ||
                        animation.opts.easing,
                    );
                    animation.tweens.push(tween);
                    return tween;
                  },
                  stop: function (gotoEnd) {
                    var index = 0,
                      // If we are going to the end, we want to run all the tweens
                      // otherwise we skip this part
                      length = gotoEnd ? animation.tweens.length : 0;
                    if (stopped) {
                      return this;
                    }
                    stopped = true;
                    for (; index < length; index++) {
                      animation.tweens[index].run(1);
                    }

                    // Resolve when we played the last frame; otherwise, reject
                    if (gotoEnd) {
                      deferred.notifyWith(element, [animation, 1, 0]);
                      deferred.resolveWith(element, [animation, gotoEnd]);
                    } else {
                      deferred.rejectWith(element, [animation, gotoEnd]);
                    }
                    return this;
                  },
                }),
                properties_ = animation.props;

              propertyFilter(properties_, animation.opts.specialEasing);

              for (; index < length; index++) {
                result = Animation.prefilters[index].call(
                  animation,
                  element,
                  properties_,
                  animation.opts,
                );
                if (result) {
                  if (isFunction(result.stop)) {
                    indexQuery._queueHooks(
                      animation.elem,
                      animation.opts.queue,
                    ).stop = result.stop.bind(result);
                  }
                  return result;
                }
              }

              indexQuery.map(properties_, createTween, animation);

              if (isFunction(animation.opts.start)) {
                animation.opts.start.call(element, animation);
              }

              // Attach callbacks from options
              animation
                .progress(animation.opts.progress)
                .done(animation.opts.done, animation.opts.complete)
                .fail(animation.opts.fail)
                .always(animation.opts.always);

              indexQuery.fx.timer(
                indexQuery.extend(tick, {
                  elem: element,
                  anim: animation,
                  queue: animation.opts.queue,
                }),
              );

              return animation;
            }

            indexQuery.Animation = indexQuery.extend(Animation, {
              tweeners: {
                '*': [
                  function (property, value) {
                    var tween = this.createTween(property, value);
                    adjustCSS(tween.elem, property, rcssNumber.exec(value), tween);
                    return tween;
                  },
                ],
              },

              tweener: function (properties, callback) {
                if (isFunction(properties)) {
                  callback = properties;
                  properties = ['*'];
                } else {
                  properties = properties.match(rnothtmlwhite);
                }

                var property,
                  index = 0,
                  length = properties.length;

                for (; index < length; index++) {
                  property = properties[index];
                  Animation.tweeners[property] = Animation.tweeners[property] || [];
                  Animation.tweeners[property].unshift(callback);
                }
              },

              prefilters: [defaultPrefilter],

              prefilter: function (callback, prepend) {
                if (prepend) {
                  Animation.prefilters.unshift(callback);
                } else {
                  Animation.prefilters.push(callback);
                }
              },
            });

            indexQuery.speed = function (speed, easing, function_) {
              var opt =
                speed && typeof speed === 'object'
                  ? indexQuery.extend({}, speed)
                  : {
                      complete:
                        function_ || (!function_ && easing) || (isFunction(speed) && speed),
                      duration: speed,
                      easing:
                        (function_ && easing) ||
                        (easing && !isFunction(easing) && easing),
                    };

              // Go to the end state if fx are off
              if (indexQuery.fx.off) {
                opt.duration = 0;
              } else {
                if (typeof opt.duration !== 'number') {
                  opt.duration = opt.duration in indexQuery.fx.speeds ? indexQuery.fx.speeds[opt.duration] : indexQuery.fx.speeds._default;
                }
              }

              // Normalize opt.queue - true/undefined/null -> "fx"
              if (opt.queue == undefined || opt.queue === true) {
                opt.queue = 'fx';
              }

              // Queueing
              opt.old = opt.complete;

              opt.complete = function () {
                if (isFunction(opt.old)) {
                  opt.old.call(this);
                }

                if (opt.queue) {
                  indexQuery.dequeue(this, opt.queue);
                }
              };

              return opt;
            };

            indexQuery.fn.extend({
              fadeTo: function (speed, to, easing, callback) {
                // Show any hidden elements after setting opacity to 0
                return (
                  this.filter(isHiddenWithinTree)
                    .css('opacity', 0)
                    .show()

                    // Animate to the value specified
                    .end()
                    .animate({ opacity: to }, speed, easing, callback)
                );
              },
              animate: function (property, speed, easing, callback) {
                var empty = indexQuery.isEmptyObject(property),
                  optall = indexQuery.speed(speed, easing, callback),
                  doAnimation = function () {
                    // Operate on a copy of prop so per-property easing won't be lost
                    var anim = Animation(this, indexQuery.extend({}, property), optall);

                    // Empty animations, or finishing resolves immediately
                    if (empty || dataPriv.get(this, 'finish')) {
                      anim.stop(true);
                    }
                  };

                doAnimation.finish = doAnimation;

                return empty || optall.queue === false
                  ? this.each(doAnimation)
                  : this.queue(optall.queue, doAnimation);
              },
              stop: function (type, clearQueue, gotoEnd) {
                var stopQueue = function (hooks) {
                  var stop = hooks.stop;
                  delete hooks.stop;
                  stop(gotoEnd);
                };

                if (typeof type !== 'string') {
                  gotoEnd = clearQueue;
                  clearQueue = type;
                  type = undefined;
                }
                if (clearQueue) {
                  this.queue(type || 'fx', []);
                }

                return this.each(function () {
                  var dequeue = true,
                    index = type != undefined && type + 'queueHooks',
                    timers = indexQuery.timers,
                    data = dataPriv.get(this);

                  if (index) {
                    if (data[index] && data[index].stop) {
                      stopQueue(data[index]);
                    }
                  } else {
                    for (index in data) {
                      if (data[index] && data[index].stop && rrun.test(index)) {
                        stopQueue(data[index]);
                      }
                    }
                  }

                  for (index = timers.length; index--; ) {
                    if (
                      timers[index].elem === this &&
                      (type == undefined || timers[index].queue === type)
                    ) {
                      timers[index].anim.stop(gotoEnd);
                      dequeue = false;
                      timers.splice(index, 1);
                    }
                  }

                  // Start the next in the queue if the last step wasn't forced.
                  // Timers currently will call their complete callbacks, which
                  // will dequeue but only if they were gotoEnd.
                  if (dequeue || !gotoEnd) {
                    indexQuery.dequeue(this, type);
                  }
                });
              },
              finish: function (type) {
                if (type !== false) {
                  type = type || 'fx';
                }
                return this.each(function () {
                  var index,
                    data = dataPriv.get(this),
                    queue = data[type + 'queue'],
                    hooks = data[type + 'queueHooks'],
                    timers = indexQuery.timers,
                    length = queue ? queue.length : 0;

                  // Enable finishing flag on private data
                  data.finish = true;

                  // Empty the queue first
                  indexQuery.queue(this, type, []);

                  if (hooks && hooks.stop) {
                    hooks.stop.call(this, true);
                  }

                  // Look for any active animations, and finish them
                  for (index = timers.length; index--; ) {
                    if (
                      timers[index].elem === this &&
                      timers[index].queue === type
                    ) {
                      timers[index].anim.stop(true);
                      timers.splice(index, 1);
                    }
                  }

                  // Look for any animations in the old queue and finish them
                  for (index = 0; index < length; index++) {
                    if (queue[index] && queue[index].finish) {
                      queue[index].finish.call(this);
                    }
                  }

                  // Turn off finishing flag
                  delete data.finish;
                });
              },
            });

            indexQuery.each(['toggle', 'show', 'hide'], function (_index, name) {
              var cssFunction = indexQuery.fn[name];
              indexQuery.fn[name] = function (speed, easing, callback) {
                return speed == undefined || typeof speed === 'boolean'
                  ? Reflect.apply(cssFunction, this, arguments)
                  : this.animate(genFx(name, true), speed, easing, callback);
              };
            });

            // Generate shortcuts for custom animations
            indexQuery.each(
              {
                slideDown: genFx('show'),
                slideUp: genFx('hide'),
                slideToggle: genFx('toggle'),
                fadeIn: { opacity: 'show' },
                fadeOut: { opacity: 'hide' },
                fadeToggle: { opacity: 'toggle' },
              },
              function (name, properties) {
                indexQuery.fn[name] = function (speed, easing, callback) {
                  return this.animate(properties, speed, easing, callback);
                };
              },
            );

            indexQuery.timers = [];
            indexQuery.fx.tick = function () {
              var timer,
                index = 0,
                timers = indexQuery.timers;

              fxNow = Date.now();

              for (; index < timers.length; index++) {
                timer = timers[index];

                // Run the timer and safely remove it when done (allowing for external removal)
                if (!timer() && timers[index] === timer) {
                  timers.splice(index--, 1);
                }
              }

              if (timers.length === 0) {
                indexQuery.fx.stop();
              }
              fxNow = undefined;
            };

            indexQuery.fx.timer = function (timer) {
              indexQuery.timers.push(timer);
              indexQuery.fx.start();
            };

            indexQuery.fx.interval = 13;
            indexQuery.fx.start = function () {
              if (inProgress) {
                return;
              }

              inProgress = true;
              schedule();
            };

            indexQuery.fx.stop = function () {
              inProgress = null;
            };

            indexQuery.fx.speeds = {
              slow: 600,
              fast: 200,

              // Default speed
              _default: 400,
            };

            // Based off of the plugin by Clint Helfers, with permission.
            indexQuery.fn.delay = function (time, type) {
              time = indexQuery.fx ? indexQuery.fx.speeds[time] || time : time;
              type = type || 'fx';

              return this.queue(type, function (next, hooks) {
                var timeout = window.setTimeout(next, time);
                hooks.stop = function () {
                  window.clearTimeout(timeout);
                };
              });
            };

            (function () {
              var input = document.createElement('input'),
                select = document.createElement('select'),
                opt = select.appendChild(document.createElement('option'));

              input.type = 'checkbox';

              // Support: Android <=4.3 only
              // Default value for a checkbox should be "on"
              support.checkOn = input.value !== '';

              // Support: IE <=11 only
              // Must access selectedIndex to make default options select
              support.optSelected = opt.selected;

              // Support: IE <=11 only
              // An input loses its value after becoming a radio
              input = document.createElement('input');
              input.value = 't';
              input.type = 'radio';
              support.radioValue = input.value === 't';
            })();

            var boolHook,
              attributeHandle = indexQuery.expr.attrHandle;

            indexQuery.fn.extend({
              attr: function (name, value) {
                return access(
                  this,
                  indexQuery.attr,
                  name,
                  value,
                  arguments.length > 1,
                );
              },

              removeAttr: function (name) {
                return this.each(function () {
                  indexQuery.removeAttr(this, name);
                });
              },
            });

            indexQuery.extend({
              attr: function (element, name, value) {
                var returnValue,
                  hooks,
                  nType = element.nodeType;

                // Don't get/set attributes on text, comment and attribute nodes
                if (nType === 3 || nType === 8 || nType === 2) {
                  return;
                }

                // Fallback to prop when attributes are not supported
                if (element.getAttribute === undefined) {
                  return indexQuery.prop(element, name, value);
                }

                // Attribute hooks are determined by the lowercase version
                // Grab necessary hook if one is defined
                if (nType !== 1 || !indexQuery.isXMLDoc(element)) {
                  hooks =
                    indexQuery.attrHooks[name.toLowerCase()] ||
                    (indexQuery.expr.match.bool.test(name) ? boolHook : undefined);
                }

                if (value !== undefined) {
                  if (value === null) {
                    indexQuery.removeAttr(element, name);
                    return;
                  }

                  if (
                    hooks &&
                    'set' in hooks &&
                    (returnValue = hooks.set(element, value, name)) !== undefined
                  ) {
                    return returnValue;
                  }

                  element.setAttribute(name, value + '');
                  return value;
                }

                if (
                  hooks &&
                  'get' in hooks &&
                  (returnValue = hooks.get(element, name)) !== null
                ) {
                  return returnValue;
                }

                returnValue = indexQuery.find.attr(element, name);

                // Non-existent attributes return null, we normalize to undefined
                return returnValue == undefined ? undefined : returnValue;
              },

              attrHooks: {
                type: {
                  set: function (element, value) {
                    if (
                      !support.radioValue &&
                      value === 'radio' &&
                      nodeName(element, 'input')
                    ) {
                      var value_ = element.value;
                      element.setAttribute('type', value);
                      if (value_) {
                        element.value = value_;
                      }
                      return value;
                    }
                  },
                },
              },

              removeAttr: function (element, value) {
                var name,
                  index = 0,
                  // Attribute names can contain non-HTML whitespace characters
                  // https://html.spec.whatwg.org/multipage/syntax.html#attributes-2
                  attributeNames = value && value.match(rnothtmlwhite);

                if (attributeNames && element.nodeType === 1) {
                  while ((name = attributeNames[index++])) {
                    element.removeAttribute(name);
                  }
                }
              },
            });

            // Hooks for boolean attributes
            boolHook = {
              set: function (element, value, name) {
                if (value === false) {
                  // Remove boolean attributes when set to false
                  indexQuery.removeAttr(element, name);
                } else {
                  element.setAttribute(name, name);
                }
                return name;
              },
            };

            indexQuery.each(
              indexQuery.expr.match.bool.source.match(/\w+/g),
              function (_index, name) {
                var getter = attributeHandle[name] || indexQuery.find.attr;

                attributeHandle[name] = function (element, name, isXML) {
                  var returnValue,
                    handle,
                    lowercaseName = name.toLowerCase();

                  if (!isXML) {
                    // Avoid an infinite loop by temporarily removing this function from the getter
                    handle = attributeHandle[lowercaseName];
                    attributeHandle[lowercaseName] = returnValue;
                    returnValue =
                      getter(element, name, isXML) == undefined ? null : lowercaseName;
                    attributeHandle[lowercaseName] = handle;
                  }
                  return returnValue;
                };
              },
            );

            var rfocusable = /^(?:input|select|textarea|button)$/i,
              rclickable = /^(?:a|area)$/i;

            indexQuery.fn.extend({
              prop: function (name, value) {
                return access(
                  this,
                  indexQuery.prop,
                  name,
                  value,
                  arguments.length > 1,
                );
              },

              removeProp: function (name) {
                return this.each(function () {
                  delete this[indexQuery.propFix[name] || name];
                });
              },
            });

            indexQuery.extend({
              prop: function (element, name, value) {
                var returnValue,
                  hooks,
                  nType = element.nodeType;

                // Don't get/set properties on text, comment and attribute nodes
                if (nType === 3 || nType === 8 || nType === 2) {
                  return;
                }

                if (nType !== 1 || !indexQuery.isXMLDoc(element)) {
                  // Fix name and attach hooks
                  name = indexQuery.propFix[name] || name;
                  hooks = indexQuery.propHooks[name];
                }

                if (value !== undefined) {
                  if (
                    hooks &&
                    'set' in hooks &&
                    (returnValue = hooks.set(element, value, name)) !== undefined
                  ) {
                    return returnValue;
                  }

                  return (element[name] = value);
                }

                if (
                  hooks &&
                  'get' in hooks &&
                  (returnValue = hooks.get(element, name)) !== null
                ) {
                  return returnValue;
                }

                return element[name];
              },

              propHooks: {
                tabIndex: {
                  get: function (element) {
                    // Support: IE <=9 - 11 only
                    // elem.tabIndex doesn't always return the
                    // correct value when it hasn't been explicitly set
                    // Use proper attribute retrieval (trac-12072)
                    var tabindex = indexQuery.find.attr(element, 'tabindex');

                    if (tabindex) {
                      return Number.parseInt(tabindex, 10);
                    }

                    if (
                      rfocusable.test(element.nodeName) ||
                      (rclickable.test(element.nodeName) && element.href)
                    ) {
                      return 0;
                    }

                    return -1;
                  },
                },
              },

              propFix: {
                for: 'htmlFor',
                class: 'className',
              },
            });

            // Support: IE <=11 only
            // Accessing the selectedIndex property
            // forces the browser to respect setting selected
            // on the option
            // The getter ensures a default option is selected
            // when in an optgroup
            // eslint rule "no-unused-expressions" is disabled for this code
            // since it considers such accessions noop
            if (!support.optSelected) {
              indexQuery.propHooks.selected = {
                get: function (element) {
                  /* eslint no-unused-expressions: "off" */

                  var parent = element.parentNode;
                  if (parent && parent.parentNode) {
                    parent.parentNode.selectedIndex;
                  }
                  return null;
                },
                set: function (element) {
                  /* eslint no-unused-expressions: "off" */

                  var parent = element.parentNode;
                  if (parent) {
                    parent.selectedIndex;

                    if (parent.parentNode) {
                      parent.parentNode.selectedIndex;
                    }
                  }
                },
              };
            }

            indexQuery.each(
              [
                'tabIndex',
                'readOnly',
                'maxLength',
                'cellSpacing',
                'cellPadding',
                'rowSpan',
                'colSpan',
                'useMap',
                'frameBorder',
                'contentEditable',
              ],
              function () {
                indexQuery.propFix[this.toLowerCase()] = this;
              },
            );

            // Strip and collapse whitespace according to HTML spec
            // https://infra.spec.whatwg.org/#strip-and-collapse-ascii-whitespace
            function stripAndCollapse(value) {
              var tokens = value.match(rnothtmlwhite) || [];
              return tokens.join(' ');
            }

            function getClass(element) {
              return (element.getAttribute && element.getAttribute('class')) || '';
            }

            function classesToArray(value) {
              if (Array.isArray(value)) {
                return value;
              }
              if (typeof value === 'string') {
                return value.match(rnothtmlwhite) || [];
              }
              return [];
            }

            indexQuery.fn.extend({
              addClass: function (value) {
                var classNames, current, currentValue, className, index, finalValue;

                if (isFunction(value)) {
                  return this.each(function (index_) {
                    indexQuery(this).addClass(value.call(this, index_, getClass(this)));
                  });
                }

                classNames = classesToArray(value);

                if (classNames.length > 0) {
                  return this.each(function () {
                    currentValue = getClass(this);
                    current =
                      this.nodeType === 1 &&
                      ' ' + stripAndCollapse(currentValue) + ' ';

                    if (current) {
                      for (index = 0; index < classNames.length; index++) {
                        className = classNames[index];
                        if (!current.includes(' ' + className + ' ')) {
                          current += className + ' ';
                        }
                      }

                      // Only assign if different to avoid unneeded rendering.
                      finalValue = stripAndCollapse(current);
                      if (currentValue !== finalValue) {
                        this.setAttribute('class', finalValue);
                      }
                    }
                  });
                }

                return this;
              },

              removeClass: function (value) {
                var classNames, current, currentValue, className, index, finalValue;

                if (isFunction(value)) {
                  return this.each(function (index_) {
                    indexQuery(this).removeClass(
                      value.call(this, index_, getClass(this)),
                    );
                  });
                }

                if (arguments.length === 0) {
                  return this.attr('class', '');
                }

                classNames = classesToArray(value);

                if (classNames.length > 0) {
                  return this.each(function () {
                    currentValue = getClass(this);

                    // This expression is here for better compressibility (see addClass)
                    current =
                      this.nodeType === 1 &&
                      ' ' + stripAndCollapse(currentValue) + ' ';

                    if (current) {
                      for (index = 0; index < classNames.length; index++) {
                        className = classNames[index];

                        // Remove *all* instances
                        while (current.includes(' ' + className + ' ')) {
                          current = current.replace(' ' + className + ' ', ' ');
                        }
                      }

                      // Only assign if different to avoid unneeded rendering.
                      finalValue = stripAndCollapse(current);
                      if (currentValue !== finalValue) {
                        this.setAttribute('class', finalValue);
                      }
                    }
                  });
                }

                return this;
              },

              toggleClass: function (value, stateValue) {
                var classNames,
                  className,
                  index,
                  self,
                  type = typeof value,
                  isValidValue = type === 'string' || Array.isArray(value);

                if (isFunction(value)) {
                  return this.each(function (index_) {
                    indexQuery(this).toggleClass(
                      value.call(this, index_, getClass(this), stateValue),
                      stateValue,
                    );
                  });
                }

                if (typeof stateValue === 'boolean' && isValidValue) {
                  return stateValue
                    ? this.addClass(value)
                    : this.removeClass(value);
                }

                classNames = classesToArray(value);

                return this.each(function () {
                  if (isValidValue) {
                    // Toggle individual class names
                    self = indexQuery(this);

                    for (index = 0; index < classNames.length; index++) {
                      className = classNames[index];

                      // Check each className given, space separated list
                      if (self.hasClass(className)) {
                        self.removeClass(className);
                      } else {
                        self.addClass(className);
                      }
                    }

                    // Toggle whole class name
                  } else if (value === undefined || type === 'boolean') {
                    className = getClass(this);
                    if (className) {
                      // Store className if set
                      dataPriv.set(this, '__className__', className);
                    }

                    // If the element has a class name or if we're passed `false`,
                    // then remove the whole classname (if there was one, the above saved it).
                    // Otherwise bring back whatever was previously saved (if anything),
                    // falling back to the empty string if nothing was stored.
                    if (this.setAttribute) {
                      this.setAttribute(
                        'class',
                        className || value === false
                          ? ''
                          : dataPriv.get(this, '__className__') || '',
                      );
                    }
                  }
                });
              },

              hasClass: function (selector) {
                var className,
                  element,
                  index = 0;

                className = ' ' + selector + ' ';
                while ((element = this[index++])) {
                  if (
                    element.nodeType === 1 &&
                    (' ' + stripAndCollapse(getClass(element)) + ' ').includes(className)
                  ) {
                    return true;
                  }
                }

                return false;
              },
            });

            var rreturn = /\r/g;

            indexQuery.fn.extend({
              val: function (value) {
                var hooks,
                  returnValue,
                  valueIsFunction,
                  element = this[0];

                if (arguments.length === 0) {
                  if (element) {
                    hooks =
                      indexQuery.valHooks[element.type] ||
                      indexQuery.valHooks[element.nodeName.toLowerCase()];

                    if (
                      hooks &&
                      'get' in hooks &&
                      (returnValue = hooks.get(element, 'value')) !== undefined
                    ) {
                      return returnValue;
                    }

                    returnValue = element.value;

                    // Handle most common string cases
                    if (typeof returnValue === 'string') {
                      return returnValue.replaceAll(rreturn, '');
                    }

                    // Handle cases where value is null/undef or number
                    return returnValue == undefined ? '' : returnValue;
                  }

                  return;
                }

                valueIsFunction = isFunction(value);

                return this.each(function (index) {
                  var value_;

                  if (this.nodeType !== 1) {
                    return;
                  }

                  value_ = valueIsFunction ? value.call(this, index, indexQuery(this).val()) : value;

                  // Treat null/undefined as ""; convert numbers to string
                  if (value_ == undefined) {
                    value_ = '';
                  } else if (typeof value_ === 'number') {
                    value_ += '';
                  } else if (Array.isArray(value_)) {
                    value_ = indexQuery.map(value_, function (value) {
                      return value == undefined ? '' : value + '';
                    });
                  }

                  hooks =
                    indexQuery.valHooks[this.type] ||
                    indexQuery.valHooks[this.nodeName.toLowerCase()];

                  // If set returns undefined, fall back to normal setting
                  if (
                    !hooks ||
                    !('set' in hooks) ||
                    hooks.set(this, value_, 'value') === undefined
                  ) {
                    this.value = value_;
                  }
                });
              },
            });

            indexQuery.extend({
              valHooks: {
                option: {
                  get: function (element) {
                    var value = indexQuery.find.attr(element, 'value');
                    return value == undefined
                      ? stripAndCollapse(indexQuery.text(element))
                      : // Support: IE <=10 - 11 only
                        // option.text throws exceptions (trac-14686, trac-14858)
                        // Strip and collapse whitespace
                        // https://html.spec.whatwg.org/#strip-and-collapse-whitespace
                        value;
                  },
                },
                select: {
                  get: function (element) {
                    var value,
                      option,
                      index_,
                      options = element.options,
                      index = element.selectedIndex,
                      one = element.type === 'select-one',
                      values = one ? null : [],
                      max = one ? index + 1 : options.length;

                    if (index < 0) {
                      index_ = max;
                    } else {
                      index_ = one ? index : 0;
                    }

                    // Loop through all the selected options
                    for (; index_ < max; index_++) {
                      option = options[index_];

                      // Support: IE <=9 only
                      // IE8-9 doesn't update selected after form reset (trac-2551)
                      if (
                        (option.selected || index_ === index) &&
                        // Don't return options that are disabled or in a disabled optgroup
                        !option.disabled &&
                        (!option.parentNode.disabled ||
                          !nodeName(option.parentNode, 'optgroup'))
                      ) {
                        // Get the specific value for the option
                        value = indexQuery(option).val();

                        // We don't need an array for one selects
                        if (one) {
                          return value;
                        }

                        // Multi-Selects return an array
                        values.push(value);
                      }
                    }

                    return values;
                  },

                  set: function (element, value) {
                    var optionSet,
                      option,
                      options = element.options,
                      values = indexQuery.makeArray(value),
                      index = options.length;

                    while (index--) {
                      option = options[index];

                       

                      if (
                        (option.selected =
                          indexQuery.inArray(
                            indexQuery.valHooks.option.get(option),
                            values,
                          ) > -1)
                      ) {
                        optionSet = true;
                      }

                       
                    }

                    // Force browsers to behave consistently when non-matching value is set
                    if (!optionSet) {
                      element.selectedIndex = -1;
                    }
                    return values;
                  },
                },
              },
            });

            // Radios and checkboxes getter/setter
            indexQuery.each(['radio', 'checkbox'], function () {
              indexQuery.valHooks[this] = {
                set: function (element, value) {
                  if (Array.isArray(value)) {
                    return (element.checked =
                      indexQuery.inArray(indexQuery(element).val(), value) > -1);
                  }
                },
              };
              if (!support.checkOn) {
                indexQuery.valHooks[this].get = function (element) {
                  return element.getAttribute('value') === null
                    ? 'on'
                    : element.value;
                };
              }
            });

            // Return jQuery for attributes-only inclusion
            var location = window.location;

            var nonce = { guid: Date.now() };

            var rquery = /\?/;

            // Cross-browser xml parsing
            indexQuery.parseXML = function (data) {
              var xml, parserErrorElement;
              if (!data || typeof data !== 'string') {
                return null;
              }

              // Support: IE 9 - 11 only
              // IE throws on parseFromString with invalid input.
              try {
                xml = new window.DOMParser().parseFromString(data, 'text/xml');
              } catch {}

              parserErrorElement =
                xml && xml.querySelectorAll('parsererror')[0];
              if (!xml || parserErrorElement) {
                indexQuery.error(
                  'Invalid XML: ' +
                    (parserErrorElement
                      ? indexQuery
                          .map(parserErrorElement.childNodes, function (element) {
                            return element.textContent;
                          })
                          .join('\n')
                      : data),
                );
              }
              return xml;
            };

            var rfocusMorph = /^(?:focusinfocus|focusoutblur)$/,
              stopPropagationCallback = function (e) {
                e.stopPropagation();
              };

            indexQuery.extend(indexQuery.event, {
              trigger: function (event, data, element, onlyHandlers) {
                var index,
                  current,
                  temporary,
                  bubbleType,
                  ontype,
                  handle,
                  special,
                  lastElement,
                  eventPath = [element || document],
                  type = hasOwn.call(event, 'type') ? event.type : event,
                  namespaces = hasOwn.call(event, 'namespace')
                    ? event.namespace.split('.')
                    : [];

                current = lastElement = temporary = element = element || document;

                // Don't do events on text and comment nodes
                if (element.nodeType === 3 || element.nodeType === 8) {
                  return;
                }

                // focus/blur morphs to focusin/out; ensure we're not firing them right now
                if (rfocusMorph.test(type + indexQuery.event.triggered)) {
                  return;
                }

                if (type.includes('.')) {
                  // Namespaced trigger; create a regexp to match event type in handle()
                  namespaces = type.split('.');
                  type = namespaces.shift();
                  namespaces.sort();
                }
                ontype = !type.includes(':') && 'on' + type;

                // Caller can pass in a jQuery.Event object, Object, or just an event type string
                event = event[indexQuery.expando]
                  ? event
                  : new indexQuery.Event(type, typeof event === 'object' && event);

                // Trigger bitmask: & 1 for native handlers; & 2 for jQuery (always true)
                event.isTrigger = onlyHandlers ? 2 : 3;
                event.namespace = namespaces.join('.');
                event.rnamespace = event.namespace
                  ? new RegExp(
                      String.raw`(^|\.)` + namespaces.join(String.raw`\.(?:.*\.|)`) + String.raw`(\.|$)`,
                    )
                  : null;

                // Clean up the event in case it is being reused
                event.result = undefined;
                if (!event.target) {
                  event.target = element;
                }

                // Clone any incoming data and prepend the event, creating the handler arg list
                data = data == undefined ? [event] : indexQuery.makeArray(data, [event]);

                // Allow special events to draw outside the lines
                special = indexQuery.event.special[type] || {};
                if (
                  !onlyHandlers &&
                  special.trigger &&
                  special.trigger.apply(element, data) === false
                ) {
                  return;
                }

                // Determine event propagation path in advance, per W3C events spec (trac-9951)
                // Bubble up to document, then to window; watch for a global ownerDocument var (trac-9724)
                if (!onlyHandlers && !special.noBubble && !isWindow(element)) {
                  bubbleType = special.delegateType || type;
                  if (!rfocusMorph.test(bubbleType + type)) {
                    current = current.parentNode;
                  }
                  for (; current; current = current.parentNode) {
                    eventPath.push(current);
                    temporary = current;
                  }

                  // Only add window if we got to document (e.g., not plain obj or detached DOM)
                  if (temporary === (element.ownerDocument || document)) {
                    eventPath.push(
                      temporary.defaultView || temporary.parentWindow || window,
                    );
                  }
                }

                // Fire handlers on the event path
                index = 0;
                while (
                  (current = eventPath[index++]) &&
                  !event.isPropagationStopped()
                ) {
                  lastElement = current;
                  event.type = index > 1 ? bubbleType : special.bindType || type;

                  // jQuery handler
                  handle =
                    (dataPriv.get(current, 'events') || Object.create(null))[
                      event.type
                    ] && dataPriv.get(current, 'handle');
                  if (handle) {
                    handle.apply(current, data);
                  }

                  // Native handler
                  handle = ontype && current[ontype];
                  if (handle && handle.apply && acceptData(current)) {
                    event.result = handle.apply(current, data);
                    if (event.result === false) {
                      event.preventDefault();
                    }
                  }
                }
                event.type = type;

                // If nobody prevented the default action, do it now
                if (!onlyHandlers && !event.isDefaultPrevented() && 
                    (!special._default ||
                      special._default.apply(eventPath.pop(), data) ===
                        false) &&
                    acceptData(element)
                   && // Call a native DOM method on the target with the same name as the event.
                    // Don't do default actions on window, that's where global variables be (trac-6170)
                    ontype && isFunction(element[type]) && !isWindow(element)) {
                      // Don't re-trigger an onFOO event when we call its FOO() method
                      temporary = element[ontype];

                      if (temporary) {
                        element[ontype] = null;
                      }

                      // Prevent re-triggering of the same event, since we already bubbled it above
                      indexQuery.event.triggered = type;

                      if (event.isPropagationStopped()) {
                        lastElement.addEventListener(
                          type,
                          stopPropagationCallback,
                        );
                      }

                      element[type]();

                      if (event.isPropagationStopped()) {
                        lastElement.removeEventListener(
                          type,
                          stopPropagationCallback,
                        );
                      }

                      indexQuery.event.triggered = undefined;

                      if (temporary) {
                        element[ontype] = temporary;
                      }
                    }

                return event.result;
              },

              // Piggyback on a donor event to simulate a different one
              // Used only for `focus(in | out)` events
              simulate: function (type, element, event) {
                var e = indexQuery.extend(new indexQuery.Event(), event, {
                  type: type,
                  isSimulated: true,
                });

                indexQuery.event.trigger(e, null, element);
              },
            });

            indexQuery.fn.extend({
              trigger: function (type, data) {
                return this.each(function () {
                  indexQuery.event.trigger(type, data, this);
                });
              },
              triggerHandler: function (type, data) {
                var element = this[0];
                if (element) {
                  return indexQuery.event.trigger(type, data, element, true);
                }
              },
            });

            var rbracket = /\[\]$/,
              rCRLF = /\r?\n/g,
              rsubmitterTypes = /^(?:submit|button|image|reset|file)$/i,
              rsubmittable = /^(?:input|select|textarea|keygen)/i;

            function buildParameters(prefix, object, traditional, add) {
              var name;

              if (Array.isArray(object)) {
                // Serialize array item.
                indexQuery.each(object, function (index, v) {
                  if (traditional || rbracket.test(prefix)) {
                    // Treat each array item as a scalar.
                    add(prefix, v);
                  } else {
                    // Item is non-scalar (array or object), encode its numeric index.
                    buildParameters(
                      prefix +
                        '[' +
                        (typeof v === 'object' && v != undefined ? index : '') +
                        ']',
                      v,
                      traditional,
                      add,
                    );
                  }
                });
              } else if (!traditional && toType(object) === 'object') {
                // Serialize object item.
                for (name in object) {
                  buildParameters(
                    prefix + '[' + name + ']',
                    object[name],
                    traditional,
                    add,
                  );
                }
              } else {
                // Serialize scalar item.
                add(prefix, object);
              }
            }

            // Serialize an array of form elements or a set of
            // key/values into a query string
            indexQuery.param = function (a, traditional) {
              var prefix,
                s = [],
                add = function (key, valueOrFunction) {
                  // If value is a function, invoke it and use its return value
                  var value = isFunction(valueOrFunction)
                    ? valueOrFunction()
                    : valueOrFunction;

                  s[s.length] =
                    encodeURIComponent(key) +
                    '=' +
                    encodeURIComponent(value == undefined ? '' : value);
                };

              if (a == undefined) {
                return '';
              }

              // If an array was passed in, assume that it is an array of form elements.
              if (Array.isArray(a) || (a.jquery && !indexQuery.isPlainObject(a))) {
                // Serialize the form elements
                indexQuery.each(a, function () {
                  add(this.name, this.value);
                });
              } else {
                // If traditional, encode the "old" way (the way 1.3.2 or older
                // did it), otherwise encode params recursively.
                for (prefix in a) {
                  buildParameters(prefix, a[prefix], traditional, add);
                }
              }

              // Return the resulting serialization
              return s.join('&');
            };

            indexQuery.fn.extend({
              serialize: function () {
                return indexQuery.param(this.serializeArray());
              },
              serializeArray: function () {
                return this.map(function () {
                  // Can add propHook for "elements" to filter or add form elements
                  var elements = indexQuery.prop(this, 'elements');
                  return elements ? indexQuery.makeArray(elements) : this;
                })
                  .filter(function () {
                    var type = this.type;

                    // Use .is( ":disabled" ) so that fieldset[disabled] works
                    return (
                      this.name &&
                      !indexQuery(this).is(':disabled') &&
                      rsubmittable.test(this.nodeName) &&
                      !rsubmitterTypes.test(type) &&
                      (this.checked || !rcheckableType.test(type))
                    );
                  })
                  .map(function (_index, element) {
                    var value = indexQuery(this).val();

                    if (value == undefined) {
                      return null;
                    }

                    if (Array.isArray(value)) {
                      return indexQuery.map(value, function (value_) {
                        return {
                          name: element.name,
                          value: value_.replaceAll(rCRLF, '\r\n'),
                        };
                      });
                    }

                    return {
                      name: element.name,
                      value: value.replaceAll(rCRLF, '\r\n'),
                    };
                  })
                  .get();
              },
            });

            var r20 = /%20/g,
              rhash = /#.*$/,
              rantiCache = /([?&])_=[^&]*/,
              rheaders = /^(.*?):[ \t]*([^\r\n]*)$/gm,
              // trac-7653, trac-8125, trac-8152: local protocol detection
              rlocalProtocol =
                /^(?:about|app|app-storage|.+-extension|file|res|widget):$/,
              rnoContent = /^(?:GET|HEAD)$/,
              rprotocol = /^\/\//,
              /* Prefilters
               * 1) They are useful to introduce custom dataTypes (see ajax/jsonp.js for an example)
               * 2) These are called:
               *    - BEFORE asking for a transport
               *    - AFTER param serialization (s.data is a string if s.processData is true)
               * 3) key is the dataType
               * 4) the catchall symbol "*" can be used
               * 5) execution will start with transport dataType and THEN continue down to "*" if needed
               */
              prefilters = {},
              /* Transports bindings
               * 1) key is the dataType
               * 2) the catchall symbol "*" can be used
               * 3) selection will start with transport dataType and THEN go to "*" if needed
               */
              transports = {},
              // Avoid comment-prolog char sequence (trac-10098); must appease lint and evade compression
              allTypes = '*/'.concat('*'),
              // Anchor tag for parsing the document origin
              originAnchor = document.createElement('a');

            originAnchor.href = location.href;

            // Base "constructor" for jQuery.ajaxPrefilter and jQuery.ajaxTransport
            function addToPrefiltersOrTransports(structure) {
              // dataTypeExpression is optional and defaults to "*"
              return function (dataTypeExpression, function_) {
                if (typeof dataTypeExpression !== 'string') {
                  function_ = dataTypeExpression;
                  dataTypeExpression = '*';
                }

                var dataType,
                  index = 0,
                  dataTypes =
                    dataTypeExpression.toLowerCase().match(rnothtmlwhite) || [];

                if (isFunction(function_)) {
                  // For each dataType in the dataTypeExpression
                  while ((dataType = dataTypes[index++])) {
                    // Prepend if requested
                    if (dataType[0] === '+') {
                      dataType = dataType.slice(1) || '*';
                      (structure[dataType] = structure[dataType] || []).unshift(
                        function_,
                      );

                      // Otherwise append
                    } else {
                      (structure[dataType] = structure[dataType] || []).push(
                        function_,
                      );
                    }
                  }
                }
              };
            }

            // Base inspection function for prefilters and transports
            function inspectPrefiltersOrTransports(
              structure,
              options,
              originalOptions,
              jqXHR,
            ) {
              var inspected = {},
                seekingTransport = structure === transports;

              function inspect(dataType) {
                var selected;
                inspected[dataType] = true;
                indexQuery.each(
                  structure[dataType] || [],
                  function (_, prefilterOrFactory) {
                    var dataTypeOrTransport = prefilterOrFactory(
                      options,
                      originalOptions,
                      jqXHR,
                    );
                    if (
                      typeof dataTypeOrTransport === 'string' &&
                      !seekingTransport &&
                      !inspected[dataTypeOrTransport]
                    ) {
                      options.dataTypes.unshift(dataTypeOrTransport);
                      inspect(dataTypeOrTransport);
                      return false;
                    } else if (seekingTransport) {
                      return !(selected = dataTypeOrTransport);
                    }
                  },
                );
                return selected;
              }

              return (
                inspect(options.dataTypes[0]) ||
                (!inspected['*'] && inspect('*'))
              );
            }

            // A special extend for ajax options
            // that takes "flat" options (not to be deep extended)
            // Fixes trac-9887
            function ajaxExtend(target, source) {
              var key,
                deep,
                flatOptions = indexQuery.ajaxSettings.flatOptions || {};

              for (key in source) {
                if (source[key] !== undefined) {
                  (flatOptions[key] ? target : deep || (deep = {}))[key] =
                    source[key];
                }
              }
              if (deep) {
                indexQuery.extend(true, target, deep);
              }

              return target;
            }

            /* Handles responses to an ajax request:
             * - finds the right dataType (mediates between content-type and expected dataType)
             * - returns the corresponding response
             */
            function ajaxHandleResponses(s, jqXHR, responses) {
              var ct,
                type,
                finalDataType,
                firstDataType,
                contents = s.contents,
                dataTypes = s.dataTypes;

              // Remove auto dataType and get content-type in the process
              while (dataTypes[0] === '*') {
                dataTypes.shift();
                if (ct === undefined) {
                  ct = s.mimeType || jqXHR.getResponseHeader('Content-Type');
                }
              }

              // Check if we're dealing with a known content-type
              if (ct) {
                for (type in contents) {
                  if (contents[type] && contents[type].test(ct)) {
                    dataTypes.unshift(type);
                    break;
                  }
                }
              }

              // Check to see if we have a response for the expected dataType
              if (dataTypes[0] in responses) {
                finalDataType = dataTypes[0];
              } else {
                // Try convertible dataTypes
                for (type in responses) {
                  if (
                    !dataTypes[0] ||
                    s.converters[type + ' ' + dataTypes[0]]
                  ) {
                    finalDataType = type;
                    break;
                  }
                  if (!firstDataType) {
                    firstDataType = type;
                  }
                }

                // Or just use first one
                finalDataType = finalDataType || firstDataType;
              }

              // If we found a dataType
              // We add the dataType to the list if needed
              // and return the corresponding response
              if (finalDataType) {
                if (finalDataType !== dataTypes[0]) {
                  dataTypes.unshift(finalDataType);
                }
                return responses[finalDataType];
              }
            }

            /* Chain conversions given the request and the original response
             * Also sets the responseXXX fields on the jqXHR instance
             */
            function ajaxConvert(s, response, jqXHR, isSuccess) {
              var conv2,
                current,
                conv,
                temporary,
                previous,
                converters = {},
                // Work with a copy of dataTypes in case we need to modify it for conversion
                dataTypes = [...s.dataTypes];

              // Create converters map with lowercased keys
              if (dataTypes[1]) {
                for (conv in s.converters) {
                  converters[conv.toLowerCase()] = s.converters[conv];
                }
              }

              current = dataTypes.shift();

              // Convert to each sequential dataType
              while (current) {
                if (s.responseFields[current]) {
                  jqXHR[s.responseFields[current]] = response;
                }

                // Apply the dataFilter if provided
                if (!previous && isSuccess && s.dataFilter) {
                  response = s.dataFilter(response, s.dataType);
                }

                previous = current;
                current = dataTypes.shift();

                if (current) {
                  // There's only work to do if current dataType is non-auto
                  if (current === '*') {
                    current = previous;

                    // Convert response if prev dataType is non-auto and differs from current
                  } else if (previous !== '*' && previous !== current) {
                    // Seek a direct converter
                    conv =
                      converters[previous + ' ' + current] ||
                      converters['* ' + current];

                    // If none found, seek a pair
                    if (!conv) {
                      for (conv2 in converters) {
                        // If conv2 outputs current
                        temporary = conv2.split(' ');
                        if (temporary[1] === current) {
                          // If prev can be converted to accepted input
                          conv =
                            converters[previous + ' ' + temporary[0]] ||
                            converters['* ' + temporary[0]];
                          if (conv) {
                            // Condense equivalence converters
                            if (conv === true) {
                              conv = converters[conv2];

                              // Otherwise, insert the intermediate dataType
                            } else if (converters[conv2] !== true) {
                              current = temporary[0];
                              dataTypes.unshift(temporary[1]);
                            }
                            break;
                          }
                        }
                      }
                    }

                    // Apply converter (if not an equivalence)
                    if (conv !== true) {
                      // Unless errors are allowed to bubble, catch and return them
                      if (conv && s.throws) {
                        response = conv(response);
                      } else {
                        try {
                          response = conv(response);
                        } catch (error) {
                          return {
                            state: 'parsererror',
                            error: conv
                              ? error
                              : 'No conversion from ' + previous + ' to ' + current,
                          };
                        }
                      }
                    }
                  }
                }
              }

              return { state: 'success', data: response };
            }

            indexQuery.extend({
              // Counter for holding the number of active queries
              active: 0,

              // Last-Modified header cache for next request
              lastModified: {},
              etag: {},

              ajaxSettings: {
                url: location.href,
                type: 'GET',
                isLocal: rlocalProtocol.test(location.protocol),
                global: true,
                processData: true,
                async: true,
                contentType: 'application/x-www-form-urlencoded; charset=UTF-8',

                /*
		timeout: 0,
		data: null,
		dataType: null,
		username: null,
		password: null,
		cache: null,
		throws: false,
		traditional: false,
		headers: {},
		*/

                accepts: {
                  '*': allTypes,
                  text: 'text/plain',
                  html: 'text/html',
                  xml: 'application/xml, text/xml',
                  json: 'application/json, text/javascript',
                },

                contents: {
                  xml: /\bxml\b/,
                  html: /\bhtml/,
                  json: /\bjson\b/,
                },

                responseFields: {
                  xml: 'responseXML',
                  text: 'responseText',
                  json: 'responseJSON',
                },

                // Data converters
                // Keys separate source (or catchall "*") and destination types with a single space
                converters: {
                  // Convert anything to text
                  '* text': String,

                  // Text to html (true = no transformation)
                  'text html': true,

                  // Evaluate text as a json expression
                  'text json': JSON.parse,

                  // Parse text as xml
                  'text xml': indexQuery.parseXML,
                },

                // For options that shouldn't be deep extended:
                // you can add your own custom options here if
                // and when you create one that shouldn't be
                // deep extended (see ajaxExtend)
                flatOptions: {
                  url: true,
                  context: true,
                },
              },

              // Creates a full fledged settings object into target
              // with both ajaxSettings and settings fields.
              // If target is omitted, writes into ajaxSettings.
              ajaxSetup: function (target, settings) {
                return settings
                  ? // Building a settings object
                    ajaxExtend(
                      ajaxExtend(target, indexQuery.ajaxSettings),
                      settings,
                    )
                  : // Extending ajaxSettings
                    ajaxExtend(indexQuery.ajaxSettings, target);
              },

              ajaxPrefilter: addToPrefiltersOrTransports(prefilters),
              ajaxTransport: addToPrefiltersOrTransports(transports),

              // Main method
              ajax: function (url, options) {
                // If url is an object, simulate pre-1.5 signature
                if (typeof url === 'object') {
                  options = url;
                  url = undefined;
                }

                // Force options to be an object
                options = options || {};

                var transport,
                  // URL without anti-cache param
                  cacheURL,
                  // Response headers
                  responseHeadersString,
                  responseHeaders,
                  // timeout handle
                  timeoutTimer,
                  // Url cleanup var
                  urlAnchor,
                  // Request state (becomes false upon send and true upon completion)
                  completed,
                  // To know if global events are to be dispatched
                  fireGlobals,
                  // Loop variable
                  index,
                  // uncached part of the url
                  uncached,
                  // Create the final options object
                  s = indexQuery.ajaxSetup({}, options),
                  // Callbacks context
                  callbackContext = s.context || s,
                  // Context for global events is callbackContext if it is a DOM node or jQuery collection
                  globalEventContext =
                    s.context &&
                    (callbackContext.nodeType || callbackContext.jquery)
                      ? indexQuery(callbackContext)
                      : indexQuery.event,
                  // Deferreds
                  deferred = indexQuery.Deferred(),
                  completeDeferred = indexQuery.Callbacks('once memory'),
                  // Status-dependent callbacks
                  statusCode = s.statusCode || {},
                  // Headers (they are sent all at once)
                  requestHeaders = {},
                  requestHeadersNames = {},
                  // Default abort message
                  stringAbort = 'canceled',
                  // Fake xhr
                  jqXHR = {
                    readyState: 0,

                    // Builds headers hashtable if needed
                    getResponseHeader: function (key) {
                      var match;
                      if (completed) {
                        if (!responseHeaders) {
                          responseHeaders = {};
                          while (
                            (match = rheaders.exec(responseHeadersString))
                          ) {
                            responseHeaders[match[1].toLowerCase() + ' '] = (
                              responseHeaders[match[1].toLowerCase() + ' '] ||
                              []
                            ).concat(match[2]);
                          }
                        }
                        match = responseHeaders[key.toLowerCase() + ' '];
                      }
                      return match == undefined ? null : match.join(', ');
                    },

                    // Raw string
                    getAllResponseHeaders: function () {
                      return completed ? responseHeadersString : null;
                    },

                    // Caches the header
                    setRequestHeader: function (name, value) {
                      if (completed == undefined) {
                        name = requestHeadersNames[name.toLowerCase()] =
                          requestHeadersNames[name.toLowerCase()] || name;
                        requestHeaders[name] = value;
                      }
                      return this;
                    },

                    // Overrides response content-type header
                    overrideMimeType: function (type) {
                      if (completed == undefined) {
                        s.mimeType = type;
                      }
                      return this;
                    },

                    // Status-dependent callbacks
                    statusCode: function (map) {
                      var code;
                      if (map) {
                        if (completed) {
                          // Execute the appropriate callbacks
                          jqXHR.always(map[jqXHR.status]);
                        } else {
                          // Lazy-add the new callbacks in a way that preserves old ones
                          for (code in map) {
                            statusCode[code] = [statusCode[code], map[code]];
                          }
                        }
                      }
                      return this;
                    },

                    // Cancel the request
                    abort: function (statusText) {
                      var finalText = statusText || stringAbort;
                      if (transport) {
                        transport.abort(finalText);
                      }
                      done(0, finalText);
                      return this;
                    },
                  };

                // Attach deferreds
                deferred.promise(jqXHR);

                // Add protocol if not provided (prefilters might expect it)
                // Handle falsy url in the settings object (trac-10093: consistency with old signature)
                // We also use the url parameter if available
                s.url = ((url || s.url || location.href) + '').replace(
                  rprotocol,
                  location.protocol + '//',
                );

                // Alias method option to type as per ticket trac-12004
                s.type = options.method || options.type || s.method || s.type;

                // Extract dataTypes list
                s.dataTypes = (s.dataType || '*')
                  .toLowerCase()
                  .match(rnothtmlwhite) || [''];

                // A cross-domain request is in order when the origin doesn't match the current origin.
                if (s.crossDomain == undefined) {
                  urlAnchor = document.createElement('a');

                  // Support: IE <=8 - 11, Edge 12 - 15
                  // IE throws exception on accessing the href property if url is malformed,
                  // e.g. http://example.com:80x/
                  try {
                    urlAnchor.href = s.url;

                    // Support: IE <=8 - 11 only
                    // Anchor's host property isn't correctly set when s.url is relative
                    urlAnchor.href = urlAnchor.href;
                    s.crossDomain =
                      originAnchor.protocol + '//' + originAnchor.host !==
                      urlAnchor.protocol + '//' + urlAnchor.host;
                  } catch {
                    // If there is an error parsing the URL, assume it is crossDomain,
                    // it can be rejected by the transport if it is invalid
                    s.crossDomain = true;
                  }
                }

                // Convert data if not already a string
                if (s.data && s.processData && typeof s.data !== 'string') {
                  s.data = indexQuery.param(s.data, s.traditional);
                }

                // Apply prefilters
                inspectPrefiltersOrTransports(prefilters, s, options, jqXHR);

                // If request was aborted inside a prefilter, stop there
                if (completed) {
                  return jqXHR;
                }

                // We can fire global events as of now if asked to
                // Don't fire events if jQuery.event is undefined in an AMD-usage scenario (trac-15118)
                fireGlobals = indexQuery.event && s.global;

                // Watch for a new set of requests
                if (fireGlobals && indexQuery.active++ === 0) {
                  indexQuery.event.trigger('ajaxStart');
                }

                // Uppercase the type
                s.type = s.type.toUpperCase();

                // Determine if request has content
                s.hasContent = !rnoContent.test(s.type);

                // Save the URL in case we're toying with the If-Modified-Since
                // and/or If-None-Match header later on
                // Remove hash to simplify url manipulation
                cacheURL = s.url.replace(rhash, '');

                // More options handling for requests with no content
                if (!s.hasContent) {
                  // Remember the hash so we can put it back
                  uncached = s.url.slice(cacheURL.length);

                  // If data is available and should be processed, append data to url
                  if (s.data && (s.processData || typeof s.data === 'string')) {
                    cacheURL += (rquery.test(cacheURL) ? '&' : '?') + s.data;

                    // trac-9682: remove data so that it's not used in an eventual retry
                    delete s.data;
                  }

                  // Add or update anti-cache param if needed
                  if (s.cache === false) {
                    cacheURL = cacheURL.replace(rantiCache, '$1');
                    uncached =
                      (rquery.test(cacheURL) ? '&' : '?') +
                      '_=' +
                      nonce.guid++ +
                      uncached;
                  }

                  // Put hash and anti-cache on the URL that will be requested (gh-1732)
                  s.url = cacheURL + uncached;

                  // Change '%20' to '+' if this is encoded form body content (gh-2658)
                } else if (
                  s.data &&
                  s.processData &&
                  (s.contentType || '').indexOf(
                    'application/x-www-form-urlencoded',
                  ) === 0
                ) {
                  s.data = s.data.replaceAll(r20, '+');
                }

                // Set the If-Modified-Since and/or If-None-Match header, if in ifModified mode.
                if (s.ifModified) {
                  if (indexQuery.lastModified[cacheURL]) {
                    jqXHR.setRequestHeader(
                      'If-Modified-Since',
                      indexQuery.lastModified[cacheURL],
                    );
                  }
                  if (indexQuery.etag[cacheURL]) {
                    jqXHR.setRequestHeader(
                      'If-None-Match',
                      indexQuery.etag[cacheURL],
                    );
                  }
                }

                // Set the correct header, if data is being sent
                if (
                  (s.data && s.hasContent && s.contentType !== false) ||
                  options.contentType
                ) {
                  jqXHR.setRequestHeader('Content-Type', s.contentType);
                }

                // Set the Accepts header for the server, depending on the dataType
                jqXHR.setRequestHeader(
                  'Accept',
                  s.dataTypes[0] && s.accepts[s.dataTypes[0]]
                    ? s.accepts[s.dataTypes[0]] +
                        (s.dataTypes[0] === '*'
                          ? ''
                          : ', ' + allTypes + '; q=0.01')
                    : s.accepts['*'],
                );

                // Check for headers option
                for (index in s.headers) {
                  jqXHR.setRequestHeader(index, s.headers[index]);
                }

                // Allow custom headers/mimetypes and early abort
                if (
                  s.beforeSend &&
                  (s.beforeSend.call(callbackContext, jqXHR, s) === false ||
                    completed)
                ) {
                  // Abort if not done already and return
                  return jqXHR.abort();
                }

                // Aborting is no longer a cancellation
                stringAbort = 'abort';

                // Install callbacks on deferreds
                completeDeferred.add(s.complete);
                jqXHR.done(s.success);
                jqXHR.fail(s.error);

                // Get transport
                transport = inspectPrefiltersOrTransports(
                  transports,
                  s,
                  options,
                  jqXHR,
                );

                // If no transport, we auto-abort
                if (transport) {
                  jqXHR.readyState = 1;

                  // Send global event
                  if (fireGlobals) {
                    globalEventContext.trigger('ajaxSend', [jqXHR, s]);
                  }

                  // If request was aborted inside ajaxSend, stop there
                  if (completed) {
                    return jqXHR;
                  }

                  // Timeout
                  if (s.async && s.timeout > 0) {
                    timeoutTimer = window.setTimeout(function () {
                      jqXHR.abort('timeout');
                    }, s.timeout);
                  }

                  try {
                    completed = false;
                    transport.send(requestHeaders, done);
                  } catch (error) {
                    // Rethrow post-completion exceptions
                    if (completed) {
                      throw error;
                    }

                    // Propagate others as results
                    done(-1, error);
                  }
                } else {
                  done(-1, 'No Transport');
                }

                // Callback for when everything is done
                function done(status, nativeStatusText, responses, headers) {
                  var isSuccess,
                    success,
                    error,
                    response,
                    modified,
                    statusText = nativeStatusText;

                  // Ignore repeat invocations
                  if (completed) {
                    return;
                  }

                  completed = true;

                  // Clear timeout if it exists
                  if (timeoutTimer) {
                    window.clearTimeout(timeoutTimer);
                  }

                  // Dereference transport for early garbage collection
                  // (no matter how long the jqXHR object will be used)
                  transport = undefined;

                  // Cache response headers
                  responseHeadersString = headers || '';

                  // Set readyState
                  jqXHR.readyState = status > 0 ? 4 : 0;

                  // Determine if successful
                  isSuccess = (status >= 200 && status < 300) || status === 304;

                  // Get response data
                  if (responses) {
                    response = ajaxHandleResponses(s, jqXHR, responses);
                  }

                  // Use a noop converter for missing script but not if jsonp
                  if (
                    !isSuccess &&
                    indexQuery.inArray('script', s.dataTypes) > -1 &&
                    indexQuery.inArray('json', s.dataTypes) < 0
                  ) {
                    s.converters['text script'] = function () {};
                  }

                  // Convert no matter what (that way responseXXX fields are always set)
                  response = ajaxConvert(s, response, jqXHR, isSuccess);

                  // If successful, handle type chaining
                  if (isSuccess) {
                    // Set the If-Modified-Since and/or If-None-Match header, if in ifModified mode.
                    if (s.ifModified) {
                      modified = jqXHR.getResponseHeader('Last-Modified');
                      if (modified) {
                        indexQuery.lastModified[cacheURL] = modified;
                      }
                      modified = jqXHR.getResponseHeader('etag');
                      if (modified) {
                        indexQuery.etag[cacheURL] = modified;
                      }
                    }

                    // if no content
                    if (status === 204 || s.type === 'HEAD') {
                      statusText = 'nocontent';

                      // if not modified
                    } else if (status === 304) {
                      statusText = 'notmodified';

                      // If we have data, let's convert it
                    } else {
                      statusText = response.state;
                      success = response.data;
                      error = response.error;
                      isSuccess = !error;
                    }
                  } else {
                    // Extract error from statusText and normalize for non-aborts
                    error = statusText;
                    if (status || !statusText) {
                      statusText = 'error';
                      if (status < 0) {
                        status = 0;
                      }
                    }
                  }

                  // Set data for the fake xhr object
                  jqXHR.status = status;
                  jqXHR.statusText = (nativeStatusText || statusText) + '';

                  // Success/Error
                  if (isSuccess) {
                    deferred.resolveWith(callbackContext, [
                      success,
                      statusText,
                      jqXHR,
                    ]);
                  } else {
                    deferred.rejectWith(callbackContext, [
                      jqXHR,
                      statusText,
                      error,
                    ]);
                  }

                  // Status-dependent callbacks
                  jqXHR.statusCode(statusCode);
                  statusCode = undefined;

                  if (fireGlobals) {
                    globalEventContext.trigger(
                      isSuccess ? 'ajaxSuccess' : 'ajaxError',
                      [jqXHR, s, isSuccess ? success : error],
                    );
                  }

                  // Complete
                  completeDeferred.fireWith(callbackContext, [
                    jqXHR,
                    statusText,
                  ]);

                  if (fireGlobals) {
                    globalEventContext.trigger('ajaxComplete', [jqXHR, s]);

                    // Handle the global AJAX counter
                    if (!--indexQuery.active) {
                      indexQuery.event.trigger('ajaxStop');
                    }
                  }
                }

                return jqXHR;
              },

              getJSON: function (url, data, callback) {
                return indexQuery.get(url, data, callback, 'json');
              },

              getScript: function (url, callback) {
                return indexQuery.get(url, undefined, callback, 'script');
              },
            });

            indexQuery.each(['get', 'post'], function (_index, method) {
              indexQuery[method] = function (url, data, callback, type) {
                // Shift arguments if data argument was omitted
                if (isFunction(data)) {
                  type = type || callback;
                  callback = data;
                  data = undefined;
                }

                // The url can be an options object (which then must have .url)
                return indexQuery.ajax(
                  indexQuery.extend(
                    {
                      url: url,
                      type: method,
                      dataType: type,
                      data: data,
                      success: callback,
                    },
                    indexQuery.isPlainObject(url) && url,
                  ),
                );
              };
            });

            indexQuery.ajaxPrefilter(function (s) {
              var index;
              for (index in s.headers) {
                if (index.toLowerCase() === 'content-type') {
                  s.contentType = s.headers[index] || '';
                }
              }
            });

            indexQuery._evalUrl = function (url, options, document_) {
              return indexQuery.ajax({
                url: url,

                // Make this explicit, since user can override this through ajaxSetup (trac-11264)
                type: 'GET',
                dataType: 'script',
                cache: true,
                async: false,
                global: false,

                // Only evaluate the response if it is successful (gh-4126)
                // dataFilter is not invoked for failure responses, so using it instead
                // of the default converter is kludgy but it works.
                converters: {
                  'text script': function () {},
                },
                dataFilter: function (response) {
                  indexQuery.globalEval(response, options, document_);
                },
              });
            };

            indexQuery.fn.extend({
              wrapAll: function (html) {
                var wrap;

                if (this[0]) {
                  if (isFunction(html)) {
                    html = html.call(this[0]);
                  }

                  // The elements to wrap the target around
                  wrap = indexQuery(html, this[0].ownerDocument).eq(0).clone(true);

                  if (this[0].parentNode) {
                    wrap.insertBefore(this[0]);
                  }

                  wrap
                    .map(function () {
                      var element = this;

                      while (element.firstElementChild) {
                        element = element.firstElementChild;
                      }

                      return element;
                    })
                    .append(this);
                }

                return this;
              },

              wrapInner: function (html) {
                if (isFunction(html)) {
                  return this.each(function (index) {
                    indexQuery(this).wrapInner(html.call(this, index));
                  });
                }

                return this.each(function () {
                  var self = indexQuery(this),
                    contents = self.contents();

                  if (contents.length > 0) {
                    contents.wrapAll(html);
                  } else {
                    self.append(html);
                  }
                });
              },

              wrap: function (html) {
                var htmlIsFunction = isFunction(html);

                return this.each(function (index) {
                  indexQuery(this).wrapAll(
                    htmlIsFunction ? html.call(this, index) : html,
                  );
                });
              },

              unwrap: function (selector) {
                this.parent(selector)
                  .not('body')
                  .each(function () {
                    indexQuery(this).replaceWith(this.childNodes);
                  });
                return this;
              },
            });

            indexQuery.expr.pseudos.hidden = function (element) {
              return !indexQuery.expr.pseudos.visible(element);
            };
            indexQuery.expr.pseudos.visible = function (element) {
              return !!(
                element.offsetWidth ||
                element.offsetHeight ||
                element.getClientRects().length > 0
              );
            };

            indexQuery.ajaxSettings.xhr = function () {
              try {
                return new window.XMLHttpRequest();
              } catch {}
            };

            var xhrSuccessStatus = {
                // File protocol always yields status code 0, assume 200
                0: 200,

                // Support: IE <=9 only
                // trac-1450: sometimes IE returns 1223 when it should be 204
                1223: 204,
              },
              xhrSupported = indexQuery.ajaxSettings.xhr();

            support.cors = !!xhrSupported && 'withCredentials' in xhrSupported;
            support.ajax = xhrSupported = !!xhrSupported;

            indexQuery.ajaxTransport(function (options) {
              var callback, errorCallback;

              // Cross domain only allowed if supported through XMLHttpRequest
              if (support.cors || (xhrSupported && !options.crossDomain)) {
                return {
                  send: function (headers, complete) {
                    var index,
                      xhr = options.xhr();

                    xhr.open(
                      options.type,
                      options.url,
                      options.async,
                      options.username,
                      options.password,
                    );

                    // Apply custom fields if provided
                    if (options.xhrFields) {
                      for (index in options.xhrFields) {
                        xhr[index] = options.xhrFields[index];
                      }
                    }

                    // Override mime type if needed
                    if (options.mimeType && xhr.overrideMimeType) {
                      xhr.overrideMimeType(options.mimeType);
                    }

                    // X-Requested-With header
                    // For cross-domain requests, seeing as conditions for a preflight are
                    // akin to a jigsaw puzzle, we simply never set it to be sure.
                    // (it can always be set on a per-request basis or even using ajaxSetup)
                    // For same-domain requests, won't change header if already provided.
                    if (!options.crossDomain && !headers['X-Requested-With']) {
                      headers['X-Requested-With'] = 'XMLHttpRequest';
                    }

                    // Set headers
                    for (index in headers) {
                      xhr.setRequestHeader(index, headers[index]);
                    }

                    // Callback
                    callback = function (type) {
                      return function () {
                        if (callback) {
                          callback =
                            errorCallback =
                            xhr.onload =
                            xhr.onerror =
                            xhr.onabort =
                            xhr.ontimeout =
                            xhr.onreadystatechange =
                              null;

                          if (type === 'abort') {
                            xhr.abort();
                          } else if (type === 'error') {
                            // Support: IE <=9 only
                            // On a manual native abort, IE9 throws
                            // errors on any property access that is not readyState
                            if (typeof xhr.status === 'number') {
                              complete(
                                // File: protocol always yields status 0; see trac-8605, trac-14207
                                xhr.status,
                                xhr.statusText,
                              );
                            } else {
                              complete(0, 'error');
                            }
                          } else {
                            complete(
                              xhrSuccessStatus[xhr.status] || xhr.status,
                              xhr.statusText,

                              // Support: IE <=9 only
                              // IE9 has no XHR2 but throws on binary (trac-11426)
                              // For XHR2 non-text, let the caller handle it (gh-2498)
                              (xhr.responseType || 'text') !== 'text' ||
                                typeof xhr.responseText !== 'string'
                                ? { binary: xhr.response }
                                : { text: xhr.responseText },
                              xhr.getAllResponseHeaders(),
                            );
                          }
                        }
                      };
                    };

                    // Listen to events
                    xhr.addEventListener('load', callback());
                    errorCallback =
                      xhr.onerror =
                      xhr.ontimeout =
                        callback('error');

                    // Support: IE 9 only
                    // Use onreadystatechange to replace onabort
                    // to handle uncaught aborts
                    if (xhr.onabort === undefined) {
                      xhr.addEventListener('readystatechange', function () {
                        // Check readyState before timeout as it changes
                        if (xhr.readyState === 4) {
                          // Allow onerror to be called first,
                          // but that will not handle a native abort
                          // Also, save errorCallback to a variable
                          // as xhr.onerror cannot be accessed
                          window.setTimeout(function () {
                            if (callback) {
                              errorCallback();
                            }
                          });
                        }
                      });
                    } else {
                      xhr.addEventListener('abort', errorCallback);
                    }

                    // Create the abort callback
                    callback = callback('abort');

                    try {
                      // Do send the request (this may raise an exception)
                      xhr.send((options.hasContent && options.data) || null);
                    } catch (error) {
                      // trac-14683: Only rethrow if this hasn't been notified as an error yet
                      if (callback) {
                        throw error;
                      }
                    }
                  },

                  abort: function () {
                    if (callback) {
                      callback();
                    }
                  },
                };
              }
            });

            // Prevent auto-execution of scripts when no explicit dataType was provided (See gh-2432)
            indexQuery.ajaxPrefilter(function (s) {
              if (s.crossDomain) {
                s.contents.script = false;
              }
            });

            // Install script dataType
            indexQuery.ajaxSetup({
              accepts: {
                script:
                  'text/javascript, application/javascript, ' +
                  'application/ecmascript, application/x-ecmascript',
              },
              contents: {
                script: /\b(?:java|ecma)script\b/,
              },
              converters: {
                'text script': function (text) {
                  indexQuery.globalEval(text);
                  return text;
                },
              },
            });

            // Handle cache's special case and crossDomain
            indexQuery.ajaxPrefilter('script', function (s) {
              if (s.cache === undefined) {
                s.cache = false;
              }
              if (s.crossDomain) {
                s.type = 'GET';
              }
            });

            // Bind script tag hack transport
            indexQuery.ajaxTransport('script', function (s) {
              // This transport only deals with cross domain or forced-by-attrs requests
              if (s.crossDomain || s.scriptAttrs) {
                var script, callback;
                return {
                  send: function (_, complete) {
                    script = indexQuery('<script>')
                      .attr(s.scriptAttrs || {})
                      .prop({ charset: s.scriptCharset, src: s.url })
                      .on(
                        'load error',
                        (callback = function (event) {
                          script.remove();
                          callback = null;
                          if (event) {
                            complete(
                              event.type === 'error' ? 404 : 200,
                              event.type,
                            );
                          }
                        }),
                      );

                    // Use native DOM manipulation to avoid our domManip AJAX trickery
                    document.head.append(script[0]);
                  },
                  abort: function () {
                    if (callback) {
                      callback();
                    }
                  },
                };
              }
            });

            var oldCallbacks = [],
              rjsonp = /(=)\?(?=&|$)|\?\?/;

            // Default jsonp settings
            indexQuery.ajaxSetup({
              jsonp: 'callback',
              jsonpCallback: function () {
                var callback =
                  oldCallbacks.pop() || indexQuery.expando + '_' + nonce.guid++;
                this[callback] = true;
                return callback;
              },
            });

            // Detect, normalize options and install callbacks for jsonp requests
            indexQuery.ajaxPrefilter(
              'json jsonp',
              function (s, originalSettings, jqXHR) {
                var callbackName,
                  overwritten,
                  responseContainer,
                  jsonProperty =
                    s.jsonp !== false &&
                    (rjsonp.test(s.url)
                      ? 'url'
                      : typeof s.data === 'string' &&
                        (s.contentType || '').indexOf(
                          'application/x-www-form-urlencoded',
                        ) === 0 &&
                        rjsonp.test(s.data) &&
                        'data');

                // Handle iff the expected data type is "jsonp" or we have a parameter to set
                if (jsonProperty || s.dataTypes[0] === 'jsonp') {
                  // Get callback name, remembering preexisting value associated with it
                  callbackName = s.jsonpCallback = isFunction(s.jsonpCallback)
                    ? s.jsonpCallback()
                    : s.jsonpCallback;

                  // Insert callback into url or form data
                  if (jsonProperty) {
                    s[jsonProperty] = s[jsonProperty].replace(
                      rjsonp,
                      '$1' + callbackName,
                    );
                  } else if (s.jsonp !== false) {
                    s.url +=
                      (rquery.test(s.url) ? '&' : '?') +
                      s.jsonp +
                      '=' +
                      callbackName;
                  }

                  // Use data converter to retrieve json after script execution
                  s.converters['script json'] = function () {
                    if (!responseContainer) {
                      indexQuery.error(callbackName + ' was not called');
                    }
                    return responseContainer[0];
                  };

                  // Force json dataType
                  s.dataTypes[0] = 'json';

                  // Install callback
                  overwritten = window[callbackName];
                  window[callbackName] = function () {
                    responseContainer = arguments;
                  };

                  // Clean-up function (fires after converters)
                  jqXHR.always(function () {
                    // If previous value didn't exist - remove it
                    if (overwritten === undefined) {
                      indexQuery(window).removeProp(callbackName);

                      // Otherwise restore preexisting value
                    } else {
                      window[callbackName] = overwritten;
                    }

                    // Save back as free
                    if (s[callbackName]) {
                      // Make sure that re-using the options doesn't screw things around
                      s.jsonpCallback = originalSettings.jsonpCallback;

                      // Save the callback name for future use
                      oldCallbacks.push(callbackName);
                    }

                    // Call if it was a function and we have a response
                    if (responseContainer && isFunction(overwritten)) {
                      overwritten(responseContainer[0]);
                    }

                    responseContainer = overwritten = undefined;
                  });

                  // Delegate to script
                  return 'script';
                }
              },
            );

            // Support: Safari 8 only
            // In Safari 8 documents created via document.implementation.createHTMLDocument
            // collapse sibling forms: the second one becomes a child of the first one.
            // Because of that, this security measure has to be disabled in Safari 8.
            // https://bugs.webkit.org/show_bug.cgi?id=137337
            support.createHTMLDocument = (function () {
              var body = document.implementation.createHTMLDocument('').body;
              body.innerHTML = '<form></form><form></form>';
              return body.childNodes.length === 2;
            })();

            // Argument "data" should be string of html
            // context (optional): If specified, the fragment will be created in this context,
            // defaults to document
            // keepScripts (optional): If true, will include scripts passed in the html string
            indexQuery.parseHTML = function (data, context, keepScripts) {
              if (typeof data !== 'string') {
                return [];
              }
              if (typeof context === 'boolean') {
                keepScripts = context;
                context = false;
              }

              var base, parsed, scripts;

              if (!context) {
                // Stop scripts or inline event handlers from being executed immediately
                // by using document.implementation
                if (support.createHTMLDocument) {
                  context = document.implementation.createHTMLDocument('');

                  // Set the base href for the created document
                  // so any parsed elements with URLs
                  // are based on the document's URL (gh-2965)
                  base = context.createElement('base');
                  base.href = document.location.href;
                  context.head.append(base);
                } else {
                  context = document;
                }
              }

              parsed = rsingleTag.exec(data);
              scripts = !keepScripts && [];

              // Single tag
              if (parsed) {
                return [context.createElement(parsed[1])];
              }

              parsed = buildFragment([data], context, scripts);

              if (scripts && scripts.length > 0) {
                indexQuery(scripts).remove();
              }

              return indexQuery.merge([], parsed.childNodes);
            };

            /**
             * Load a url into a page
             */
            indexQuery.fn.load = function (url, parameters, callback) {
              var selector,
                type,
                response,
                self = this,
                off = url.indexOf(' ');

              if (off > -1) {
                selector = stripAndCollapse(url.slice(off));
                url = url.slice(0, off);
              }

              // If it's a function
              if (isFunction(parameters)) {
                // We assume that it's the callback
                callback = parameters;
                parameters = undefined;

                // Otherwise, build a param string
              } else if (parameters && typeof parameters === 'object') {
                type = 'POST';
              }

              // If we have elements to modify, make the request
              if (self.length > 0) {
                indexQuery
                  .ajax({
                    url: url,

                    // If "type" variable is undefined, then "GET" method will be used.
                    // Make value of this field explicit since
                    // user can override it through ajaxSetup method
                    type: type || 'GET',
                    dataType: 'html',
                    data: parameters,
                  })
                  .done(function (responseText) {
                    // Save response for use in complete callback
                    response = arguments;

                    self.html(
                      selector
                        ? // If a selector was specified, locate the right elements in a dummy div
                          // Exclude scripts to avoid IE 'Permission Denied' errors
                          indexQuery('<div>')
                            .append(indexQuery.parseHTML(responseText))
                            .find(selector)
                        : // Otherwise use the full result
                          responseText,
                    );

                    // If the request succeeds, this function gets "data", "status", "jqXHR"
                    // but they are ignored because response was set above.
                    // If it fails, this function gets "jqXHR", "status", "error"
                  })
                  .always(
                    callback &&
                      function (jqXHR, status) {
                        self.each(function () {
                          callback.apply(
                            this,
                            response || [jqXHR.responseText, status, jqXHR],
                          );
                        });
                      },
                  );
              }

              return this;
            };

            indexQuery.expr.pseudos.animated = function (element) {
              return indexQuery.grep(indexQuery.timers, function (function_) {
                return element === function_.elem;
              }).length;
            };

            indexQuery.offset = {
              setOffset: function (element, options, index) {
                var currentPosition,
                  currentLeft,
                  currentCSTop,
                  currentTop,
                  currentOffset,
                  currentCSLeft,
                  calculatePosition,
                  position = indexQuery.css(element, 'position'),
                  currentElement = indexQuery(element),
                  properties = {};

                // Set position first, in-case top/left are set even on static elem
                if (position === 'static') {
                  element.style.position = 'relative';
                }

                currentOffset = currentElement.offset();
                currentCSTop = indexQuery.css(element, 'top');
                currentCSLeft = indexQuery.css(element, 'left');
                calculatePosition =
                  (position === 'absolute' || position === 'fixed') &&
                  (currentCSTop + currentCSLeft).includes('auto');

                // Need to be able to calculate position if either
                // top or left is auto and position is either absolute or fixed
                if (calculatePosition) {
                  currentPosition = currentElement.position();
                  currentTop = currentPosition.top;
                  currentLeft = currentPosition.left;
                } else {
                  currentTop = Number.parseFloat(currentCSTop) || 0;
                  currentLeft = Number.parseFloat(currentCSLeft) || 0;
                }

                if (isFunction(options)) {
                  // Use jQuery.extend here to allow modification of coordinates argument (gh-1848)
                  options = options.call(element, index, indexQuery.extend({}, currentOffset));
                }

                if (options.top != undefined) {
                  properties.top = options.top - currentOffset.top + currentTop;
                }
                if (options.left != undefined) {
                  properties.left = options.left - currentOffset.left + currentLeft;
                }

                if ('using' in options) {
                  options.using.call(element, properties);
                } else {
                  currentElement.css(properties);
                }
              },
            };

            indexQuery.fn.extend({
              // offset() relates an element's border box to the document origin
              offset: function (options) {
                // Preserve chaining for setter
                if (arguments.length > 0) {
                  return options === undefined
                    ? this
                    : this.each(function (index) {
                        indexQuery.offset.setOffset(this, options, index);
                      });
                }

                var rect,
                  win,
                  element = this[0];

                if (!element) {
                  return;
                }

                // Return zeros for disconnected and hidden (display: none) elements (gh-2310)
                // Support: IE <=11 only
                // Running getBoundingClientRect on a
                // disconnected node in IE throws an error
                if (element.getClientRects().length === 0) {
                  return { top: 0, left: 0 };
                }

                // Get document-relative position by adding viewport scroll to viewport-relative gBCR
                rect = element.getBoundingClientRect();
                win = element.ownerDocument.defaultView;
                return {
                  top: rect.top + win.pageYOffset,
                  left: rect.left + win.pageXOffset,
                };
              },

              // position() relates an element's margin box to its offset parent's padding box
              // This corresponds to the behavior of CSS absolute positioning
              position: function () {
                if (!this[0]) {
                  return;
                }

                var offsetParent,
                  offset,
                  document_,
                  element = this[0],
                  parentOffset = { top: 0, left: 0 };

                // position:fixed elements are offset from the viewport, which itself always has zero offset
                if (indexQuery.css(element, 'position') === 'fixed') {
                  // Assume position:fixed implies availability of getBoundingClientRect
                  offset = element.getBoundingClientRect();
                } else {
                  offset = this.offset();

                  // Account for the *real* offset parent, which can be the document or its root element
                  // when a statically positioned element is identified
                  document_ = element.ownerDocument;
                  offsetParent = element.offsetParent || document_.documentElement;
                  while (
                    offsetParent &&
                    (offsetParent === document_.body ||
                      offsetParent === document_.documentElement) &&
                    indexQuery.css(offsetParent, 'position') === 'static'
                  ) {
                    offsetParent = offsetParent.parentNode;
                  }
                  if (
                    offsetParent &&
                    offsetParent !== element &&
                    offsetParent.nodeType === 1
                  ) {
                    // Incorporate borders into its offset, since they are outside its content origin
                    parentOffset = indexQuery(offsetParent).offset();
                    parentOffset.top += indexQuery.css(
                      offsetParent,
                      'borderTopWidth',
                      true,
                    );
                    parentOffset.left += indexQuery.css(
                      offsetParent,
                      'borderLeftWidth',
                      true,
                    );
                  }
                }

                // Subtract parent offsets and element margins
                return {
                  top:
                    offset.top -
                    parentOffset.top -
                    indexQuery.css(element, 'marginTop', true),
                  left:
                    offset.left -
                    parentOffset.left -
                    indexQuery.css(element, 'marginLeft', true),
                };
              },

              // This method will return documentElement in the following cases:
              // 1) For the element inside the iframe without offsetParent, this method will return
              //    documentElement of the parent window
              // 2) For the hidden or detached element
              // 3) For body or html element, i.e. in case of the html node - it will return itself
              //
              // but those exceptions were never presented as a real life use-cases
              // and might be considered as more preferable results.
              //
              // This logic, however, is not guaranteed and can change at any point in the future
              offsetParent: function () {
                return this.map(function () {
                  var offsetParent = this.offsetParent;

                  while (
                    offsetParent &&
                    indexQuery.css(offsetParent, 'position') === 'static'
                  ) {
                    offsetParent = offsetParent.offsetParent;
                  }

                  return offsetParent || documentElement;
                });
              },
            });

            // Create scrollLeft and scrollTop methods
            indexQuery.each(
              { scrollLeft: 'pageXOffset', scrollTop: 'pageYOffset' },
              function (method, property) {
                var top = 'pageYOffset' === property;

                indexQuery.fn[method] = function (value) {
                  return access(
                    this,
                    function (element, method, value_) {
                      // Coalesce documents and windows
                      var win;
                      if (isWindow(element)) {
                        win = element;
                      } else if (element.nodeType === 9) {
                        win = element.defaultView;
                      }

                      if (value_ === undefined) {
                        return win ? win[property] : element[method];
                      }

                      if (win) {
                        win.scrollTo(
                          top ? win.pageXOffset : value_,
                          top ? value_ : win.pageYOffset,
                        );
                      } else {
                        element[method] = value_;
                      }
                    },
                    method,
                    value,
                    arguments.length,
                  );
                };
              },
            );

            // Support: Safari <=7 - 9.1, Chrome <=37 - 49
            // Add the top/left cssHooks using jQuery.fn.position
            // Webkit bug: https://bugs.webkit.org/show_bug.cgi?id=29084
            // Blink bug: https://bugs.chromium.org/p/chromium/issues/detail?id=589347
            // getComputedStyle returns percent when specified for top/left/bottom/right;
            // rather than make the css module depend on the offset module, just check for it here
            indexQuery.each(['top', 'left'], function (_index, property) {
              indexQuery.cssHooks[property] = addGetHookIf(
                support.pixelPosition,
                function (element, computed) {
                  if (computed) {
                    computed = currentCS(element, property);

                    // If curCSS returns percentage, fallback to offset
                    return rnumnonpx.test(computed)
                      ? indexQuery(element).position()[property] + 'px'
                      : computed;
                  }
                },
              );
            });

            // Create innerHeight, innerWidth, height, width, outerHeight and outerWidth methods
            indexQuery.each(
              { Height: 'height', Width: 'width' },
              function (name, type) {
                indexQuery.each(
                  {
                    padding: 'inner' + name,
                    content: type,
                    '': 'outer' + name,
                  },
                  function (defaultExtra, functionName) {
                    // Margin is only for outerHeight, outerWidth
                    indexQuery.fn[functionName] = function (margin, value) {
                      var chainable =
                          arguments.length &&
                          (defaultExtra || typeof margin !== 'boolean'),
                        extra =
                          defaultExtra ||
                          (margin === true || value === true
                            ? 'margin'
                            : 'border');

                      return access(
                        this,
                        function (element, type, value) {
                          var document_;

                          if (isWindow(element)) {
                            // $( window ).outerWidth/Height return w/h including scrollbars (gh-1729)
                            return functionName.indexOf('outer') === 0
                              ? element['inner' + name]
                              : element.document.documentElement['client' + name];
                          }

                          // Get document width or height
                          if (element.nodeType === 9) {
                            document_ = element.documentElement;

                            // Either scroll[Width/Height] or offset[Width/Height] or client[Width/Height],
                            // whichever is greatest
                            return Math.max(
                              element.body['scroll' + name],
                              document_['scroll' + name],
                              element.body['offset' + name],
                              document_['offset' + name],
                              document_['client' + name],
                            );
                          }

                          return value === undefined
                            ? // Get width or height on the element, requesting but not forcing parseFloat
                              indexQuery.css(element, type, extra)
                            : // Set width or height on the element
                              indexQuery.style(element, type, value, extra);
                        },
                        type,
                        chainable ? margin : undefined,
                        chainable,
                      );
                    };
                  },
                );
              },
            );

            indexQuery.each(
              [
                'ajaxStart',
                'ajaxStop',
                'ajaxComplete',
                'ajaxError',
                'ajaxSuccess',
                'ajaxSend',
              ],
              function (_index, type) {
                indexQuery.fn[type] = function (function_) {
                  return this.on(type, function_);
                };
              },
            );

            indexQuery.fn.extend({
              bind: function (types, data, function_) {
                return this.on(types, null, data, function_);
              },
              unbind: function (types, function_) {
                return this.off(types, null, function_);
              },

              delegate: function (selector, types, data, function_) {
                return this.on(types, selector, data, function_);
              },
              undelegate: function (selector, types, function_) {
                // ( namespace ) or ( selector, types [, fn] )
                return arguments.length === 1
                  ? this.off(selector, '**')
                  : this.off(types, selector || '**', function_);
              },

              hover: function (functionOver, functionOut) {
                return this.on('mouseenter', functionOver).on(
                  'mouseleave',
                  functionOut || functionOver,
                );
              },
            });

            indexQuery.each(
              (
                'blur focus focusin focusout resize scroll click dblclick ' +
                'mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave ' +
                'change select submit keydown keypress keyup contextmenu'
              ).split(' '),
              function (_index, name) {
                // Handle event binding
                indexQuery.fn[name] = function (data, function_) {
                  return arguments.length > 0
                    ? this.on(name, null, data, function_)
                    : this.trigger(name);
                };
              },
            );

            // Support: Android <=4.0 only
            // Make sure we trim BOM and NBSP
            // Require that the "whitespace run" starts from a non-whitespace
            // to avoid O(N^2) behavior when the engine would try matching "\s+$" at each space position.
            var rtrim = /^[\s\uFEFF\u00A0]+|([^\s\uFEFF\u00A0])[\s\uFEFF\u00A0]+$/g;

            // Bind a function to a context, optionally partially applying any
            // arguments.
            // jQuery.proxy is deprecated to promote standards (specifically Function#bind)
            // However, it is not slated for removal any time soon
            indexQuery.proxy = function (function_, context) {
              var temporary, arguments_, proxy;

              if (typeof context === 'string') {
                temporary = function_[context];
                context = function_;
                function_ = temporary;
              }

              // Quick check to determine if target is callable, in the spec
              // this throws a TypeError, but we will just return undefined.
              if (!isFunction(function_)) {
                return;
              }

              // Simulated bind
              arguments_ = slice.call(arguments, 2);
              proxy = function () {
                return function_.apply(
                  context || this,
                  arguments_.concat(slice.call(arguments)),
                );
              };

              // Set the guid of unique handler to the same of original handler, so it can be removed
              proxy.guid = function_.guid = function_.guid || indexQuery.guid++;

              return proxy;
            };

            indexQuery.holdReady = function (hold) {
              if (hold) {
                indexQuery.readyWait++;
              } else {
                indexQuery.ready(true);
              }
            };
            indexQuery.isArray = Array.isArray;
            indexQuery.parseJSON = JSON.parse;
            indexQuery.nodeName = nodeName;
            indexQuery.isFunction = isFunction;
            indexQuery.isWindow = isWindow;
            indexQuery.camelCase = camelCase;
            indexQuery.type = toType;

            indexQuery.now = Date.now;

            indexQuery.isNumeric = function (object) {
              // As of jQuery 3.0, isNumeric is limited to
              // strings and numbers (primitives or objects)
              // that can be coerced to finite numbers (gh-2662)
              var type = indexQuery.type(object);
              return (
                (type === 'number' || type === 'string') &&
                // parseFloat NaNs numeric-cast false positives ("")
                // ...but misinterprets leading-number strings, particularly hex literals ("0x...")
                // subtraction forces infinities to NaN
                !isNaN(object - Number.parseFloat(object))
              );
            };

            indexQuery.trim = function (text) {
              return text == undefined ? '' : (text + '').replaceAll(rtrim, '$1');
            };

            // Register as a named AMD module, since jQuery can be concatenated with other
            // files that may use define, but not via a proper concatenation script that
            // understands anonymous AMD modules. A named AMD is safest and most robust
            // way to register. Lowercase jquery is used because AMD module names are
            // derived from file names, and jQuery is normally delivered in a lowercase
            // file name. Do this after creating the global so that if an AMD module wants
            // to call noConflict to hide this version of jQuery, it will work.

            // Note that for maximum portability, libraries that are not jQuery should
            // declare themselves as anonymous modules, and avoid setting a global if an
            // AMD loader is present. jQuery is a special case. For more information, see
            // https://github.com/jrburke/requirejs/wiki/Updating-existing-libraries#wiki-anon

            if (typeof define === 'function' && define.amd) {
              define('jquery', [], function () {
                return indexQuery;
              });
            }

            var // Map over jQuery in case of overwrite
              _indexQuery = window.jQuery,
              // Map over the $ in case of overwrite
              _$ = window.$;

            indexQuery.noConflict = function (deep) {
              if (window.$ === indexQuery) {
                window.$ = _$;
              }

              if (deep && window.jQuery === indexQuery) {
                window.jQuery = _indexQuery;
              }

              return indexQuery;
            };

            // Expose jQuery and $ identifiers, even in AMD
            // (trac-7102#comment:10, https://github.com/jquery/jquery/pull/557)
            // and CommonJS for browser emulators (trac-13566)
            if (noGlobal === undefined) {
              window.jQuery = window.$ = indexQuery;
            }

            return indexQuery;
          },
        );
      },
      {},
    ],
    2: [
      function (require, module, exports) {
         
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
      },
      { './getTerms': 4, jquery: 1 },
    ],
    3: [
      function (require, module, exports) {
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
      },
      { jquery: 1 },
    ],
    4: [
      function (require, module, exports) {
         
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
      },
      { './deleteTerm': 3, jquery: 1 },
    ],
    5: [
      function (require, module, exports) {
         
        const $ = require('jquery');

        const getTerms = require('./getTerms');
        const { handleAddTerm } = require('./addTerm');

        // jQuery 3+
        $(function () {
          getTerms();
          handleAddTerm();
        });
      },
      { './addTerm': 2, './getTerms': 4, jquery: 1 },
    ],
  },
  {},
  [5],
);
