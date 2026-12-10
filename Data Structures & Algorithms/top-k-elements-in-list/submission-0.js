class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const mp = new Map();

        for (let it of nums) {
            mp.set(it, (mp.get(it) || 0) + 1);
        }

        const descending = [...mp.entries()]
            .sort((a, b) => b[1] - a[1]);

        return descending.slice(0, k).map(([num, freq]) => num);
    }
}