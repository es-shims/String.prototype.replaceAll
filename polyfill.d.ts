import implementation = require('./implementation');

/**
 * Gets the most compliant `String.prototype.replaceAll` implementation to use.
 */
declare function getPolyfill(): typeof implementation;

export = getPolyfill;
