class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        nums.sort((a,b) => a-b);
        for(let it =0; it<nums.length -1; it++){
            if(nums[it] === nums[it+1]) return true;
        }
        return false;
    }
}
