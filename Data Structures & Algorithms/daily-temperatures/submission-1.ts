class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const result = new Array(temperatures.length).fill(0);
        const stack: number[] = [temperatures[0]];
        for (let i = 1; i < temperatures.length; i++) {
            if (temperatures[i] > temperatures[i - 1]) {
                let j = i - 1;
                while(stack[stack.length - 1] < temperatures[i]) {
                    while (result[j] !== 0) j--;
                    result[j] = i - j;
                    j--; // this is the play that it goes wrong, for 38 should be 4 (j = 1) but it does j = 2 so it changed "30" instead,
                    stack.pop();
                    //console.log(i, stack, result)
                }
            }
            stack.push(temperatures[i]);
        }
        return result;
    }
}
