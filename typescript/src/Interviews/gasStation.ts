export {}



function canCompleteCircuit(gas: number[], cost: number[]): number {
    let totalSurplus: number = 0; // Tracks if the entire trip is mathematically possible
    let currentTank: number = 0;  // Tracks the tank for the current starting station
    let startStation: number = 0;

    for (let i = 0; i < gas.length; i++) {
        let netGas = gas[i] - cost[i];
        
        totalSurplus += netGas;
        currentTank += netGas;

        // If we run out of gas, this station (and any before it) cannot be the start
        if (currentTank < 0) {
            startStation = i + 1;
            currentTank = 0; // Reset tank for the new starting point
        }
    }

    // If total gas across the whole route was negative, it's impossible
    return totalSurplus < 0 ? -1 : startStation;
};