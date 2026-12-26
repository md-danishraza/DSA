export {}

function checkIfPrerequisite(
    numCourses: number,
    prerequisites: number[][],
    queries: number[][]
): boolean[] {
    // Reverse adjacency list: course -> direct prerequisites
    const adj: number[][] = Array.from({ length: numCourses }, () => []);
    for (const [prereq, course] of prerequisites) {
        adj[course].push(prereq);
    }

    // Memo map: course -> set of all direct & indirect prerequisites (plus itself)
    const prereqMap = new Map<number, Set<number>>();

    function dfs(crs: number): Set<number> {
        if (!prereqMap.has(crs)) {
            const prereqs = new Set<number>();

            for (const prereq of adj[crs]) {
                // In-place union (avoids allocating a new Set per edge)
                for (const indirect of dfs(prereq)) {
                    prereqs.add(indirect);
                }
            }

            prereqs.add(crs);
            prereqMap.set(crs, prereqs);
        }

        return prereqMap.get(crs)!;
    }

    for (let crs = 0; crs < numCourses; crs++) {
        dfs(crs);
    }

    // Use `u !== v && prereqMap.get(v)!.has(u)` if self-queries were possible
    return queries.map(([u, v]) => prereqMap.get(v)!.has(u));
}