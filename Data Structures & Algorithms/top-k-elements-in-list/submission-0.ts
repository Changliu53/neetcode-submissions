class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const numsMap = new Map<number, number>;
        for (let num of nums) {
            numsMap.set(num, (numsMap.get(num)?? 0) + 1);
        }
        const numsSortedArray = [...numsMap].sort((a, b) => b[1] - a[1]);
        let result = [];
        for (let i = 0; i < k; i++){
            result.push(numsSortedArray[i][0]);
        }
        return result;
    }
}
