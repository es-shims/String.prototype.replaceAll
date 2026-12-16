/**
 * An ES2021 spec-compliant `String.prototype.replaceAll` implementation.
 *
 * @param this - The string to search in.
 * @param searchValue - A string, or a global regular expression, to search for.
 * @param replaceValue - A string containing the text to replace each match with, or a function that returns it.
 * @returns A new string with every match replaced.
 */
declare function replaceAll(
	this: string,
	searchValue: string | RegExp,
	replaceValue: string | ((substring: string, ...args: any[]) => string),
): string;

export = replaceAll;
