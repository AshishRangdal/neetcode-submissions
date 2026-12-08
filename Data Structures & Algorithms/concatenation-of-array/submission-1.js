class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        const totalLen = nums.length * 2;
        const result=[];
        result.length = totalLen;
        for(let it=0; it<nums.length;it++){
            result[it] = nums[it];
            result[it+nums.length] = nums[it];
        }
        return result;
    }
}
