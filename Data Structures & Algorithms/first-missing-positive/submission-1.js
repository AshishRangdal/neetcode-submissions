class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    firstMissingPositive(nums) {
        const set = new Set(nums);

        let missing = 1;

        while (set.has(missing)) {
            missing++;
        }

        return missing;
    }
}
