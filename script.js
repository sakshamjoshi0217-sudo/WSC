const cropSelect = document.querySelector("#cropSelect");
const plantCountInput = document.querySelector("#plantCount");
const calculateButton = document.querySelector(".calculate-btn");
const soilLitres = document.querySelector("#soilLitres");
const hydroLitres = document.querySelector("#hydroLitres");
const savedLitres = document.querySelector("#savedLitres");
const soilBar = document.querySelector("#soilBar");
const hydroBar = document.querySelector("#hydroBar");
const soilBarValue = document.querySelector("#soilBarValue");
const hydroBarValue = document.querySelector("#hydroBarValue");
const punchLine = document.querySelector("#punchLine");
const cropNote = document.querySelector("#cropNote");

const cropWaterPresets = {
  lettuce: {
    name: "Lettuce",
    soilLitresPerPlant: 25,
  },
  basil: {
    name: "Basil",
    soilLitresPerPlant: 18,
  },
  tomatoes: {
    name: "Cherry Tomatoes",
    soilLitresPerPlant: 45,
  },
  spinach: {
    name: "Spinach",
    soilLitresPerPlant: 22,
  },
  mint: {
    name: "Mint",
    soilLitresPerPlant: 16,
  },
  strawberries: {
    name: "Strawberries",
    soilLitresPerPlant: 35,
  },
};

const hydroSavingsRate = 0.9;
const drinkingWaterLitresPerDay = 2;

calculateButton.addEventListener("click", calculateSavings);
cropSelect.addEventListener("change", calculateSavings);
plantCountInput.addEventListener("input", calculateSavings);

calculateSavings();

function calculateSavings() {
  const selectedCrop = cropWaterPresets[cropSelect.value];
  const plantCount = Math.max(Number(plantCountInput.value) || 0, 0);
  const soilTotal = selectedCrop.soilLitresPerPlant * plantCount;
  const hydroTotal = soilTotal * (1 - hydroSavingsRate);
  const savedTotal = soilTotal - hydroTotal;
  const drinkingDays = Math.floor(savedTotal / drinkingWaterLitresPerDay);

  soilLitres.textContent = formatLitres(soilTotal);
  hydroLitres.textContent = formatLitres(hydroTotal);
  savedLitres.textContent = formatLitres(savedTotal);
  soilBarValue.textContent = formatLitres(soilTotal);
  hydroBarValue.textContent = formatLitres(hydroTotal);
  cropNote.textContent = `Preset: ${selectedCrop.name} uses ${selectedCrop.soilLitresPerPlant} L per plant in soil farming.`;

  soilBar.style.width = "100%";
  hydroBar.style.width = `${Math.max((hydroTotal / Math.max(soilTotal, 1)) * 100, 4)}%`;

  punchLine.textContent = `That's enough drinking water for ${formatNumber(drinkingDays)} days!`;
}

function formatLitres(value) {
  return `${formatNumber(Math.round(value))} L`;
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}