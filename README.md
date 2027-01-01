# Wizarding School

Open `index.html` in any browser. There is nothing to install or build.

- `makeLevel()` sets how many answers and cards each level has, and its move limit.
- `sum()` sets which kinds of sums appear in levels 1 to 9, and `hardSum()` does it from level 10.
- `COST` sets the point prices.
- `search()` plays each new level through before you see it, so every level can be won within its move limit.

- `GAMES` holds the classic games: their rules, layout and point prizes.
- `ROOMS` holds the classrooms: the wall, the teacher and the props. `LESSON` sets which game uses which room, and the `body[data-room=...]` styles set its colours.
- `PETS` holds the pets: their art, names and prices.

`manifest.webmanifest`, `sw.js` and the icons let people install the game on their phone and play offline.
- Backup codes depend on the order of `PETS` and `GAMES`. Add new ones at the end, or old codes will stop working.
- `PARTS` holds the choices for the player character, and `student()` draws it. Backup codes also depend on the number and order of those choices, and on there being six games in `GAMES`.
