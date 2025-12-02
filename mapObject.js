var _ = require('underscore');
const testObject = { name: 'Bruce Wayne', age: 36, location: 'Gotham' }; 

const object = _.mapObject(testObject ,function(val,key) {
    // Like map for arrays, but for objects. Transform the value of each property in turn by passing it to the callback function.
    // http://underscorejs.org/#mapObject
    return key = "sakshi";
});
console.log(object);


/* mapObject_.mapObject(object, iteratee, [context])
Like map, but for objects. Transform the value of each property in turn.

_.mapObject({start: 5, end: 12}, function(val, key) {
  return val + 5;
});
=> {start: 10, end: 17}
*/