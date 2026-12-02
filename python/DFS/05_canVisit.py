# l - 841


def canVisit(rooms:list[int])->bool:
    if not rooms:
        return False
    # initial values 
    visited = set([0])
    stack = [0]
    
    while stack:
        curKey = stack.pop()
        
        for key in rooms[curKey]:
            if key not in visited:
                visited.add(key)
                stack.append(key)
                
    return len(visited) == len(rooms)
                
            
print(canVisit([[1,3],[3,0,1],[2],[0]]))
print(canVisit([[1],[2],[3],[]]))