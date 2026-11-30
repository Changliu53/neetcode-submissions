/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode {
        if (!head) return head;
        let curr = head;
        let result = new ListNode(curr.val);
        while (curr.next != null) {
            curr = curr.next;
            result = new ListNode(curr.val, result);
        }
        console.log(result)
        return result;
    }
}
