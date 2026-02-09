// Imports your SCSS stylesheet
console.log("✅ index.js is running");
import './styles/index.scss';
import "./styles/index.scss";
import cars from "./cars.js";

let yearSelect = document.getElementById("yearSelect");
let makeSelect = document.getElementById("makeSelect");
let modelSelect = document.getElementById("modelSelect");

let selectedYear = "";
let selectedMake = "";
let selectedModel = "";

// ---------- Helpers ----------
let resetSelect = (selectEl, placeholderText) => {
  selectEl.innerHTML = "";

  let optionEl = document.createElement("option");
  optionEl.value = "";
  optionEl.textContent = placeholderText;

  selectEl.appendChild(optionEl);
};

let fillSelect = (selectEl, values) => {
  values.forEach((value) => {
    let optionEl = document.createElement("option");
    optionEl.value = value;
    optionEl.textContent = value;
    selectEl.appendChild(optionEl);
  });
};

let unique = (values) => {
  return Array.from(new Set(values));
};

// ---------- Init Years ----------
let init = () => {
  resetSelect(yearSelect, "Select Year");

  let years = unique(cars.map((car) => String(car.year)));
  years.sort((a, b) => Number(b) - Number(a));
  fillSelect(yearSelect, years);

  resetSelect(makeSelect, "Select Make");
  resetSelect(modelSelect, "Select Model");

  makeSelect.disabled = true;
  modelSelect.disabled = true;
};

init();

// ---------- Year Change ----------
yearSelect.addEventListener("change", () => {
  selectedYear = yearSelect.value;
  selectedMake = "";
  selectedModel = "";

  resetSelect(makeSelect, "Select Make");
  resetSelect(modelSelect, "Select Model");

  modelSelect.disabled = true;

  if (!selectedYear) {
    makeSelect.disabled = true;
    return;
  }

  let filteredByYear = cars.filter((car) => String(car.year) === String(selectedYear));
  let makes = unique(filteredByYear.map((car) => String(car.make)));
  makes.sort((a, b) => a.localeCompare(b));

  fillSelect(makeSelect, makes);
  makeSelect.disabled = false;
});

// ---------- Make Change ----------
makeSelect.addEventListener("change", () => {
  selectedMake = makeSelect.value;
  selectedModel = "";

  resetSelect(modelSelect, "Select Model");

  if (!selectedYear || !selectedMake) {
    modelSelect.disabled = true;
    return;
  }

  let filtered = cars.filter((car) => {
    return String(car.year) === String(selectedYear) && String(car.make) === String(selectedMake);
  });

  let models = unique(filtered.map((car) => String(car.model)));
  models.sort((a, b) => a.localeCompare(b));

  fillSelect(modelSelect, models);
  modelSelect.disabled = false;
});

// ---------- Model Change (Console Output Requirement) ----------
modelSelect.addEventListener("change", () => {
  selectedModel = modelSelect.value;

  if (!selectedYear || !selectedMake || !selectedModel) return;

  let selectedCar = cars.find((car) => {
    return (
      String(car.year) === String(selectedYear) &&
      String(car.make) === String(selectedMake) &&
      String(car.model) === String(selectedModel)
    );
  });

  console.clear();
  console.log("Selected Car:", selectedCar);
});
