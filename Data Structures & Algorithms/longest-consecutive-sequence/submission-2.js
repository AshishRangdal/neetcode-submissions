class Solution {
    longestConsecutive(nums) {

        let set = new Set(nums);
        let maxi = 0;

        for (let num of set) {

            if (!set.has(num - 1)) {

                let count = 1;
                let curr = num;

                while (set.has(curr + 1)) {
                    curr++;
                    count++;
                }

                maxi = Math.max(maxi, count);
            }
        }

        return maxi;
    }
}