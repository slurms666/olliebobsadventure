Build a small web-based retro platformer using Phaser 3 and TypeScript.

Project goal:
Create a single-level playable browser game that can be deployed to a website. Keep the scope small and polished.

Core gameplay:

* Title screen shown first when the game loads
* Use the intro/title image from assets/ui/ as the title screen
* Press a key or click to start
* One playable side-scrolling level
* Player can move left and right and jump
* Player collects coins
* Player can kill enemies by jumping on them
* Touching an enemy from the side or below causes player death or level reset
* Reach the end of the level to win
* Show a simple HUD with at least coin count
* Allow restart after death or win

Asset usage:

* Use the custom main character from assets/player/
* Use common sense to choose the most cohesive and best-looking assets from the assets library
* Prioritize visual consistency over using many assets
* Choose one main environment/tileset family
* Choose one matching background family
* Choose one or two enemy types only
* Ignore assets that clash in style, scale, or quality
* Use cleaned game-ready assets, not source pack folders, if both exist

Code requirements:

* Use Phaser 3 with TypeScript
* Use a simple, readable project structure
* Create separate scenes for Boot/Preload, Title, Game, and Win/Game Over if needed
* Keep logic modular but not overengineered
* Add comments where helpful
* Make it easy to swap assets later
* Use placeholder collision/platform setup if needed based on available assets
* If no tilemap exists yet, build the level in code using simple platform placement and asset sprites
## Style target
* \- The game should feel like a Mario-like retro platformer.
* \- Prefer bright, colourful, readable 16-bit-inspired assets.
* \- Prioritize playful arcade readability over realism.
* \- Enemy choices should support classic stomp-based gameplay.
* \- Avoid dark, gritty, overly detailed, or stylistically inconsistent assets.

Level design:

* One short but complete test level
* Enough platforms to test movement
* Place coins in sensible arcs/lines
* Place a few enemies in fair positions
* Include a visible level endpoint such as a flag, sign, or goal object

Important:

* Do not expand scope beyond this MVP
* Do not add extra systems unless required for the core loop
* Favour the shortest path to a polished playable build

Before implementation:

1. Inspect the assets folder
2. Decide which assets best fit together visually
3. Briefly document those choices in a markdown file
4. Then build the game around those chosen assets

