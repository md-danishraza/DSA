from typing import Optional

class ListNode:
    def __init__(self,val=None,next = None):
        self.val = val
        self.next = next 

# tc = n * logk where k is len of lists (halves in each round) and for each round
# we visit and relink node only once
# tc = k/2 , new list stores upto this no. of heads only
class Solution:
    def mergeKLists(self, lists: list[Optional[ListNode]]) -> Optional[ListNode]:
        # if nothing to split return 
        if not lists:
            return None
        
        while len(lists) > 1:
            # sort 2 lists at a time
            merged = []
            
            for i in range(0,len(lists),2):
                l1 = lists[i]
                l2 = lists[i + 1] if i + 1 < len(lists) else None
                # merge sort
                merged.append(self._merge_two(l1,2))
            
            # update original lists (half each time)
            lists = merged
        
        # at the end only single node will be there 
        return lists[0]
                
                
    def _merge_two(
        self, l1: Optional[ListNode], l2: Optional[ListNode]
    ) -> Optional[ListNode]:
        dummy = tail = ListNode()

        while l1 and l2:
            if l1.val < l2.val:
                tail.next, l1 = l1, l1.next
            else:
                tail.next, l2 = l2, l2.next
            tail = tail.next

        tail.next = l1 or l2
        return dummy.next
        pass