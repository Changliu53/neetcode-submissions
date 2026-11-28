class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        let result = [];
        for (let i = 0; i < nums.length; i++) {
            let target = -nums[i];
            let map = new Map<number, number>;
            for (let j = i + 1; j < nums.length; j++) {
                map.set(nums[j], j);
            }
            for (let j = i + 1; j < nums.length; j++) {
                if (map.get(target - nums[j]) && map.get(target - nums[j]) != j) {
                    result.push([nums[i], nums[j], target - nums[j]]);
                }
            }
        }
        console.log(result)
        const rSet = new Set<string>;
        for (let r of result) {
            rSet.add(r.sort((a, b) => a - b).join(","));
        }
        return Array.from([...rSet], k => k.split(",").map(Number));
    }
}
