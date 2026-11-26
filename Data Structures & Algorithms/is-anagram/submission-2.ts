class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const sArray = [...s];
        const tArray = [...t];
        const sObj = {};
        for (s of sArray) {
            sObj[s] = sObj[s] + 1 || 1;
        }
        for (t of tArray) {
            if (sObj[t]) {
                sObj[t]--;
            } else {
                return false;
            }
        }
        console.log(sObj)
        return Object.values(sObj).every((val) => val === 0);;
    }
}
