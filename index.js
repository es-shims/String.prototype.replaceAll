'use strict';

/** @import replaceAll from '.' */

var callBind = require('call-bind');
var define = require('define-properties');

var implementation = require('./implementation');
var getPolyfill = require('./polyfill');
var shim = require('./shim');

var boundReplaceAll = callBind(implementation);

define(boundReplaceAll, {
	getPolyfill: getPolyfill,
	implementation: implementation,
	shim: shim
});

// eslint-disable-next-line no-extra-parens
module.exports = /** @type {typeof replaceAll} */ (boundReplaceAll);
