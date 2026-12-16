import implementation = require('./implementation');

/**
 * Installs `String.prototype.replaceAll` if it is missing or noncompliant, and returns the polyfill implementation.
 */
declare function shimReplaceAll(): typeof implementation;

export = shimReplaceAll;
