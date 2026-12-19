// Author: Leslie Brockman
// Date Modified: 12-19-2026
// Digital Fidget Arcade JavaScript Functions
// This script handles the interactive functionality for the Digital Fidget Arcade.
// It provides functions to load activities, render them, and manage user interactions.
//Why is this stressing me out?





// Load a specific activity by its ID from the list of available activities.

function loadActivity(id, activities) {
  // Simulate a short wait before returning the requested activity.
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const activity = activities.find(item => item.id === id);
      if (activity) {
        resolve(activity);
      } else {
        reject(new Error("Unknown activity ID. Choose another activity."));
      }
    }, 600);
  });
}

// Display the bubble popping activity within the given display container.
// Display the gear spinning activity within the given display container.
// Display the toggle switch activity within the given display container.

function showBubbles(display) {
  const grid = document.createElement("div");
  grid.className = "fidget-bubbles";

  for (let i = 1; i <= 12; i++) {
    const bubble = document.createElement("button");
    bubble.setAttribute("aria-label", "Pop bubble " + i);
    bubble.addEventListener("click", () => {
      bubble.disabled = true;
      bubble.setAttribute("aria-label", "Bubble " + i + " popped");
    });
    grid.append(bubble);
  }
  display.append(grid);
}

function showGear(display) {
  const gear = document.createElement("button");
  gear.className = "fidget-gear";
  gear.textContent = "⚙︎";
  gear.setAttribute("aria-label", "Spin gear");
  let angle = 0;
  gear.addEventListener("click", () => {
    angle += 360;
    gear.style.transform = "rotate(" + angle + "deg)";
  });
  display.append(gear);
}

function showToggle(display) {
  const toggle = document.createElement("button");
  toggle.className = "fidget-toggle";
  toggle.setAttribute("role", "switch");
  toggle.setAttribute("aria-label", "Toggle switch");
  toggle.setAttribute("aria-checked", "false");
  toggle.textContent = "OFF";
  let isOn = false;
  toggle.addEventListener("click", () => {
    isOn = !isOn;
    toggle.setAttribute("aria-checked", isOn);
    toggle.textContent = isOn ? "ON" : "OFF";
  });
  display.append(toggle);
}

// Render the selected activity within the display container.
// Handle the selection of an activity and update the UI accordingly.

function renderActivity(activity, display) {
  document.querySelector("#activity-name").textContent = activity.name;
  document.querySelector("#instructions").textContent = activity.description;

  if (activity.id === "bubble") {
    showBubbles(display);
  } else if (activity.id === "gear") {
    showGear(display);
  } else if (activity.id === "toggle") {
    showToggle(display);
  }
}

// Initialize the arcade by setting up activity buttons and selecting the default activity.
// Select an activity and update the UI accordingly.

async function selectActivity(id, activities, buttons) {
  const status = document.querySelector("#status");
  const display = document.querySelector("#activity");
  buttons.forEach(button => {
    button.disabled = true;
    button.setAttribute("aria-pressed", "false");
  });
  display.replaceChildren();
  document.querySelector("#activity-name").textContent = "";
  document.querySelector("#instructions").textContent = "";
  status.textContent = "Loading…";

  try {
    // Wait for the Promise to resolve before building the controls.
    const activity = await loadActivity(id, activities);
    renderActivity(activity, display);
    buttons.forEach(button => {
      button.setAttribute("aria-pressed", button.dataset.id === activity.id);
    });
    status.textContent = "Ready";
  } catch (error) {
    status.textContent = error.message;
  } finally {
    // Restore selection after either success or failure.
    buttons.forEach(button => {
      button.disabled = false;
    });
  }
}

// Start the arcade by initializing activities and setting up event listeners for activity buttons.

function startArcade() {
  const activities = [
    { id: "bubble", name: "Bubble Pop", description: "Click each bubble to pop it." },
    { id: "gear", name: "Gear Spinner", description: "Click the gear to spin it." },
    { id: "toggle", name: "Toggle Switch", description: "Click the switch to turn it on or off." }
  ];
  const buttons = document.querySelectorAll(".fidget-controls button");
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      selectActivity(button.dataset.id, activities, buttons);
    });
  });
  selectActivity("bubble", activities, buttons);
}

startArcade();
