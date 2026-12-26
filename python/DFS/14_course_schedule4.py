#  1462

from collections import defaultdict


class Solution:
    def checkIfPrerequisite(self, numCourses: int, prerequisites: list[list[int]], queries: list[list[int]]) -> list[bool]:
        # create map to store indirect prereq
        adj = defaultdict(list)
        for prereq,course in prerequisites:
            adj[course].append(prereq)
            
        
        def dfs(crs):
            if crs not in prereqMap:
                # crete empty set also used as to check visited
                prereqMap[crs] = set()
                for prereq in adj[crs]:
                    # add all indirect prereq (union of set)
                    prereqMap[crs] = prereqMap[crs] | dfs(prereq)

                 # also add this course as prereq
                prereqMap[crs].add(crs)
            return prereqMap[crs]
        
        # map to store indirect req
        # key:course = value:hashset
        prereqMap = {}
        
        for crs in range(numCourses):
            dfs(crs)
            
        res = []
        for u,v in queries:
            res.append(u in prereqMap[v])
        
        return res