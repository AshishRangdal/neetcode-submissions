class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        const mp = new Map();
        const target = Math.floor(nums.length / 3);
        for (let it of nums) {
            mp.set(it, (mp.get(it) || 0) + 1);
        }
        let ans = [...mp.entries()]
            .filter(([key, count]) => count > target)
            .map(([key, count]) => key);
        return ans;
    }
}
