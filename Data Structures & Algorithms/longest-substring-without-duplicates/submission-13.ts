class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        if (s.length === 0) return 0;
        let left = 0;
        let max = 1;
        let map = new Map<string, number>();
        for (let i = 0; i < s.length; i++) {
            if (map.has(s[i]) && map.get(s[i]) >= left) {
               left = map.get(s[i]) + 1;
                map.set(s[i], i);
                continue;
            }
            map.set(s[i], i);
            max = Math.max(max, i - left + 1);
            //console.log(map, max, left)
        }
        return max;
    }
}
