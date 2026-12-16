class Solution {
    subarraySum(nums, k) {
        let mp = new Map();
        mp.set(0, 1);

        let sum = 0;
        let ans = 0;

        for (let num of nums) {
            sum += num;

            if (mp.has(sum - k)) {
                ans += mp.get(sum - k);
            }

            mp.set(sum, (mp.get(sum) || 0) + 1);
        }

        return ans;
    }
}