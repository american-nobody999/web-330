"use strict";
//Author: Leslie Brockman
//Web 300
//JavaScript 7th Edition style (adapted)
//Week 7 Starter Script Files
//12-06-2026
// Observation: The AI correctly refactored the original
// Promise.allSettled into async/await using Promise.all.
// However, the program still waits for all three chef
// retrieval operations to complete before updating the DOM.
// After refreshing the page three to four times, all three
// chefs continued to display correctly. I observed an initial
// loading delay but no inconsistent chef information.
const chefs = [
  { name: "Chef A", specialty: "Italian cuisine", location: "New York" },
  { name: "Chef B", specialty: "French cuisine", location: "Paris" },
  { name: "Chef C", specialty: "Japanese cuisine", location: "Tokyo" }
];

let currentChef = null;

function retrieveChef(index, delay) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(chefs[index]), delay);
  });
}
// Observation: The AI changed the original error-handling
// behavior by replacing Promise.allSettled with Promise.all.
// If one chef retrieval rejects, the entire rendering
// process is skipped instead of displaying the successful
// results. This could cause missing information in a
// real-world application.

async function loadAndDisplayChefs() {
  try {
    const [chef1, chef2, chef3] = await Promise.all([
      retrieveChef(0, 600),
      retrieveChef(1, 900),
      retrieveChef(2, 1200)
    ]);

    const chefResults = [chef1, chef2, chef3];

    for (let index = 0; index < chefResults.length; index++) {
      currentChef = chefResults[index];
      const el = document.getElementById(`chef${index + 1}`);
      el.innerHTML = `<h2>${currentChef.name}</h2>
                      <p>Specialty: ${currentChef.specialty}</p>
                      <p>Location: ${currentChef.location}</p>`;
    }
  } catch (error) {
    console.error("Error loading chefs:", error);
  }
}

loadAndDisplayChefs();
