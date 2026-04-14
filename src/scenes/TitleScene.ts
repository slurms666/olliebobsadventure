import Phaser from "phaser";
import { GAME_HEIGHT, GAME_WIDTH, TEXTURES } from "../game/assets";

export class TitleScene extends Phaser.Scene {
  constructor() {
    super("title");
  }

  create(): void {
    this.cameras.main.setBackgroundColor("#05070b");

    const titleCard = this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 24, TEXTURES.title);
    const imageScale = Math.min(
      (GAME_WIDTH * 0.82) / titleCard.width,
      (GAME_HEIGHT * 0.7) / titleCard.height,
    );
    titleCard.setScale(imageScale);

    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT - 54, GAME_WIDTH, 92, 0x08111f, 0.72);
    this.add
      .text(GAME_WIDTH / 2, 44, "OLLIEBOBS ADVENTURE", {
        fontFamily: "Verdana",
        fontSize: "30px",
        color: "#fff7c2",
        stroke: "#173766",
        strokeThickness: 8,
      })
      .setOrigin(0.5);

    const prompt = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT - 54, "Press any key or click to start", {
        fontFamily: "Verdana",
        fontSize: "22px",
        color: "#ffffff",
        stroke: "#173766",
        strokeThickness: 6,
      })
      .setOrigin(0.5);

    this.tweens.add({
      targets: prompt,
      alpha: 0.35,
      duration: 650,
      yoyo: true,
      repeat: -1,
    });

    let started = false;
    const startGame = (): void => {
      if (started) {
        return;
      }

      started = true;
      this.scene.start("game");
    };

    this.input.keyboard?.once("keydown", startGame);
    this.input.once("pointerdown", startGame);
  }
}
