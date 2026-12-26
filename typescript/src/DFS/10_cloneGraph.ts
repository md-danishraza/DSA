export {}


// Definition for _Node.
class _Node {
    val: number
    neighbors: _Node[]

    constructor(val?: number, neighbors?: _Node[]) {
        this.val = (val===undefined ? 0 : val)
        this.neighbors = (neighbors===undefined ? [] : neighbors)
    }
}




function cloneGraph(node: _Node | null): _Node | null {
    if (!node) return null;

    // Maps original node -> cloned node (also serves as the visited set)
    const map = new Map<_Node, _Node>();

    // Clone the starting node and seed the queue
    map.set(node, new _Node(node.val));
    const queue: _Node[] = [node];
    let head = 0; // O(1) dequeue pointer

    while (head < queue.length) {
        const curr = queue[head++];
        const currClone = map.get(curr)!;

        for (const nei of curr.neighbors) {
            if (!map.has(nei)) {
                // First time seeing `nei`: clone it and mark visited before enqueueing
                map.set(nei, new _Node(nei.val));
                queue.push(nei);
            }

            // Connect current node's clone to the neighbor's clone
            currClone.neighbors.push(map.get(nei)!);
        }
    }

    return map.get(node)!;
}