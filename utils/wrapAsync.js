// // utils/wrapAsync.js
// ye apna college ka hai code 
// module.exports = (fn) => {
//   return (req, res, next) => {
//     fn(req, res, next).catch(next); // only safe if fn is async / returns a Promise
//   };
// };


module.exports = function wrapAsync(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
