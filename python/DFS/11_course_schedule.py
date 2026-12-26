class Solution:
    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:
        # Adjacency list: course -> list of prerequisite courses
        pre_map: list[list[int]] = [[] for _ in range(numCourses)]
        for course, pre in prerequisites:
            pre_map[course].append(pre)

        visiting: set[int] = set()  # Active DFS recursion path

        def dfs(course: int) -> bool:
            if course in visiting:
                return False  # Cycle detected
            if not pre_map[course]:
                return True   # No prereqs left (already verified safe)

            visiting.add(course)
            for pre in pre_map[course]:
                if not dfs(pre):
                    return False
            visiting.remove(course)

            # Memoize as safe so future lookups return True in O(1)
            pre_map[course] = []
            return True

        # short circuit - if one false then return false
        # like arr.every in js
        return all(dfs(c) for c in range(numCourses))