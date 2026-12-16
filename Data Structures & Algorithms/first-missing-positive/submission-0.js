class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    firstMissingPositive(nums) {
        nums.sort((a, b) => a - b);

        let missing = 1;

        for (let num of nums) {
            if (num === missing) {
                missing++;
            }
        }

        return missing;
    }
}
