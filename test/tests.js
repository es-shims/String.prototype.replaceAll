'use strict';

/** @import { Test } from 'tape' */
/** @import replaceAll from '../' */

/** @typedef {(...args: Parameters<typeof replaceAll>) => ReturnType<typeof replaceAll>} ReplaceAll */

var hasSymbols = require('has-symbols')();

// deliberately load-time: es-abstract captures `%Symbol.match%` once, when it is first required, before `es6-shim` runs
var hasSymbolMatch = hasSymbols && typeof Symbol.match === 'symbol' && typeof Symbol.replace === 'symbol';

/** @type {(replaceAll: ReplaceAll, t: Test) => void} */
module.exports = function (replaceAll, t) {
	// t.equal(replaceAll('abcabc', /a/, 'z'), 'abcabc'.replace(/a/, 'z'), 'replaceAll with a non-global regex matches replace with the same args');
	t['throws'](
		function () { replaceAll('abcabc', /a/, 'z'); },
		TypeError,
		'replaceAll with a non-global regex throws'
	);

	t.equal(replaceAll('abcabc', /a/g, 'z'), 'abcabc'.replace(/a/g, 'z'), 'replaceAll with a global regex matches replace with the same args');

	t.equal(replaceAll('abcabc', 'a', 'z'), 'zbczbc', 'replaceAll with a string replaces all');

	t.equal(replaceAll('x', '', '_'), '_x_', 'an empty string to replace, replaces each code unit in a single char string');
	t.equal(replaceAll('xxx', '', '_'), '_x_x_x_', 'an empty string to replace, replaces each code unit in a multi char string');

	t.equal(replaceAll('xxx', /(?:)/g, '_'), '_x_x_x_', 'an empty regex to replace, replaces each code unit');

	t.test('`Symbol.match` decides whether a global regex is required', { skip: !hasSymbolMatch }, function (st) {
		var notRegex = /a/;
		// @ts-expect-error IsRegExp only checks `Symbol.match` for truthiness, so any value may be used to override it
		notRegex[Symbol.match] = false;
		st.equal(
			replaceAll('aba', notRegex, 'x'),
			'xba',
			'a non-global regex with a falsy `Symbol.match` skips the flags check, and its `Symbol.replace` replaces once'
		);

		var nonGlobalRegexLike = /** @type {RegExp} */ (/** @type {unknown} */ ({ flags: 'i', toString: function () { return 'a'; } })); // eslint-disable-line no-extra-parens
		// @ts-expect-error IsRegExp only checks `Symbol.match` for truthiness, so any value may be used to override it
		nonGlobalRegexLike[Symbol.match] = true;
		st['throws'](
			function () { replaceAll('aba', nonGlobalRegexLike, 'x'); },
			TypeError,
			'an object with a truthy `Symbol.match` and no "g" flag throws'
		);

		var flaglessRegexLike = /** @type {RegExp} */ (/** @type {unknown} */ ({ toString: function () { return 'a'; } })); // eslint-disable-line no-extra-parens
		// @ts-expect-error IsRegExp only checks `Symbol.match` for truthiness, so any value may be used to override it
		flaglessRegexLike[Symbol.match] = true;
		st['throws'](
			function () { replaceAll('aba', flaglessRegexLike, 'x'); },
			TypeError,
			'an object with a truthy `Symbol.match` and no "flags" property throws'
		);

		var globalRegexLike = /** @type {RegExp} */ (/** @type {unknown} */ ({ flags: 'g' })); // eslint-disable-line no-extra-parens
		// @ts-expect-error IsRegExp only checks `Symbol.match` for truthiness, so any value may be used to override it
		globalRegexLike[Symbol.match] = true;
		globalRegexLike[Symbol.replace] = function (string, replaceValue) {
			return 'replaced ' + string + ' with ' + replaceValue;
		};
		st.equal(
			replaceAll('aba', globalRegexLike, 'x'),
			'replaced aba with x',
			'an object with a truthy `Symbol.match` and a "g" flag delegates to its `Symbol.replace`'
		);

		st.end();
	});
};
