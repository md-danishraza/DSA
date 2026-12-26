
class Solution:
    def eventualSafeNodes(self, graph: list[list[int]]) -> list[int]:
        
        safeNodes = set()
        visited = set()
        def dfs(node):
             # if its a terminal node
            if node in safeNodes:
                return True
            # if its already visited and not in terminal nodes
            # its not a safe node
            if node in visited:
                return False
            
            # mark it visited
            visited.add(node)
            
            # get neihbors
            nei = graph[node]
            # if its a terminal node
            # no nei
            if not nei:
                safeNodes.add(node)
                return True
            
          
            for nb in nei:
                if not dfs(nb):
                    return False
            # unvisit it 
            visited.remove(node)
            safeNodes.add(node)
            # its safe node till now
            return True

        return [i for i in range(len(graph)) if dfs(i)]