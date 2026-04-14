import titleImage from "../../assets/ui/intro screen.png";
import playerWalkSheet from "../../assets/player/character walk.png";
import cloudsLayer from "../../assets/tiles/bg-clouds.png";
import mountainsLayer from "../../assets/tiles/bg-mountains.png";
import treesLayer from "../../assets/tiles/bg-trees.png";
import terrainSheet from "../../assets/source_packs/Pixel Adventure/Terrain/Terrain (16x16).png";
import mushroomRunSheet from "../../assets/enemies/ground enemies/Mushroom/Mushroom without VFX/Mushroom-Run.png";
import flyingEnemyFlySheet from "../../assets/enemies/flying enemies/Enemy3-Movement-In-Animation/Enemy3-Fly.png";
import goalImage from "../../assets/source_packs/Pixel Adventure/Items/Checkpoints/End/End (Idle).png";
import crateImage from "../../assets/source_packs/Pixel Adventure/Items/Boxes/Box1/Idle.png";
import rockImage from "../../assets/backgrounds/Layers/Props/Rock.png";
import plantImage from "../../assets/backgrounds/Layers/Props/Plant.png";
import moss1Image from "../../assets/backgrounds/Layers/Props/moss-1.png";
import moss2Image from "../../assets/backgrounds/Layers/Props/moss-2.png";
import coin1 from "../../assets/objects/spinning_coin/coin1.png";
import coin2 from "../../assets/objects/spinning_coin/coin2.png";
import coin3 from "../../assets/objects/spinning_coin/coin3.png";
import coin4 from "../../assets/objects/spinning_coin/coin4.png";
import coin5 from "../../assets/objects/spinning_coin/coin5.png";
import coin6 from "../../assets/objects/spinning_coin/coin6.png";
import coin7 from "../../assets/objects/spinning_coin/coin7.png";
import coin8 from "../../assets/objects/spinning_coin/coin8.png";
import coin9 from "../../assets/objects/spinning_coin/coin9.png";
import coin10 from "../../assets/objects/spinning_coin/coin10.png";
import enemyDeath1 from "../../assets/sprites/enemy-death/enemy-death-1.png";
import enemyDeath2 from "../../assets/sprites/enemy-death/enemy-death-2.png";
import enemyDeath3 from "../../assets/sprites/enemy-death/enemy-death-3.png";
import enemyDeath4 from "../../assets/sprites/enemy-death/enemy-death-4.png";

export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;
export const TILE_SIZE = 32;
export const WORLD_WIDTH_TILES = 96;
export const WORLD_WIDTH = WORLD_WIDTH_TILES * TILE_SIZE;

export const TEXTURES = {
  title: "title-screen",
  player: "player",
  terrain: "terrain",
  clouds: "clouds",
  mountains: "mountains",
  trees: "trees",
  mushroom: "mushroom",
  flyer: "flyer",
  goal: "goal",
  crate: "crate",
  rock: "rock",
  plant: "plant",
  moss1: "moss1",
  moss2: "moss2",
} as const;

export const textureUrls = {
  [TEXTURES.title]: titleImage,
  [TEXTURES.player]: playerWalkSheet,
  [TEXTURES.terrain]: terrainSheet,
  [TEXTURES.clouds]: cloudsLayer,
  [TEXTURES.mountains]: mountainsLayer,
  [TEXTURES.trees]: treesLayer,
  [TEXTURES.mushroom]: mushroomRunSheet,
  [TEXTURES.flyer]: flyingEnemyFlySheet,
  [TEXTURES.goal]: goalImage,
  [TEXTURES.crate]: crateImage,
  [TEXTURES.rock]: rockImage,
  [TEXTURES.plant]: plantImage,
  [TEXTURES.moss1]: moss1Image,
  [TEXTURES.moss2]: moss2Image,
} as const;

export const coinTextures = [
  { key: "coin-1", url: coin1 },
  { key: "coin-2", url: coin2 },
  { key: "coin-3", url: coin3 },
  { key: "coin-4", url: coin4 },
  { key: "coin-5", url: coin5 },
  { key: "coin-6", url: coin6 },
  { key: "coin-7", url: coin7 },
  { key: "coin-8", url: coin8 },
  { key: "coin-9", url: coin9 },
  { key: "coin-10", url: coin10 },
] as const;

export const deathTextures = [
  { key: "enemy-death-1", url: enemyDeath1 },
  { key: "enemy-death-2", url: enemyDeath2 },
  { key: "enemy-death-3", url: enemyDeath3 },
  { key: "enemy-death-4", url: enemyDeath4 },
] as const;

// These frame ids come from the green grassy block section in the 16x16 terrain sheet.
export const TERRAIN_FRAMES = {
  topLeft: 6,
  top: 7,
  topRight: 8,
  middleLeft: 28,
  middle: 29,
  middleRight: 30,
  bottomLeft: 50,
  bottom: 51,
  bottomRight: 52,
} as const;
