class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        let allProduct = 1;
        let zeroCount = 0;
        let zeroPosition = 0;
        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 0) {
                zeroPosition = i;
                zeroCount++; 
                continue;
            }
            allProduct = allProduct * nums[i];
        }
        let result = [];
        if (zeroCount > 1) return new Array(nums.length).fill(0);
        if (zeroCount === 1) {
            const result = new Array(nums.length).fill(0);
            result[zeroPosition] = allProduct;
            return result;
        }
        for (let i = 0; i < nums.length ; i++) {
            result[i] = allProduct / nums[i];
        }
        return result;
    }
}
