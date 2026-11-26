class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const groups = new Map<string, string[]>;
        for (let s of strs) {
            const sSorted = s.split("").sort().join("");
            if (!groups.has(sSorted)) {
                groups.set(sSorted, []);
            }
            groups.get(sSorted).push(s);

        }
        return [...groups.values()];  
    }
}
