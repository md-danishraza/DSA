export {}

function minSubArrayLen(target: number, nums: number[]): number {
    // sliding window approach
    let MinLen:number = Infinity;
    let currSum:number = 0;


    let left:number = 0

    for(let right=0;right<nums.length;right++){
        currSum += nums[right]
        
        while(currSum>=target){
            let newLen:number = right-left+1
            MinLen = Math.min(MinLen,newLen)
            currSum -= nums[left]
            left += 1
        }

        
    }

    return MinLen==Infinity ? 0 : MinLen;
};

