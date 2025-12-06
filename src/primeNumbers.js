/**
 * Write a function which returns a function that returns array of prime numbers between two specified numbers (included)
 * @param {number} highestNumber - a highest possible number
 * @returns {function}
 */
module.exports.primeNumbers = function primeNumbers(highestNumber) {
 return function primeNumbers(lowestNumber) {
  let result = [];
  if (lowestNumber > highestNumber) { 
    return result;
  }
  for (let i = Math.max(lowestNumber, 2); i <= highestNumber; i++) {

  let prime = true;
  for (let j = 2; j <= Math.sqrt(i); j++) {

    if (i % j === 0) {
     prime = false;
      break;
 }
 }
  if (prime) result.push(i);
 }
   return result;
    };
};
