class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        if (s.length % 2 !== 0) return false;
        const stack: string[] = [];
        const validMap = new Map<string, string>([
            ['(', ')'],
            ['{', '}'],
            ['[', ']'],
        ]);
        for (s of s) {
            if (validMap.has(s)) {
                stack.push(s);
            } else if (validMap.get(stack[stack.length - 1]) === s) {
                stack.pop();
            } else {
                return false;
            }
        }
        return stack.length === 0;
    }
}
