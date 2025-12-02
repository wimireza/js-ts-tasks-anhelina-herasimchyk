/**
 * Write a function which finds a maximal common substring of two given strings
 * example
 * str1 = 'xavgabcdefmokd'
 * str2 = 'hkotogabcdefl'
 * answer: 'gabcdef' - a common substring for both strings
 * @param {string} str1
 * @param {string} str2
 * @returns {number}
 */
module.exports.maxCommonSub = function maxCommonSub(str1, str2) {
   let max = '';

  for (let i = 0; i < str1.length; i++) {
    for (let k = i + 1; k <= str1.length; k++) {
      const subString = str1.slice(i, k);
      if (str2.includes(subString) && subString.length > max.length) {
        max = subString;
      }
    }
  }

  return max;
}
//7/7