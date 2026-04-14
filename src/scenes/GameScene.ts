import Phaser from "phaser";
import {
  GAME_HEIGHT,
  GAME_WIDTH,
  TERRAIN_FRAMES,
  TEXTURES,
  TILE_SIZE,
  WORLD_WIDTH,
} from "../game/assets";

type TerrainBlock = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type CoinPlacement = {
  x: number;
  y: number;
};

type EnemyPlacement = {
  x: number;
  y: number;
  startX: number;
  endX: number;
  speed: number;
};

type FlyingEnemyPlacement = {
  x: number;
  y: number;
  startX: number;
  endX: number;
  speed: number;
  bobAmplitude: number;
  bobSpeed: number;
};

type DecorationPlacement = {
  x: number;
  surfaceY: number;
  texture: string;
  scale?: number;
  depth?: number;
  yOffset?: number;
  flipX?: boolean;
};

type ControlKeys = {
  left: Phaser.Input.Keyboard.Key;
  right: Phaser.Input.Keyboard.Key;
  jump: Phaser.Input.Keyboard.Key;
  jumpAlt: Phaser.Input.Keyboard.Key;
};

const TERRAIN_LAYOUT: TerrainBlock[] = [
  { x: 0, y: 14, width: 12, height: 4 },
  { x: 12, y: 13, width: 8, height: 5 },
  { x: 20, y: 14, width: 10, height: 4 },
  { x: 32, y: 12, width: 10, height: 6 },
  { x: 44, y: 14, width: 12, height: 4 },
  { x: 58, y: 13, width: 10, height: 5 },
  { x: 70, y: 14, width: 8, height: 4 },
  { x: 80, y: 12, width: 8, height: 6 },
  { x: 90, y: 13, width: 6, height: 5 },
  { x: 6, y: 11, width: 3, height: 1 },
  { x: 14, y: 10, width: 2, height: 1 },
  { x: 23, y: 11, width: 3, height: 1 },
  { x: 35, y: 10, width: 3, height: 1 },
  { x: 48, y: 11, width: 3, height: 1 },
  { x: 61, y: 10, width: 2, height: 1 },
  { x: 73, y: 11, width: 3, height: 1 },
  { x: 84, y: 10, width: 3, height: 1 },
  { x: 29, y: 12, width: 2, height: 1 },
  { x: 68, y: 12, width: 2, height: 1 },
  { x: 52, y: 9, width: 2, height: 1 },
  { x: 56, y: 8, width: 2, height: 1 },
  { x: 60, y: 7, width: 2, height: 1 },
  { x: 65, y: 8, width: 2, height: 1 },
  { x: 70, y: 7, width: 2, height: 1 },
  { x: 75, y: 8, width: 2, height: 1 },
];

const COINS: CoinPlacement[] = [
  { x: 3, y: 12 },
  { x: 4, y: 11 },
  { x: 5, y: 11 },
  { x: 6, y: 12 },
  { x: 6, y: 9 },
  { x: 7, y: 8 },
  { x: 8, y: 9 },
  { x: 14, y: 8 },
  { x: 15, y: 8 },
  { x: 16, y: 8 },
  { x: 22, y: 12 },
  { x: 23, y: 11 },
  { x: 24, y: 10 },
  { x: 25, y: 9 },
  { x: 26, y: 10 },
  { x: 27, y: 11 },
  { x: 30, y: 10 },
  { x: 35, y: 8 },
  { x: 36, y: 7 },
  { x: 37, y: 8 },
  { x: 46, y: 12 },
  { x: 47, y: 12 },
  { x: 48, y: 9 },
  { x: 49, y: 8 },
  { x: 50, y: 9 },
  { x: 59, y: 11 },
  { x: 60, y: 11 },
  { x: 61, y: 8 },
  { x: 62, y: 8 },
  { x: 69, y: 10 },
  { x: 73, y: 9 },
  { x: 74, y: 8 },
  { x: 75, y: 9 },
  { x: 52, y: 7 },
  { x: 53, y: 7 },
  { x: 56, y: 6 },
  { x: 57, y: 6 },
  { x: 60, y: 5 },
  { x: 61, y: 5 },
  { x: 65, y: 6 },
  { x: 66, y: 6 },
  { x: 70, y: 5 },
  { x: 71, y: 5 },
  { x: 75, y: 6 },
  { x: 76, y: 6 },
  { x: 83, y: 11 },
  { x: 84, y: 11 },
  { x: 84, y: 8 },
  { x: 85, y: 7 },
  { x: 86, y: 8 },
  { x: 92, y: 9 },
  { x: 93, y: 9 },
];

