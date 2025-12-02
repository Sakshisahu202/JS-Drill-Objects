var _ = require('underscore');
const testObject = { name: 'Bruce Wayne', age: 36, location: 'Gotham' }; // use this object to test your functions

const pair = _.pairs(testObject ,function(obj) {
    // Convert an object into a list of [key, value] pairs.
    // http://underscorejs.org/#pairs
    return obj;
});
console.log(pair);