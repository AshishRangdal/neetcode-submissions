class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const len=nums.length;
        for(let it=0;it<len-1;it++){
            const diff = target - nums[it];
            const foundIndex = nums.slice(it+1).indexOf(diff);
            if(foundIndex !== -1){
                return [it,foundIndex + it+1]
            }            
        }
    }
}
