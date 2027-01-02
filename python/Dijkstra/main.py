# min-heap
import heapq


def dijkstra(n:int,edges:list[tuple[int,int,int]],src:int) -> list[float]:
    # since its a undirected weighted graph
    # creating an adjacency list (0-(n-1))
    adj = [[] for i in range(n)]
    
    # u,v,weight
    for (u,v,w) in edges:
        # fill them
        adj[u].append((v,w))
        adj[v].append((u,w))
        
    
    # initialize queue from src
    prQ = [(0,src)]
    # track cost (infinity initially)
    dist = [float("inf")] * n
    # src to src is 0 cost
    dist[src] = 0
    
    while prQ:
        # get minimal cost,node
        d,n = heapq.heappop(prQ)
        
        # if this node is aready visited with minimal cost 
        # than skip it
        if dist[n]<=d:
            continue
        
        # explore neighbors with current weight (Relaxation in heap)
        for neigh,wei in adj[n]:
            # cost to reach current node + neigh cost
            newCost = d + wei
            # if new cost is less than only update
            if newCost<dist[neigh]:
                dist[neigh] = newCost
                # add to queue
                heapq.heappush(prQ, (newCost, v))
                
    return dist