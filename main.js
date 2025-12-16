import TitleScene from "./scenes/TitleScene.js";
import ShoyuScene from "./scenes/ShoyuScene.js";

const config = {
  type: Phaser.AUTO,
  parent: document.body,
  width: window.innerWidth,
  height: window.innerHeight,
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  backgroundColor: "#000",
  scene: [TitleScene, ShoyuScene]
};

document.getElementById("saveBtn").onclick = () => {
  const saveData = {
    name: "Midnight Shoyu Ramen",
    completedAt: new Date().toLocaleString()
  };

  localStorage.setItem("shoyuRamen", JSON.stringify(saveData));
  alert("Ramen Saved 🍜");
};


new Phaser.Game(config);
