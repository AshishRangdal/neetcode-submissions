class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums, k) {
        const mp = new Map();

        for (let i = 0; i < nums.length; i++) {
            if (mp.has(nums[i])) {
                const prevIndex = mp.get(nums[i]);

                if (i - prevIndex <= k) {
                    return true;
                }
            }

            mp.set(nums[i], i);
        }

        return false;
    }
}