const ENEMIES: EnemyPlacement[] = [
  { x: 14, y: 12, startX: 13, endX: 18, speed: 52 },
  { x: 34, y: 11, startX: 33, endX: 40, speed: 56 },
  { x: 48, y: 13, startX: 45, endX: 54, speed: 58 },
  { x: 63, y: 12, startX: 59, endX: 67, speed: 60 },
  { x: 82, y: 11, startX: 81, endX: 87, speed: 62 },
];

const FLYING_ENEMIES: FlyingEnemyPlacement[] = [
  { x: 58, y: 5, startX: 56, endX: 63, speed: 70, bobAmplitude: 10, bobSpeed: 0.0035 },
  { x: 73, y: 5, startX: 70, endX: 79, speed: 76, bobAmplitude: 12, bobSpeed: 0.003 },
];

const DECORATIONS: DecorationPlacement[] = [
  { x: 2.2, surfaceY: 14, texture: TEXTURES.moss1, yOffset: 6 },
  { x: 4.8, surfaceY: 14, texture: TEXTURES.rock, yOffset: 8 },
  { x: 7.4, surfaceY: 14, texture: TEXTURES.plant, yOffset: 6 },
  { x: 14.8, surfaceY: 13, texture: TEXTURES.moss2, yOffset: 6, flipX: true },
  { x: 24.6, surfaceY: 14, texture: TEXTURES.rock, yOffset: 8 },
  { x: 36.2, surfaceY: 10, texture: TEXTURES.crate, scale: 1.15, yOffset: 2 },
  { x: 45.2, surfaceY: 14, texture: TEXTURES.moss1, yOffset: 6, flipX: true },
  { x: 49.5, surfaceY: 11, texture: TEXTURES.crate, scale: 1.15, yOffset: 2 },
  { x: 59.3, surfaceY: 13, texture: TEXTURES.plant, yOffset: 6 },
  { x: 66.2, surfaceY: 13, texture: TEXTURES.rock, yOffset: 8 },
  { x: 73.8, surfaceY: 14, texture: TEXTURES.moss2, yOffset: 6 },
  { x: 82.2, surfaceY: 12, texture: TEXTURES.crate, scale: 1.15, yOffset: 2 },
  { x: 86.0, surfaceY: 12, texture: TEXTURES.plant, yOffset: 6, flipX: true },
  { x: 92.0, surfaceY: 13, texture: TEXTURES.rock, yOffset: 8 },
];

const PLAYER_SPEED = 220;
const JUMP_VELOCITY = -510;
const STOMP_BOUNCE = -300;
const PLAYER_KNOCKBACK_X = 180;
const PLAYER_KNOCKBACK_Y = -260;
const STARTING_LIVES = 5;
const INVINCIBILITY_DURATION_MS = 2000;
const PLAYER_START_X = 128;
const PLAYER_START_Y = 360;
const FALL_LIMIT_Y = GAME_HEIGHT + 140;

