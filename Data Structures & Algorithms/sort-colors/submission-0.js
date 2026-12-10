class Solution {
    /**
     * @param {number[]} nums
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    sortColors(nums) {
        let zeros=0,ones=0,twos=0;
        for(let it of nums){
            if(it===0){
                zeros++;
            }else if(it===1){
                ones++;
            }else{
                twos++;
            }
        }
        for(let it=0;it<nums.length;it++){
            if(zeros){
                nums[it]=0;
                zeros--;
            }else if(ones){
                nums[it]=1;
                ones--;
            }else{
                nums[it]=2;
                twos--;
            }
        }
        return nums;
    }
}
