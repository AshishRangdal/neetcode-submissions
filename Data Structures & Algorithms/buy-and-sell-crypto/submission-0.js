class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let ans=0;
        for(let i=0; i<prices.length-1;i++){
            for(let j=i+1; j<prices.length; j++){
                ans = Math.max(ans, prices[j] - prices[i]);
            }
        }
        return ans;
    }
}
