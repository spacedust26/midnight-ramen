const RECIPE = [
  "Prepare Broth",
  "Add Shoyu Tare",
  "Cook Noodles",
  "Assemble Bowl",
  "Add Toppings",
  "Final Touch"
];

const ui = document.getElementById("ui");

export default class ShoyuScene extends Phaser.Scene {
  constructor() {
    super("ShoyuScene");
  }

  create() {
    this.add.text(400, 50, "Shoyu Ramen",
      { fontSize: "24px", color: "#f5e9d6" }
    ).setOrigin(0.5);

    // Bowl placeholder
    this.bowl = this.add.circle(400, 350, 120, 0x3a2c1a);
    this.currentStep = 0;
    ui.style.display = "block";

    const checklist = document.getElementById("checklist");
    checklist.innerHTML = "";

    RECIPE.forEach(step => {
      const li = document.createElement("li");
      li.textContent = step;
      checklist.appendChild(li);
    });
    this.ingredients = [
      { name: "Broth", step: 0 },
      { name: "Shoyu", step: 1 },
      { name: "Noodles", step: 2 },
      { name: "Assemble", step: 3 },
      { name: "Toppings", step: 4 },
      { name: "Oil", step: 5 }
    ];

    this.ingredients.forEach((ing, i) => {
      const btn = this.add.text(50, 120 + i * 40, ing.name,
        { color: "#cfae70" }
      ).setInteractive();

      btn.on("pointerdown", () => {
        this.tryStep(ing.step);
      });
    });
  }
  tryStep(stepIndex) {
  if (stepIndex !== this.currentStep) return;

  const checklist = document.getElementById("checklist");
  checklist.children[this.currentStep].classList.add("checked");

  this.currentStep++;

  if (this.currentStep === RECIPE.length) {
    document.getElementById("saveBtn").style.display = "block";
  }
}

}
