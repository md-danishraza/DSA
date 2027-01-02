export {}

// l - 1135
function minimumCost(n: number, connections: number[][]): number {
    // single node only
    if (n === 1) return 0;
    // if it has diconnected vertex 
    if (connections.length < n - 1) return -1;

    // sort edges by weight (greedy)
    connections.sort((a, b) => a[2] - b[2]);

    // Union-Find (1-indexed)
    const parent = Array.from({ length: n + 1 }, (_, i) => i);
    // Rank DSU
    const rank = new Array<number>(n + 1).fill(0);

    // find the root Node (group/component) (entry gate)
    function find(x: number): number {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]); // Path compression
        }
        return parent[x];
    }

    function union(a: number, b: number): boolean {
        const rootA = find(a);
        const rootB = find(b);
        // Already connected (would form a cycle)
        if (rootA === rootB) return false; 
        
        // place shorter tree below larger tree 
        if (rank[rootA] < rank[rootB]) {
            parent[rootA] = rootB;
        } else if (rank[rootA] > rank[rootB]) {
            parent[rootB] = rootA;
        } else {
            // same rank 
            // height of winner node will increase by one as one edge increase
            parent[rootB] = rootA;
            rank[rootA]++;
        }
        return true;
    }

    // Pick cheapest edges that connect two separate components
    let totalCost = 0;
    let edgesUsed = 0;

    for (const [city1, city2, cost] of connections) {
        if (union(city1, city2)) {
            totalCost += cost;
            edgesUsed++;
            if (edgesUsed === n - 1) {
                return totalCost;
            }
        }
    }

    // can't find MST 
    return -1;
}