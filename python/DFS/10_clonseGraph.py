#  l - 133


# Definition for a Node.
class Node:
    def __init__(self, val = 0, neighbors = None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []


from typing import Optional
class Solution:
    def cloneGraph(self, node: Optional['Node']) -> Optional['Node']:
        
        cloneMap = map()
        
        def dfs(node: Optional['Node']):
            if node in cloneMap:
                # if already cloned return new clone
                return cloneMap[node]
            
            # clone current node
            new_node = Node(node.val)
            # add to map
            map[node] = new_node
            
            for nei in node.neighbors:
                new_node.neighbors.append(dfs(nei))
            
            
            return new_node
        

        
        
        return dfs(node) if node else None