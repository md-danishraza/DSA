

class Solution:
    def minimumCost(self, n: int, connections: list[list[int]]) -> int:
        if n == 1:
            return 0
        if len(connections) < n - 1:
            return -1

        # 1. Sort edges ascending by cost
        connections.sort(key=lambda c: c[2])

        # 2. Simple Union-Find (1-indexed for cities 1..n)
        parent = list(range(n + 1))
        rank = [0] * (n + 1)

        def find(x: int) -> int:
            if parent[x] != x:
                parent[x] = find(parent[x])  # Path compression
            return parent[x]

        def union(a: int, b: int) -> bool:
            root_a, root_b = find(a), find(b)
            if root_a == root_b:
                return False  # Already connected (would form a cycle)

            if rank[root_a] < rank[root_b]:
                parent[root_a] = root_b
            elif rank[root_a] > rank[root_b]:
                parent[root_b] = root_a
            else:
                parent[root_b] = root_a
                rank[root_a] += 1
            return True

        # 3. Pick cheapest edges that connect two separate components
        total_cost = 0
        edges_used = 0

        for city1, city2, cost in connections:
            if union(city1, city2):
                total_cost += cost
                edges_used += 1
                if edges_used == n - 1:
                    return total_cost

        return -1