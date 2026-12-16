class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let profit = 0;

        for (let it = 1; it < prices.length; it++)
            if (prices[it] > prices[it - 1]) {
                profit += prices[it] - prices[it - 1];
            }
        return profit;
    }
}
