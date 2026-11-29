class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let left = 0;
        let best = 0;
        for (let i = 1; i < prices.length; i++) {
            best = Math.max(best, prices[i] - prices[left]);
            if(prices[i] < prices[left]) left = i;
            console.log(left)
        }
        return best;
    }
}
