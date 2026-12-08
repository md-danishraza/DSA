from typing import List

class Solution:
    
    def canReach(self,arr:List[int],start:int)->bool:
        
        def dfs(i:int):
            # 1. Bounds and visited check
            if i < 0 or i >= len(arr) or arr[i] < 0:
                return False
                
            # 2. Target found
            if arr[i] == 0:
                return True
                
            jump = arr[i]
            
            # 3. Mark as visited
            arr[i] = -arr[i]
            
            # 4. Explore both directions
            return dfs(i - jump) or dfs(i + jump)
        
        return dfs(start)