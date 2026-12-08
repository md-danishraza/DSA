export {}


function calcEquation(
    equations: string[][],
    values: number[],
    queries: string[][]
): number[] {
    

    // adjacency list = node -> [neighbor,weight(node/neighbor)]
    const graph = new Map<string,[string,number][]>();

    for(let i=0;i<values.length;i++){
        const [a,b] = equations[i]
        const value = values[i]

        // set defaults
        if (!graph.has(a)) graph.set(a, []);
        if (!graph.has(b)) graph.set(b, []);

        // push value 
        graph.get(a)!.push([b, value]);
        graph.get(b)!.push([a, 1.0 / value]);
    }

    // dfs to find path from curr to target by multiplying edge weights
    function dfs(a:string,b:string,visited:Set<string>):number{
        if (!graph.has(a) || !graph.has(b)) return -1.0;
        // a/a = 1
        if (a === b) return 1.0;

        

        for (const [neighbor, weight] of graph.get(a)!) {
            if (visited.has(neighbor)) continue;
            visited.add(a);
            const result = dfs(neighbor, b, visited);
            if (result !== -1.0) {
                return weight * result;
            }
        }

        return -1.0;

    }

    return queries.map(([x, y]) => dfs(x, y, new Set<string>()));
}


console.log(calcEquation([["a","b"],["b","c"],["bc","cd"]],[1.5,2.5,5.0],[["a","c"],["c","b"],["bc","cd"],["cd","bc"]]))