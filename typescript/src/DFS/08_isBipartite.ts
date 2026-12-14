export {}

// TC = O(V+E)
// SC = O(V)
// l - 785
function isBipartite(graph: number[][]): boolean {
    const n = graph.length
    const A = new Set<number>()
    const B = new Set<number>()

    for(let i=0;i<n;i++){
        if(!bfs(i)){
            return false
        }
    }

    function bfs(i: number):boolean {
        // Already assigned to a group in an earlier component
        if (A.has(i) || B.has(i)) {
            return true;
        }

        A.add(i)
        const q:number[] = [i]
        let head = 0

        while (head < q.length) {
            const node = q[head++];

            // current node group and the opposite group
            const currSet = A.has(node) ? A : B;
            const oppSet = A.has(node) ? B : A;

            for (const nei of graph[node]) {
                // Conflict-neighbor is already in the same group
                if (currSet.has(nei)) {
                    return false;
                }

                // Unvisited-assign to the opposite group and enqueue
                if (!oppSet.has(nei)) {
                    oppSet.add(nei);
                    q.push(nei);
                }
            }
        }
      return true
    }

    return true

}

