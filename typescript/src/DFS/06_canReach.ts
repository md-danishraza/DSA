export {}

//  l - 1306

function canReach(arr: number[], start: number): boolean {

    function dfs(i:number):boolean{
        // if its out of bounds 
        // or negative (visited)
        if(i<0 || i>=arr.length || arr[i]<0){
            return false
        }
        if(arr[i]==0){
            return true
        }
        // get jump
        const jump = arr[i]
        // mark visited
        arr[i] = -jump

        return dfs(i - jump) || dfs(i + jump)
    }


    return dfs(start)
};