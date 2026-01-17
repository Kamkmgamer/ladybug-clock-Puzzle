/**
 * Simulates the ladybug movement on a clock face (1-12).
 * Returns the last number visited before visiting all numbers.
 */
export function runSimulation(): number {
    let currentPos = 12; // Start at 12
    const visited = new Set<number>([currentPos]);
    let lastVisited = 12;

    while (visited.size < 12) {
        // Move randomly clockwise (1) or counter-clockwise (-1)
        const move = Math.random() < 0.5 ? -1 : 1;

        // Calculate new position using 0-11 math then mapping back to 1-12
        // (current - 1 + move) % 12 handling negative modulo
        let nextIndex = (currentPos - 1 + move) % 12;
        if (nextIndex < 0) nextIndex += 12;
        
        currentPos = nextIndex + 1; // Convert back to 1-12

        if (!visited.has(currentPos)) {
            visited.add(currentPos);
            lastVisited = currentPos;
        }
    }

    return lastVisited;
}

/**
 * Runs a batch of simulations.
 * @param count Number of simulations to run
 * @returns Object mapping each number (1-12) to the count of times it was the last visited
 */
export function runBatchSimulation(count: number): Record<number, number> {
    const results: Record<number, number> = {};
    
    // Initialize map
    for (let i = 1; i <= 12; i++) {
        results[i] = 0;
    }

    for (let i = 0; i < count; i++) {
        const last = runSimulation();
        results[last] = (results[last] || 0) + 1;
    }

    return results;
}
