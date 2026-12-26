export {}

// L - 207


function canFinish(numCourses: number, prerequisites: number[][]): boolean {
    // create map for preq list 
    // course,preq[course]
    const preReqMap = new Map<number,number[]>()
    // initiating for all courses with empty prereq
    for(let i=0;i<numCourses;i++){
        preReqMap.set(i,[])
    }
    // filling with pre req
    for(let [u,v] of prerequisites){
        preReqMap.get(u)!.push(v)
    }

    // visited set for dfs
    const visited = new Set<number>()

    function dfs(course:number){
        // if in visited (loop detected)
        if(visited.has(course)){
            return false
        }
        // if this course has no prequisite 
        if(preReqMap.get(course)!.length ==0){
            return true
        }

        // add to visited
        visited.add(course)

        // perform dfs for this course preq
        for(let preReqCourse of preReqMap.get(course)!){
            // if loop return false immediately
            if(!dfs(preReqCourse)) return false
        }

        // unvisit it
        visited.delete(course)
        // mark its preq empty as now we know that this course can be done
        preReqMap.set(course,[])
        return true
    }

    // since its a directed graph 
    // we have to check for all node (dfs)
    // if any fails return false 
    for(let i = 0;i<numCourses;i++){
        if(!dfs(i)) return false
    }

    return true
};

