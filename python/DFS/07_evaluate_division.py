

import collections
from typing import List

# Tc = O(Q.E)
# SC = O(E)
# l - 399
class Solution:
    def calcEquation(self, equations: List[List[str]], values: List[float], queries: List[List[str]]) -> List[float]:
        # directed graph
        graph = collections.defaultdict(dict)
        # {
        #     a:{b:2}
        #     b:{a:0.5,c:3}
        # }
        
        # same length 
        for (x,y),value in zip(equations,values):
            graph[x][y] = value
            graph[y][x] = 1.0/value
            
            
        res = []
        
        def dfs(x,y,visited):
            # if found x/y
            if(x in graph and y in graph[x]): return graph[x][y]
            
            if(x not in graph and y not in graph): return -1
            
            # find z/y
            for z in graph[x]:
                if z in visited: continue
                visited.add(z)
                
                temp = dfs(z,y,visited)
                
                if(temp != -1): 
                    # x/z * z/y = x/y
                    return graph[x][z] * temp
            
            return -1
                
        
        for x,y in queries:
            res.append(dfs(x,y,set()))
        
        return res
           
            
            
        
        
        
sol = Solution()
print(sol.calcEquation([["a","b"],["b","c"],["bc","cd"]],[1.5,2.5,5.0],[["a","c"],["c","b"],["bc","cd"],["cd","bc"]]))