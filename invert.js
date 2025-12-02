var _ = require('underscore');

const testObject = { name: 'Bruce Wayne', age: 36, location: 'Gotham' }; // use this object to test your functions

/* STRETCH PROBLEMS */

const invertObj = _.invert(testObject ,function(obj){
    // Returns a copy of the object where the keys have become the values and the values the keys.
    // Assume that all of the object's values will be unique and string serializable.
    // http://underscorejs.org/#invert
    return obj;
});
console.log(invertObj);

