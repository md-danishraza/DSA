
export {}


// L - 994 
// Tc = Sc = M*n
function orangesRotting(grid: number[][]): number {
    const m = grid.length
    const n = grid[0].length

    // find initial level and fresh oranges count
    // array of r,c 
    const queue:[number,number][] = []
    let count:number = 0

    for (let i=0;i<m;i++){
        for(let j=0;j<n;j++){
            // if its empty continue
            if(grid[i][j]==0){
                continue
            }
            // if its a rotten orange add to queue
            if(grid[i][j]==2){
                queue.push([i,j])
            }
            // if its fresh orange increase the count
            if(grid[i][j]==1){
                count += 1
            }
        }
    }

    // do bfs
    let head = 0
    // minimum minutes == shortest path
    let minMint = 0
    while(head < queue.length && count>0){
        
        // get level 
        let level = queue.length - head
        
        // visit neighbors of all oranges in this level
        for(let i=0;i<level;i++){
            // get rotten orange via index in bfs queue
            // ri,rj
            const [ri,rj]:[number,number] = queue[head++]
            const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
            for (const [dr, dc] of dirs) {
                let nr = ri+dr
                let nc = rj+dc
                // if its a fresh orange neighbor mark it rotten
                // and decrease the counter
                if(nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] === 1){
                    grid[nr][nc] = 2
                    count -= 1
                    // push to queue
                    queue.push([nr,nc])
                }
            }
        }

        // increase mint for this level
        minMint += 1
        
    }

    return count==0 ? minMint: -1 

};