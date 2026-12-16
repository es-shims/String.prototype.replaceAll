import implementation = require('./implementation');
import getPolyfill = require('./polyfill');
import shim = require('./shim');

/**
 * Replaces every occurrence of `searchValue` in `string`.
 *
 * @param string - The string to search in.
 * @param searchValue - A string, or a global regular expression, to search for.
 * @param replaceValue - A string containing the text to replace each match with, or a function that returns it.
 * @returns A new string with every match replaced.
 */
declare function replaceAll(
	string: string,
	searchValue: string | RegExp,
	replaceValue: string | ((substring: string, ...args: any[]) => string),
): string;

declare namespace replaceAll {
	export {
		getPolyfill,
		implementation,
		shim,
	};
}

export = replaceAll;
