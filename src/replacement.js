/**
 * Write a function which for every numbers (negative/positive numbers, zeros) in given array replaces:
 *  one digit numbers with number 1
 *  two digits numbers with number 2
 *  three digits numbers with number 3
 *  the rest numbers with number 4
 * @param {Array<number>} arr
 * @returns {Array<number>}
 */
module.exports.replacement = function replacement(arr) {
   return arr.map(num => {
    const digits = Math.abs(num).toString().length;
    if (digits === 1) return 1;
    if (digits === 2) return 2;
    if (digits === 3) return 3;
    else return 4;
  });
};
//5/5