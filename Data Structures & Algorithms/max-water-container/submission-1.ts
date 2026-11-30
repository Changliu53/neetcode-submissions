class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let left = 0;
        let right = heights.length - 1;
        let max = 0;
        while (left < right) {
            let curr = Math.min(heights[left], heights[right]) * (right - left);
            if (curr > max) max = curr;
            if (heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
            console.log(left, right)
        }
        return max;
    }
}
