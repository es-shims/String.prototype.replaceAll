'use strict';

/** @import getPolyfill from './polyfill' */
/** @import replaceAll from './implementation' */

var implementation = require('./implementation');

/** @type {typeof getPolyfill} */
module.exports = function getPolyfill() {
	// lib.es2021 types the native method with overloads that are narrower than its runtime behavior
	// eslint-disable-next-line no-extra-parens
	return /** @type {typeof replaceAll | undefined} */ (String.prototype.replaceAll) || implementation;
};
