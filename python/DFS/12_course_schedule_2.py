class Solution:
    def canFinish(self, numCourses: int, prerequisites: list[list[int]]) -> bool:
        # Adjacency list: course -> list of prerequisite courses
        pre_map: list[list[int]] = [[] for _ in range(numCourses)]
        for course, pre in prerequisites:
            pre_map[course].append(pre)

        visiting: set[int] = set()
        # course verified cycle free
        completed: set[int] = set()
        order: list[int] = []

        def dfs(course: int) -> bool:
            # Cycle detected
            if course in visiting:
                return False  
            # already completed and verified
            if course in completed:
                return True   

            visiting.add(course)
            for pre in pre_map[course]:
                if not dfs(pre):
                    return False
            visiting.remove(course)
            # add course
            completed.add(course)
            order.append(course)
            return True

        # short circuit - if one false then return false
        # else return empty list of order 
        return order if all(dfs(c) for c in range(numCourses)) else []