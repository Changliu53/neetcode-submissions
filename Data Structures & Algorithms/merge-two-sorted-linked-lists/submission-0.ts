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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode {
        if (!list1 && !list2) return null;
        else if (!list1) return list2;
        else if (!list2) return list1;

        let head = new ListNode();
        let curr = head;
        while (list1 && list2) {
            console.log(head);
            if (list1.val < list2.val) {
                curr.next = new ListNode(list1.val, list2);
                curr = curr.next;
                list1 = list1.next;
            } else {
                curr.next = new ListNode(list2.val, list1);
                curr = curr.next;
                list2 = list2.next;
            }
        }
        return head.next;
    }
}
