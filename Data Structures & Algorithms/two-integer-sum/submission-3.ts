class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let obj = {};
        for (let i = 0; i < nums.length; i++) {
            if (Object.hasOwn(obj, target - nums[i])) {
                return [obj[target - nums[i]], i];
            }
            obj[nums[i]] = i;
        }
    }
}
