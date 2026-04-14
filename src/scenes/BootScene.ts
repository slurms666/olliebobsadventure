import Phaser from "phaser";
import { coinTextures, deathTextures, TEXTURES, textureUrls } from "../game/assets";

export class BootScene extends Phaser.Scene {
  constructor() {
    super("boot");
  }

  preload(): void {
    this.load.image(TEXTURES.title, textureUrls[TEXTURES.title]);
    this.load.image(TEXTURES.clouds, textureUrls[TEXTURES.clouds]);
    this.load.image(TEXTURES.mountains, textureUrls[TEXTURES.mountains]);
    this.load.image(TEXTURES.trees, textureUrls[TEXTURES.trees]);
    this.load.image(TEXTURES.goal, textureUrls[TEXTURES.goal]);
    this.load.image(TEXTURES.crate, textureUrls[TEXTURES.crate]);
    this.load.image(TEXTURES.rock, textureUrls[TEXTURES.rock]);
    this.load.image(TEXTURES.plant, textureUrls[TEXTURES.plant]);
    this.load.image(TEXTURES.moss1, textureUrls[TEXTURES.moss1]);
    this.load.image(TEXTURES.moss2, textureUrls[TEXTURES.moss2]);
    this.load.spritesheet(TEXTURES.player, textureUrls[TEXTURES.player], {
      frameWidth: 256,
      frameHeight: 256,
    });
    this.load.spritesheet(TEXTURES.terrain, textureUrls[TEXTURES.terrain], {
      frameWidth: 16,
      frameHeight: 16,
    });
    this.load.spritesheet(TEXTURES.mushroom, textureUrls[TEXTURES.mushroom], {
      frameWidth: 80,
      frameHeight: 64,
    });
    this.load.spritesheet(TEXTURES.flyer, textureUrls[TEXTURES.flyer], {
      frameWidth: 64,
      frameHeight: 64,
    });

    for (const coinTexture of coinTextures) {
      this.load.image(coinTexture.key, coinTexture.url);
    }

    for (const deathTexture of deathTextures) {
      this.load.image(deathTexture.key, deathTexture.url);
    }
  }

  create(): void {
    if (!this.anims.exists("player-walk")) {
      this.anims.create({
        key: "player-walk",
        frames: this.anims.generateFrameNumbers(TEXTURES.player, {
          start: 0,
          end: 24,
        }),
        frameRate: 18,
        repeat: -1,
      });
    }

    if (!this.anims.exists("mushroom-run")) {
      this.anims.create({
        key: "mushroom-run",
        frames: this.anims.generateFrameNumbers(TEXTURES.mushroom, {
          start: 0,
          end: 7,
        }),
        frameRate: 12,
        repeat: -1,
      });
    }

    if (!this.anims.exists("coin-spin")) {
      this.anims.create({
        key: "coin-spin",
        frames: coinTextures.map(({ key }) => ({ key })),
        frameRate: 14,
        repeat: -1,
      });
    }

    if (!this.anims.exists("flyer-fly")) {
      this.anims.create({
        key: "flyer-fly",
        frames: this.anims.generateFrameNumbers(TEXTURES.flyer, {
          start: 0,
          end: 7,
        }),
        frameRate: 12,
        repeat: -1,
      });
    }

    if (!this.anims.exists("enemy-poof")) {
      this.anims.create({
        key: "enemy-poof",
        frames: deathTextures.map(({ key }) => ({ key })),
        frameRate: 18,
        repeat: 0,
      });
    }

    this.scene.start("title");
  }
}
