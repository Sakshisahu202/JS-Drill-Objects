var _ = require('underscore');

const testObject = { name: 'Bruce Wayne', age: 36, location: 'Gotham' }; 

const keys = _.keys(testObject ,function(key) {
    // Retrieve all the names of the object's properties.
    // Return the keys as strings in an array.
    // Based on http://underscorejs.org/#keys
    return key;
});
console.log(keys);//Return the keys as strings in an array.

// keys = _.keys(object) => Retrieve all the names of the object's own enumerable properties.