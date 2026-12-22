class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        const mp = new Map();
        for (let it = 0; it < numbers.length; it++) {
            let diff = target - numbers[it];
            if (mp.has(diff)) {
                return [mp.get(diff), it + 1];
            } else {
                mp.set(numbers[it], it + 1);
            }
        }
        return [];
    }
}