export class GameScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private terrain!: Phaser.Physics.Arcade.StaticGroup;
  private enemies!: Phaser.Physics.Arcade.Group;
  private flyers!: Phaser.Physics.Arcade.Group;
  private coins!: Phaser.Physics.Arcade.Group;
  private goal!: Phaser.Physics.Arcade.Image;
  private coinText!: Phaser.GameObjects.Text;
  private hudPanel!: Phaser.GameObjects.Rectangle;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private controls!: ControlKeys;
  private coinsCollected = 0;
  private lives = STARTING_LIVES;
  private levelFinished = false;
  private isInvincible = false;
  private invincibilityTimer?: Phaser.Time.TimerEvent;
  private flickerTween?: Phaser.Tweens.Tween;

  constructor() {
    super("game");
  }

  create(): void {
    this.levelFinished = false;
    this.coinsCollected = 0;
    this.lives = STARTING_LIVES;
    this.isInvincible = false;
    this.invincibilityTimer?.remove(false);
    this.invincibilityTimer = undefined;
    this.flickerTween?.stop();
    this.flickerTween = undefined;

    this.physics.world.setBounds(0, 0, WORLD_WIDTH, GAME_HEIGHT + 220);
    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, GAME_HEIGHT);
    this.cameras.main.setBackgroundColor("#78d7ff");
    this.cameras.main.setZoom(1.2);

    this.createBackground();

    this.terrain = this.physics.add.staticGroup();
    TERRAIN_LAYOUT.forEach((block) => this.addTerrainBlock(block));
    this.createDecorations();

    this.player = this.physics.add.sprite(PLAYER_START_X, PLAYER_START_Y, TEXTURES.player, 0);
    this.player.setScale(0.25);
    this.player.setCollideWorldBounds(true);
    this.player.setBounce(0);
    this.player.setSize(108, 193);
    this.player.setOffset(74, 31);
    this.player.setDepth(10);
    this.player.setAlpha(1);

    this.enemies = this.physics.add.group({ allowGravity: true, immovable: false });
    ENEMIES.forEach((enemy) => this.spawnEnemy(enemy));

    this.flyers = this.physics.add.group({ allowGravity: false, immovable: true });
    FLYING_ENEMIES.forEach((enemy) => this.spawnFlyingEnemy(enemy));

    this.coins = this.physics.add.group({ allowGravity: false, immovable: true });
    COINS.forEach((coin) => this.spawnCoin(coin));

    this.goal = this.physics.add
      .staticImage(WORLD_WIDTH - 96, 370, TEXTURES.goal)
      .setScale(1.4)
      .setDepth(9);
    this.goal.refreshBody();

    this.physics.add.collider(this.player, this.terrain);
    this.physics.add.collider(this.enemies, this.terrain);
    this.physics.add.overlap(this.player, this.enemies, (_playerObject, enemyObject) => {
      this.handleEnemyContact(enemyObject as Phaser.Physics.Arcade.Sprite);
    });
    this.physics.add.overlap(this.player, this.flyers, (_playerObject, enemyObject) => {
      this.handleEnemyContact(enemyObject as Phaser.Physics.Arcade.Sprite);
    });
    this.physics.add.overlap(this.player, this.coins, (_playerObject, coinObject) => {
      this.collectCoin(coinObject as Phaser.Physics.Arcade.Sprite);
    });
    this.physics.add.overlap(this.player, this.goal, () => {
      this.reachGoal();
    });

    this.cameras.main.startFollow(this.player, true, 0.08, 0.08, 0, 56);
    this.cameras.main.setDeadzone(180, 100);

    this.cursors = this.input.keyboard?.createCursorKeys() as Phaser.Types.Input.Keyboard.CursorKeys;
    this.controls = this.input.keyboard?.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      jump: Phaser.Input.Keyboard.KeyCodes.W,
      jumpAlt: Phaser.Input.Keyboard.KeyCodes.SPACE,
    }) as ControlKeys;

    this.hudPanel = this.add
      .rectangle(16, 16, 290, 38, 0x08111f, 0.46)
      .setOrigin(0)
      .setDepth(29)
      .setStrokeStyle(2, 0xffffff, 0.18);

    this.coinText = this.add
      .text(30, 24, this.getHudText(), {
        fontFamily: "Verdana",
        fontSize: "18px",
        color: "#fff7c2",
        stroke: "#173766",
        strokeThickness: 5,
      })
      .setDepth(30);

    this.mainCameraIgnoreHud();
  }

  update(): void {
    if (this.levelFinished) {
      return;
    }

    this.updatePlayerMovement();
    this.updateEnemies();
    this.updateFlyers();

    if (this.player.y > FALL_LIMIT_Y) {
      this.loseLife(undefined, true);
    }
  }

  private createBackground(): void {
    this.addParallaxRow(TEXTURES.clouds, -8, 0.2, -30, 0.9);
    this.addParallaxRow(TEXTURES.mountains, 108, 0.35, -20, 0.9);
    this.addParallaxRow(TEXTURES.trees, 240, 0.55, -10, 0.92);
  }

  private addParallaxRow(
    texture: string,
    y: number,
    scrollFactor: number,
    depth: number,
    alpha: number,
  ): void {
    const textureSource = this.textures.get(texture).getSourceImage() as HTMLImageElement;
    const width = textureSource.width;
    const tilesNeeded = Math.ceil(WORLD_WIDTH / width) + 2;

    for (let index = 0; index < tilesNeeded; index += 1) {
      this.add
        .image(index * width, y, texture)
        .setOrigin(0, 0)
        .setScrollFactor(scrollFactor, 0)
        .setDepth(depth)
        .setAlpha(alpha);
    }
  }

  private createDecorations(): void {
    for (const decoration of DECORATIONS) {
      const sprite = this.add
        .image(
          decoration.x * TILE_SIZE,
          decoration.surfaceY * TILE_SIZE + (decoration.yOffset ?? 0),
          decoration.texture,
        )
        .setOrigin(0.5, 1)
        .setScale(decoration.scale ?? 1)
        .setDepth(decoration.depth ?? 7);

      sprite.setFlipX(Boolean(decoration.flipX));
    }
  }

  private addTerrainBlock(block: TerrainBlock): void {
    for (let row = 0; row < block.height; row += 1) {
      for (let col = 0; col < block.width; col += 1) {
        const frame = this.getTerrainFrame(col, row, block.width, block.height);
        const tile = this.terrain
          .create(
            block.x * TILE_SIZE + col * TILE_SIZE + TILE_SIZE / 2,
            block.y * TILE_SIZE + row * TILE_SIZE + TILE_SIZE / 2,
            TEXTURES.terrain,
            frame,
          )
          .setScale(2)
          .setDepth(5);

        tile.refreshBody();
      }
    }
  }

  private getTerrainFrame(
    col: number,
    row: number,
    width: number,
    height: number,
  ): number {
    const isLeft = col === 0;
    const isRight = col === width - 1;
    const isTop = row === 0;
    const isBottom = row === height - 1;

    if (isTop) {
      if (isLeft) {
        return TERRAIN_FRAMES.topLeft;
      }

      if (isRight) {
        return TERRAIN_FRAMES.topRight;
      }

      return TERRAIN_FRAMES.top;
    }

    if (isBottom) {
      if (isLeft) {
        return TERRAIN_FRAMES.bottomLeft;
      }

      if (isRight) {
        return TERRAIN_FRAMES.bottomRight;
      }

      return TERRAIN_FRAMES.bottom;
    }

    if (isLeft) {
      return TERRAIN_FRAMES.middleLeft;
    }

    if (isRight) {
      return TERRAIN_FRAMES.middleRight;
    }

    return TERRAIN_FRAMES.middle;
  }

  private spawnCoin(coin: CoinPlacement): void {
    const sprite = this.coins
      .create(coin.x * TILE_SIZE + TILE_SIZE / 2, coin.y * TILE_SIZE, "coin-1")
      .setDepth(8) as Phaser.Physics.Arcade.Sprite;
    const body = sprite.body as Phaser.Physics.Arcade.Body;

    sprite.play("coin-spin");
    body.setCircle(10, 6, 6);
  }

  private spawnEnemy(enemyConfig: EnemyPlacement): void {
    const enemy = this.enemies.create(
      enemyConfig.x * TILE_SIZE,
      enemyConfig.y * TILE_SIZE,
      TEXTURES.mushroom,
    ) as Phaser.Physics.Arcade.Sprite;

    enemy.setDepth(8);
    enemy.play("mushroom-run");
    enemy.setVelocityX(-enemyConfig.speed);
    enemy.setCollideWorldBounds(false);
    enemy.setSize(30, 35);
    enemy.setOffset(24, 29);
    enemy.setData("startX", enemyConfig.startX * TILE_SIZE);
    enemy.setData("endX", enemyConfig.endX * TILE_SIZE);
    enemy.setData("speed", enemyConfig.speed);
  }

  private spawnFlyingEnemy(enemyConfig: FlyingEnemyPlacement): void {
    const enemy = this.flyers.create(
      enemyConfig.x * TILE_SIZE,
      enemyConfig.y * TILE_SIZE,
      TEXTURES.flyer,
    ) as Phaser.Physics.Arcade.Sprite;
    const body = enemy.body as Phaser.Physics.Arcade.Body;

    enemy.setDepth(8);
    enemy.play("flyer-fly");
    enemy.setVelocityX(enemyConfig.speed);
    enemy.setSize(37, 53);
    enemy.setOffset(17, 4);
    enemy.setData("startX", enemyConfig.startX * TILE_SIZE);
    enemy.setData("endX", enemyConfig.endX * TILE_SIZE);
    enemy.setData("speed", enemyConfig.speed);
    enemy.setData("baseY", enemy.y);
    enemy.setData("bobAmplitude", enemyConfig.bobAmplitude);
    enemy.setData("bobSpeed", enemyConfig.bobSpeed);
    enemy.setData("phase", enemy.x * 0.01);
    body.allowGravity = false;
    body.setImmovable(true);
  }

  private updatePlayerMovement(): void {
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const moveLeft = this.cursors.left.isDown || this.controls.left.isDown;
    const moveRight = this.cursors.right.isDown || this.controls.right.isDown;
    const jumpPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up)
      || Phaser.Input.Keyboard.JustDown(this.controls.jump)
      || Phaser.Input.Keyboard.JustDown(this.controls.jumpAlt);

    if (moveLeft) {
      this.player.setVelocityX(-PLAYER_SPEED);
      this.player.setFlipX(true);
    } else if (moveRight) {
      this.player.setVelocityX(PLAYER_SPEED);
      this.player.setFlipX(false);
    } else {
      this.player.setVelocityX(0);
    }

    if (jumpPressed && body.blocked.down) {
      this.player.setVelocityY(JUMP_VELOCITY);
    }

    if (!body.blocked.down) {
      this.player.anims.stop();
      this.player.setFrame(2);
      return;
    }

    if (moveLeft || moveRight) {
      this.player.play("player-walk", true);
      return;
    }

    this.player.anims.stop();
    this.player.setFrame(0);
  }

  private updateEnemies(): void {
    this.enemies.children.iterate((child) => {
      if (!child) {
        return true;
      }

      const enemy = child as Phaser.Physics.Arcade.Sprite;
      const body = enemy.body as Phaser.Physics.Arcade.Body;
      const startX = enemy.getData("startX") as number;
      const endX = enemy.getData("endX") as number;
      const speed = enemy.getData("speed") as number;

      if (!body.enable) {
        return true;
      }

      if (body.blocked.left || enemy.x <= startX) {
        enemy.setVelocityX(speed);
        enemy.setFlipX(true);
      } else if (body.blocked.right || enemy.x >= endX) {
        enemy.setVelocityX(-speed);
        enemy.setFlipX(false);
      }

      return true;
    });
  }

  private updateFlyers(): void {
    this.flyers.children.iterate((child) => {
      if (!child) {
        return true;
      }

      const enemy = child as Phaser.Physics.Arcade.Sprite;
      const body = enemy.body as Phaser.Physics.Arcade.Body;
      const startX = enemy.getData("startX") as number;
      const endX = enemy.getData("endX") as number;
      const speed = enemy.getData("speed") as number;
      const baseY = enemy.getData("baseY") as number;
      const bobAmplitude = enemy.getData("bobAmplitude") as number;
      const bobSpeed = enemy.getData("bobSpeed") as number;
      const phase = enemy.getData("phase") as number;

      if (!body.enable) {
        return true;
      }

      if (enemy.x <= startX) {
        enemy.setVelocityX(speed);
        enemy.setFlipX(false);
      } else if (enemy.x >= endX) {
        enemy.setVelocityX(-speed);
        enemy.setFlipX(true);
      }

      enemy.y = baseY + Math.sin(this.time.now * bobSpeed + phase) * bobAmplitude;
      body.updateFromGameObject();

      return true;
    });
  }

  private handleEnemyContact(enemy: Phaser.Physics.Arcade.Sprite): void {
    if (this.levelFinished || !enemy.active) {
      return;
    }

    if (this.isInvincible) {
      this.defeatEnemy(enemy, false);
      return;
    }

    if (this.canStompEnemy(enemy)) {
      this.defeatEnemy(enemy, true);
      return;
    }

    this.loseLife(enemy);
  }

  private canStompEnemy(enemy: Phaser.Physics.Arcade.Sprite): boolean {
    const playerBody = this.player.body as Phaser.Physics.Arcade.Body;
    const enemyBody = enemy.body as Phaser.Physics.Arcade.Body;
    const previousBottom = playerBody.prev.y + playerBody.height;
    const currentBottom = playerBody.y + playerBody.height;
    const movingDown = playerBody.velocity.y > 80;
    const fromAbove = previousBottom <= enemyBody.top + 12;
    const withinHorizontalBounds = playerBody.center.x >= enemyBody.left - 10
      && playerBody.center.x <= enemyBody.right + 10;
    const notTooDeep = currentBottom <= enemyBody.bottom + 8;

    return movingDown && fromAbove && withinHorizontalBounds && notTooDeep;
  }

  private defeatEnemy(enemy: Phaser.Physics.Arcade.Sprite, bouncePlayer: boolean): void {
    if (!enemy.active) {
      return;
    }

    this.spawnEnemyDeath(enemy.x, enemy.y - 4);
    enemy.disableBody(true, true);

    if (bouncePlayer) {
      this.player.setVelocityY(STOMP_BOUNCE);
    }
  }

  private loseLife(sourceEnemy?: Phaser.Physics.Arcade.Sprite, respawnAtStart = false): void {
    if (this.levelFinished || this.isInvincible) {
      return;
    }

    this.lives -= 1;
    this.updateHud();

    if (this.lives <= 0) {
      this.finishLevel("gameover");
      return;
    }

    this.startInvincibility();

    if (respawnAtStart || !sourceEnemy) {
      this.resetPlayerToSpawn();
      return;
    }

    const knockbackDirection = sourceEnemy.x < this.player.x ? 1 : -1;
    this.player.setVelocityX(knockbackDirection * PLAYER_KNOCKBACK_X);
    this.player.setVelocityY(PLAYER_KNOCKBACK_Y);
  }

  private resetPlayerToSpawn(): void {
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    body.reset(PLAYER_START_X, PLAYER_START_Y);
    this.player.setFlipX(false);
  }

  private startInvincibility(): void {
    this.isInvincible = true;
    this.invincibilityTimer?.remove(false);
    this.flickerTween?.stop();
    this.player.setAlpha(1);

    this.flickerTween = this.tweens.add({
      targets: this.player,
      alpha: 0.2,
      duration: 90,
      yoyo: true,
      repeat: -1,
    });

    this.invincibilityTimer = this.time.delayedCall(INVINCIBILITY_DURATION_MS, () => {
      this.isInvincible = false;
      this.flickerTween?.stop();
      this.flickerTween = undefined;
      this.player.setAlpha(1);
    });
  }

  private clearTemporaryPlayerState(): void {
    this.isInvincible = false;
    this.invincibilityTimer?.remove(false);
    this.invincibilityTimer = undefined;
    this.flickerTween?.stop();
    this.flickerTween = undefined;
    this.player.setAlpha(1);
  }

  private spawnEnemyDeath(x: number, y: number): void {
    const poof = this.add.sprite(x, y, "enemy-death-1").setDepth(12);
    poof.play("enemy-poof");
    poof.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
      poof.destroy();
    });
  }

  private collectCoin(coin: Phaser.Physics.Arcade.Sprite): void {
    coin.disableBody(true, true);
    this.coinsCollected += 1;
    this.updateHud();
  }

  private reachGoal(): void {
    if (this.levelFinished) {
      return;
    }

    this.finishLevel("win");
  }

  private finishLevel(outcome: "win" | "gameover"): void {
    if (this.levelFinished) {
      return;
    }

    this.levelFinished = true;
    this.clearTemporaryPlayerState();
    this.physics.pause();
    this.scene.start("result", {
      outcome,
      coins: this.coinsCollected,
      totalCoins: COINS.length,
      lives: this.lives,
    });
  }

  private getHudText(): string {
    return `Lives: ${this.lives}   Coins: ${this.coinsCollected}/${COINS.length}`;
  }

  private updateHud(): void {
    this.coinText.setText(this.getHudText());
  }

  private mainCameraIgnoreHud(): void {
    const hudCamera = this.cameras.add(0, 0, GAME_WIDTH, GAME_HEIGHT);
    hudCamera.setName("hud");
    hudCamera.setBackgroundColor("rgba(0,0,0,0)");
    hudCamera.setScroll(0, 0);
    hudCamera.ignore(this.children.list.filter((child) => child !== this.hudPanel && child !== this.coinText));

    this.cameras.main.ignore([this.hudPanel, this.coinText]);
  }
}
