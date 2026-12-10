class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */

    merge(left, right) {
        const result = [];
        let i = 0, j = 0;

        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) {
                result.push(left[i]);
                i++;
            } else {
                result.push(right[j]);
                j++;
            }
        }

        return result.concat(left.slice(i), right.slice(j));
    }

    sortArray(nums) {
        if (nums.length <= 1) return nums;

        let mid = Math.floor(nums.length / 2);

        let left = this.sortArray(nums.slice(0, mid));
        let right = this.sortArray(nums.slice(mid));

        return this.merge(left, right);
    }
}