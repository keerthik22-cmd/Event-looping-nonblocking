# Event Loop Timers & Non-Blocking I/O in Node.js

## Project Overview
This project demonstrates **Node.js event loop behavior** using different **timer functions**, implements **non-blocking file operations**, and provides a **performance comparison** between blocking and non-blocking approaches.

The goal is to help you understand how Node.js handles asynchronous operations using the **event loop**, **callbacks**, and **I/O mechanisms**.

---

## Key Concepts Covered

### Event Loop & Timer Functions
- `setTimeout()` — Executes a callback after a specified delay.
- `setInterval()` — Repeatedly executes a callback with a fixed delay.
- `setImmediate()` — Executes a callback after the current event loop phase.
- `process.nextTick()` — Executes a callback *before* the next event loop phase begins.

### Blocking vs Non-Blocking I/O
- **Blocking**: The program waits for file operations to complete before moving to the next task.
- **Non-Blocking**: The program continues executing while file operations happen asynchronously in the background.

---
