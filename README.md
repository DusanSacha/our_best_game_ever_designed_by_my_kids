# Best Game Ever

A 2D side-scrolling adventure through seven hand-made levels. Jump over spikes, crawl under beams, fight a spider, ghosts and a gorilla, solve small puzzles, and on the way, cook yourself some Chicken McNuggets.

The game was designed on paper and converted into a desktop-playable game with [Claude Code](https://claude.com/claude-code).

### ▶ [Play it here](https://hilarious-fudge-813310.netlify.app/)

> **Desktop only for now.** The game is played with the keyboard, so it does not work on phones or tablets yet.

---

## Controls

| Key | Action |
| --- | --- |
| ← → | Move |
| ↑ | Jump |
| ↓ | Crouch / climb down a ladder |
| Space | Use the item in your hand (shoot the pistol, swing the sword) |
| Q | Switch to the next item in your inventory |
| 1–9 | Pick an inventory item directly |
| E | Grab / release, use, give, eat |
| Enter | Restart after winning or losing |

Your inventory is shown in the top-left corner. The item with the yellow frame is the one in your hand, and only that item can be used.

## Levels

1. **Meadow.** Jump over spikes, crawl under a spiked beam, and time your run past the snapping jaws. Grab the pistol and climb down the ladder.
2. **Cave.** A giant spider guards the way. Shoot it, then jump up the platforms for the key to the door.
3. **Treasure vault.** Collect three gold bars and two keys. Only one key opens the treasure chest, so pick the right one from your inventory.
4. **Haunted night.** Pull a cord to cover a deep pit, grab a diamond, and find the magic glasses. Without them you can't see the ghosts.
5. **Boulder meadow.** A huge boulder blocks the path; figure out how to move it. Pick up a sword, defeat two ghosts, and cook something at the campfire.
6. **Jungle.** Defeat a stone-throwing gorilla, help an injured puppy, and win a round of *Donner, Wetter, Blitz* against a baby (it actually talks!).
7. **Lava cave.** Four levers, but only one opens the gate. Then run past a stone-throwing bad guy and finish your tomato soup.

When you die, you restart the current level with the items you had when you entered it.

## Running it locally

You need [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Tech

- [React 18](https://react.dev/) for the page and the win/lose overlays
- HTML5 Canvas for all game graphics, drawn in code with no image files
- [Vite](https://vite.dev/) for development and building
- The browser's built-in speech synthesis for the baby's voice

## Project structure

```
src/
├── levels.js   # Level definitions: positions of obstacles, enemies, items, hints
├── Game.jsx    # Game loop, physics, collisions, input, inventory, game rules
├── draw.js     # All canvas drawing: backgrounds, characters, obstacles, HUD
├── App.jsx     # Page layout and control hints
├── main.jsx    # React entry point
└── styles.css
```

### Adding or changing a level

Levels are plain data in [`src/levels.js`](src/levels.js). Each level lists its theme, world width and the objects in it, for example:

```js
{
  id: 8,
  theme: 'meadow',          // 'meadow', 'cave', 'vault', 'night', 'jungle'
  worldW: 2000,             // level length in pixels
  startX: 60,
  spikes: [{ x: 400, width: 80, height: 32 }],
  beams: [],
  crushers: [],
  platforms: [],
  pickups: [{ id: 'diamond', x: 900, y: 300, message: 'Shiny!' }],
  door: { x: 1850, width: 60, height: 110 },
  hints: [{ text: 'Hello!', x: 200, y: 250 }],
}
```

Ladders and doors lead to the next level automatically. The last level in the list ends the game.

## Roadmap

- Level 8
- Mobile support (touch controls and a screen-fitting layout)
