import { initScrolly } from "./scroll.js";
// import { initChart, updateChart } from "./chart.js";

function handleStep(step) {
  console.log("Active step:", step);

  const callout = document.getElementById("callout-text");

  if (step === "baltic") {
    callout.textContent = "25% worse than English.";
    // updateChart("Baltic");
  } else {
    callout.textContent = "Machine translation performance varies across languages.";
  }
}

initScrolly(handleStep);
// initChart();
