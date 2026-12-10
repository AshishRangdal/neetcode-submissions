class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    sortArray(nums) {
        const len=nums.length;
        for(let i=0;i<len-1;i++){
            for(let j=i+1;j<len;j++){
                if(nums[i]>nums[j]){
                    let temp=nums[i];
                    nums[i]=nums[j];
                    nums[j]=temp;
                }
            }
        }
        return nums;
    }
}
