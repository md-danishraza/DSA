export {}

// l - 841
// tc=sc= On
function canVisitAllRooms(rooms: number[][]): boolean {
    if(!rooms.length) return false
    const visited:boolean[] = Array(rooms.length).fill(false)
    let count = 0
    let stack:number[] = []

    // start with first room
    visited[0] = true
    count += 1
    stack.push(0)

    while(stack.length){
        // get current room
        let room = stack.pop()!

        // get keys from this room
        for(let key of rooms[room]){
            // if not visited
            if(!visited[key]){
                stack.push(key)
                visited[key] = true
                 // increase count
                count += 1
            }
        }
       
    }

    return count === rooms.length;
}