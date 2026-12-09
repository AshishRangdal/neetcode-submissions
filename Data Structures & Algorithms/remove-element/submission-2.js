class Solution {
    removeElement(nums, val) {
        const filtered = nums.filter(num => num !== val);

        for (let i = 0; i < filtered.length; i++) {
            nums[i] = filtered[i];
        }

        return filtered.length;
    }
}