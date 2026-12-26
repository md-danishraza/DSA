export {}

function eventualSafeNodes(graph: number[][]): number[] {
    const safeNodes = new Set<number>();
    const visited = new Set<number>();

    function dfs(node: number): boolean {
        if (safeNodes.has(node)) {
            return true;
        }
        if (visited.has(node)) {
            return false;
        }

        visited.add(node);

        if (graph[node].length === 0) {
            safeNodes.add(node);
            return true;
        }

        for (const nb of graph[node]) {
            if (!dfs(nb)) {
                return false;
            }
        }

        visited.delete(node);
        safeNodes.add(node); // Memoize non-terminal safe nodes
        return true;
    }

    const result: number[] = [];
    for (let i = 0; i < graph.length; i++) {
        if (dfs(i)) {
            result.push(i);
        }
    }

    return result;
}