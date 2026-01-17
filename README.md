# Ladybug Clock Puzzle

A collection of simulations to solve the "Ladybug on a Clock" probability puzzle.

## The Puzzle

> **Credit:** inspired by a [3blue1brown Instagram reel](https://www.instagram.com/3blue1brown/).

> A ladybug lands on the 12 of a clock. Every second she moves randomly to a neighboring number (clockwise or counter-clockwise). If we color each number she touches red, and the last number to get colored in a run is 3, and in another run the last is 1...
> **What is the probability that the very last number to get colored is the 6?**

**Mathematical Answer:** 1/11 (approx 0.0909)

## Contents

### 1. Python Simulation

A standalone script to verify the probability using Monte Carlo simulation.

- **File:** `ladybug.py`
- **Usage:**
  ```bash
  python ladybug.py [num_simulations]
  ```

### 2. Interactive Web App

A Next.js application with a "Chronos" aesthetic to visualize the simulation and run large batches.

- **Directory:** `laybug-clock-puzzle/`
- **Stack:** Next.js 15, React, TailwindCSS, Framer Motion.
- **Usage:**
  ```bash
  cd laybug-clock-puzzle
  pnpm install
  pnpm dev
  ```

## Probability Explanation

For a simple random walk on a cycle of size $N$ starting at vertex $k$, the probability that any specific vertex $v$ ($v \neq k$) is the last visited vertex is uniform: $1/(N-1)$.
With $N=12$ numbers on the clock, and the ladybug starting at 12, there are 11 other numbers. Thus, the probability for any specific number (like 6) to be the last one visited is **1/11**.

## Credits

- **Concept:** [3blue1brown](https://www.instagram.com/3blue1brown/)
- **Built by:** [Khalil Abdalmageed Khalil](https://linkedin.com/in/kamkm-gamer/) ([GitHub](https://github.com/kamkmgamer/))
