# Asset Choices

## Player asset
- `assets/player/character walk.png`
- Chosen because it is the required custom main character, already game-ready as a clear sprite sheet, and visually matches the bright arcade platformer direction.

## Background assets
- `assets/tiles/bg-clouds.png`
- `assets/tiles/bg-mountains.png`
- `assets/tiles/bg-trees.png`
- Chosen because this set is bright, readable, and much closer to the requested 16-bit platformer feel than the darker forest layers. They also work well as simple parallax strips for a first MVP level.

## Terrain and platform assets
- `assets/source_packs/Pixel Adventure/Terrain/Terrain (16x16).png`
- Chosen because its grassy dirt tiles are the most cohesive fit with the player sprite and the target "Mario-like" feel. The existing `assets/tiles/tileset*.png` files lean more cave-like and clash with the brighter playable direction.

## Enemy assets
- `assets/enemies/ground enemies/Mushroom/Mushroom without VFX/Mushroom-Run.png`
- `assets/enemies/flying enemies/Enemy3-Movement-In-Animation/Enemy3-Fly.png`
- `assets/sprites/enemy-death/enemy-death-1.png` through `enemy-death-4.png`
- Chosen because the mushroom is simple and readable for classic ground threats, the flying enemy works as a clear sky hazard for the upper route, and the enemy-death frames provide a quick retro defeat effect that fits the MVP.

## Coin, goal, and UI assets
- Coins: `assets/objects/spinning_coin/coin1.png` through `coin10.png`
- Goal: `assets/source_packs/Pixel Adventure/Items/Checkpoints/End/End (Idle).png`
- Title UI: `assets/ui/intro screen.png`
- Chosen because the spinning coin frames are already game-ready, the trophy goal is a clear end-of-level marker, and the intro screen is explicitly required for the first screen shown on boot.

## Scenery assets
- `assets/source_packs/Pixel Adventure/Items/Boxes/Box1/Idle.png`
- `assets/backgrounds/Layers/Props/Plant.png`
- `assets/backgrounds/Layers/Props/Rock.png`
- `assets/backgrounds/Layers/Props/moss-1.png`
- `assets/backgrounds/Layers/Props/moss-2.png`
- Chosen to make the ground path feel less empty without adding new gameplay systems. Crates, rocks, and small plants help the level read as a place instead of a sparse test strip.

## Overall selection rationale
- The build uses one bright platformer environment family, one matching background family, one enemy type, and the required custom player/title assets.
- Assets that felt darker, more realistic, or from a conflicting scale/style family were intentionally left out to keep the MVP looking like one coherent retro game world.
