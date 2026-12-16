class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    subarraySum(nums, k) {
        let ans=0, len=nums.length;
        for(let i=0;i<len;i++){
            if(nums[i]===k){
                ans++;
            }
            let temp=nums[i];
            for(let j=i+1;j<len;j++){
                temp+=nums[j];
                if(temp===k){
                    ans++;
                }
            }
        }
        return ans;
    }
}
