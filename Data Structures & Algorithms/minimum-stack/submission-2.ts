class MinStack {
   stack: number[];
   minStack: number[];
    constructor() {
        this.stack = [];
        this.minStack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.stack.push(val); 
        if (this.minStack.length === 0 || this.minStack[this.minStack.length - 1] >= val)  {
            this.minStack.push(val);      
        }
    }

    /**
     * @return {void}
     */
    pop(): void {
        if (this.minStack[this.minStack.length - 1] === this.stack[this.stack.length - 1]) this.minStack.pop();
        this.stack.pop();
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.minStack[this.minStack.length - 1];
    }
}
