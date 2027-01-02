import { MinHeapGeneric } from "./MinHeap";

export {}

// [u, v, weight]
type Edge = [number, number, number];
// [totalDist, node]
type HeapEntry = [number, number];

function dijkstra(n: number, edges: Edge[], src: number): number[] {
    // Adjacency list: node -> array of [neighbor, weight]
    const adj: Array<Array<[number, number]>> = Array.from({ length: n }, () => []);
    for (const [u, v, w] of edges) {
        adj[u].push([v, w]);
        adj[v].push([u, w]); // Remove this line for a directed graph
    }

    const dist = new Array<number>(n).fill(Infinity);
    dist[src] = 0;

    // Order heap entries by smallest distance first
    const minHeap = new MinHeapGeneric<HeapEntry>((a, b) => a[0] - b[0]);
    minHeap.push([0, src]);

    while (minHeap.size > 0) {
        const [d, u] = minHeap.pop()!;

        // Skip stale entries pushed before a shorter path to u was found
        if (d > dist[u]) continue;

        for (const [v, w] of adj[u]) {
            const newDist = d + w;
            if (newDist < dist[v]) {
                dist[v] = newDist;
                minHeap.push([newDist, v]);
            }
        }
    }

    return dist;
}


const edges: Edge[] = [
    [0, 1, 4],
    [0, 2, 8],
    [1, 2, 3],
    [1, 4, 6],
    [2, 3, 2],
    [3, 4, 10],
];

console.log(dijkstra(5, edges, 0)); // [0, 4, 7, 9, 10]