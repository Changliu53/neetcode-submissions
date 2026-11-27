class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        const arrayS = s.split(" ").join("").replace(/[^a-z0-9]/gi,"").toLowerCase();
        let left = 0;
        let right = arrayS.length - 1;
        while (left < right) {
            if (arrayS[left] !== arrayS[right]){
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}
