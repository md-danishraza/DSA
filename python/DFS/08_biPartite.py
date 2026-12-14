from collections import deque
class Solution:
    def isBipartite(self, graph: list[list[int]]) -> bool:
        n = len(graph)
        
        # odd = -1, even = 1 , also used as visited
        odd = [0] * n
        
        def bfs(i):
            # if visited return
            if odd[i]:
                return True
            
            q = deque([i])
            # even for 0th node
            odd[i] = 1
            while q:
                node = q.popleft()
                # visit all neighbor and mark them in opposite set
                for nei in graph[node]:
                    # if found in same set return false , not bipartite
                    if odd[nei] == odd[i]:
                        return False
                    # if not visited then only visit it
                    if not odd[i]:
                        q.append(nei)
                        odd[nei] = odd[i] * -1
                    
            return True
            
        # since undirected graph and may be unconnected
        # run bfs on each node
        
        for i in range(n):
            # if fails any bfs = not bipartite
            if not bfs(i):
                return False
            
        return True 
            

        