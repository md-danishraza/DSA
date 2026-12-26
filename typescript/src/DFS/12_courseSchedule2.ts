export {}


function findOrder(numCourses: number, prerequisites: number[][]): number[] {
    const preReqMap = new Map<number, number[]>();
    for (let i = 0; i < numCourses; i++) {
        preReqMap.set(i, []);
    }
    for (const [course, pre] of prerequisites) {
        preReqMap.get(course)!.push(pre);
    }

    const visiting = new Set<number>();   // Active DFS path (cycle check)
    const completed = new Set<number>();  // Already verified & added to order
    const order: number[] = [];

    function dfs(course: number): boolean {
        if (visiting.has(course)) {
            return false; // Cycle detected
        }
        if (completed.has(course)) {
            return true;  // Already safe and already in `order`
        }

        visiting.add(course);
        for (const preReqCourse of preReqMap.get(course)!) {
            if (!dfs(preReqCourse)) return false;
        }
        visiting.delete(course);

        // Post-order: all prerequisites are now in `order`, safe to add `course`
        completed.add(course);
        order.push(course);
        return true;
    }

    for (let i = 0; i < numCourses; i++) {
        if (!dfs(i)) return [];
    }

    return order;
};