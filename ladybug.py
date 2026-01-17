import random
import sys

def simulate_ladybug():
    """
    Simulates the ladybug movement on a clock face (1-12).
    Returns the last number visited.
    """
    # Clock numbers are 1-12.
    # Start at 12.
    current_pos = 12
    visited = {current_pos}
    
    # We need to visit all 12 numbers.
    # We continue until len(visited) == 12.
    # The last one added to 'visited' is the answer.
    
    last_visited = 12 # Just initialization
    
    while len(visited) < 12:
        # Move randomly clockwise or counter-clockwise
        move = random.choice([-1, 1])
        
        # Calculate new position
        # 1-based index arithmetic on mod 12
        # (current - 1 + move) % 12 + 1
        current_pos = (current_pos - 1 + move) % 12 + 1
        
        if current_pos not in visited:
            visited.add(current_pos)
            last_visited = current_pos
            
    return last_visited

def main():
    simulations = 1000000
    if len(sys.argv) > 1:
        try:
            simulations = int(sys.argv[1])
        except ValueError:
            pass
            
    print(f"Running {simulations} simulations...")
    
    last_counts = {i: 0 for i in range(1, 13)}
    
    for _ in range(simulations):
        last = simulate_ladybug()
        last_counts[last] += 1
        
    print("\nResults (Number: Count | Probability):")
    for num in range(1, 13):
        count = last_counts[num]
        prob = count / simulations
        print(f"{num:2d}: {count:6d} | {prob:.4f}")

    target = 6
    print(f"\nProbability that {target} is the last number colored: {last_counts[target]/simulations:.4f}")
    
    # Theoretical check
    # For a random walk on a cycle of size N starting at X, 
    # the probability that any Y != X is the last visited is 1/(N-1).
    # Here N=12, so expected is 1/11.
    expected = 1/11
    print(f"Theoretical probability (1/11): {expected:.4f}")

if __name__ == "__main__":
    main()
