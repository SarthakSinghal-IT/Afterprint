# Afterprint
A single-player darkroom puzzle for **Shades of Grey**. Open index.html with engine.js alongside it. No install, accounts, external assets or internet required.

You are a drop of light-sensitive ink. Reach the square frame with three diamonds. Black and white gates admit only matching ink. Grey accepts either shade. A normal move inverts you. An equals tile holds exposure for one move. Striped spaces are solid. Tap a neighbour or use the arrow keys. Undo reverses collection and exposure too.

## Why monochrome matters
Without the hold tile, board parity would determine your shade. A detour through a hold tile can make the same gate passable on a second approach. The route to a diamond can cut off your return. Undo and hints preserve experimentation.

## Engineering
The level seed reproduces each of twelve plates. A breadth-first search over (column, row, shade, collection mask) explores at most 784 states per candidate and rejects impossible or trivial layouts. The same solver calculates par, finds the next move and detects dead ends. Run node test.js to replay all twelve shortest paths. No persistence between sessions.

## AI use
ChatGPT Codex designed the concept, wrote the game, interface and solver, and ran the automated checks. All shapes use CSS and text.
