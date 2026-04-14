import Phaser from "phaser";
import { GAME_HEIGHT, GAME_WIDTH } from "../game/assets";

type ResultData = {
  outcome?: "win" | "gameover";
  coins?: number;
  totalCoins?: number;
  lives?: number;
};

export class ResultScene extends Phaser.Scene {
  private resultData: Required<ResultData> = {
    outcome: "gameover",
    coins: 0,
    totalCoins: 0,
    lives: 0,
  };

  constructor() {
    super("result");
  }

  init(data: ResultData): void {
    this.resultData = {
      outcome: data.outcome ?? "gameover",
      coins: data.coins ?? 0,
      totalCoins: data.totalCoins ?? 0,
      lives: data.lives ?? 0,
    };
  }

  create(): void {
    this.cameras.main.setBackgroundColor("#10213c");

    const isWin = this.resultData.outcome === "win";
    const headline = isWin ? "Level Complete!" : "Try Again!";
    const subline = isWin
      ? "You reached the trophy and cleared the test stage."
      : "You ran out of lives before reaching the trophy.";

    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x08111f, 0.9);

    this.add
      .text(GAME_WIDTH / 2, 170, headline, {
        fontFamily: "Verdana",
        fontSize: "44px",
        color: isWin ? "#fff3ab" : "#ffffff",
        stroke: "#173766",
        strokeThickness: 8,
      })
      .setOrigin(0.5);

    this.add
      .text(GAME_WIDTH / 2, 246, subline, {
        fontFamily: "Verdana",
        fontSize: "20px",
        color: "#ffffff",
        align: "center",
        wordWrap: { width: 680 },
      })
      .setOrigin(0.5);

    this.add
      .text(
        GAME_WIDTH / 2,
        306,
        `Coins collected: ${this.resultData.coins}/${this.resultData.totalCoins}`,
        {
          fontFamily: "Verdana",
          fontSize: "26px",
          color: "#fff7c2",
          stroke: "#173766",
          strokeThickness: 6,
        },
      )
      .setOrigin(0.5);

    this.add
      .text(GAME_WIDTH / 2, 346, `Lives remaining: ${this.resultData.lives}`, {
        fontFamily: "Verdana",
        fontSize: "22px",
        color: "#ffffff",
        stroke: "#173766",
        strokeThickness: 5,
      })
      .setOrigin(0.5);

    const prompt = this.add
      .text(GAME_WIDTH / 2, 404, "Press any key or click to restart the level", {
        fontFamily: "Verdana",
        fontSize: "24px",
        color: "#ffffff",
        stroke: "#173766",
        strokeThickness: 6,
      })
      .setOrigin(0.5);

    this.tweens.add({
      targets: prompt,
      alpha: 0.4,
      duration: 650,
      yoyo: true,
      repeat: -1,
    });

    let restarting = false;
    const restart = (): void => {
      if (restarting) {
        return;
      }

      restarting = true;
      this.scene.start("game");
    };

    this.input.keyboard?.once("keydown", restart);
    this.input.once("pointerdown", restart);
  }
}
