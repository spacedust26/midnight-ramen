export default class TitleScene extends Phaser.Scene {
  constructor() {
    super("TitleScene");
  }

  preload() {
    this.load.image("bg", "assets/images/TitleScene-bg.png");
    // this.load.image("lock", "assets/images/lock.png");
  }

  create() {
    // BACKGROUND IMAGE
    const bg = this.add.image(
      this.scale.width / 2,
      this.scale.height / 2,
      "bg"
    ).setOrigin(0.5);

    const resizeBackground = () => {
      const scaleX = this.scale.width / bg.width;
      const scaleY = this.scale.height / bg.height;
      const scale = Math.max(scaleX, scaleY);

      bg.setScale(scale);
      bg.setPosition(this.scale.width / 2, this.scale.height / 2);
    };
    resizeBackground();
    this.scale.on("resize", resizeBackground);

    this.add.text(this.scale.width / 2,
      this.scale.height * 0.2,
      "THE MIDNIGHT\nRAMEN BOWL",
      {
        fontSize: "48px",
        fontFamily: "serif",
        color: "#f5e9d6",
        align: "center",
        shadow: {
          offsetX: 2,
          offsetY: 2,
          color: "#000",
          blur: 4,
          fill: true
        }
      }
    ).setOrigin(0.5);

    // const start = this.add.text(400, 320,
    //   "Begin",
    //   { fontSize: "20px", color: "#cfae70" }
    // ).setOrigin(0.5).setInteractive();

    const ui = document.getElementById("ui");
    ui.style.display = "none";

    start.on("pointerdown", () => {
      this.scene.start("ShoyuScene");
    });
  }
}
