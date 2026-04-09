// File path: js/assessment.js

const states = {
  "not-urgent": {
    title: "Not Urgent",
    icon: "✓",
    main: "Your symptoms appear to be mild. Rest, stay hydrated, and monitor your symptoms.",
    sub: "Self-care at home is recommended. Visit the clinic if symptoms worsen.",
  },
  "moderate": {
    title: "Moderate Priority",
    icon: "⚠",
    main: "Your symptoms require attention. Consider scheduling a clinic visit soon.",
    sub: "We recommend visiting the clinic within the next 24-48 hours.",
  },
  "urgent": {
    title: "Urgent Attention Needed",
    icon: "!",
    main: "Your symptoms require immediate medical attention. Please visit the clinic as soon as possible.",
    sub: "Visit the clinic immediately or seek emergency care if symptoms worsen.",
  },
};

// --- SET STATE UI ---
function setState(type) {
  const data = states[type];
  document.body.setAttribute("data-state", type);

  document.getElementById("title").innerText = data.title;
  document.getElementById("icon").innerText = data.icon;
  document.getElementById("main-msg").innerText = data.main;
  document.getElementById("sub-msg").innerText = data.sub;
}

// --- LOAD DATA FROM HEALTH CHECK ---
document.addEventListener("DOMContentLoaded", () => {
  const data = JSON.parse(localStorage.getItem("healthData"));

  if (!data) {
    // Default state if no data
    setState("not-urgent");
    return;
  }

  // --- Fill Summary ---
  document.getElementById("sum-symp").innerText = data.symptoms.join(", ");
  document.getElementById("sum-sev").innerText = data.severity;
  document.getElementById("sum-dur").innerText = data.duration;
  document.getElementById("sum-slp").innerText =
    data.sleep === "Yes" ? "Good" : "Poor";
  document.getElementById("sum-eat").innerText =
    data.meals === "Yes" ? "Good" : "Poor";
  document.getElementById("sum-hyd").innerText =
    data.water === "Yes" ? "Good" : "Poor";

  // --- TRIAGE LOGIC ---
  let state = "urgent"; // default state

  if (
    data.severity.includes("Serious") || // if using simple terms
    data.severity.includes("Severe") ||
    data.symptoms.includes("Difficulty Breathing")
  ) {
    state = "urgent";
  } else if (
    data.severity.includes("Medium") ||
    data.severity.includes("Moderate") ||
    data.duration === "2-3 days" ||
    data.duration === "More than 3 days"
  ) {
    state = "moderate";
  }

  setState(state);
});

// --- BUTTON EVENTS ---
document.addEventListener("DOMContentLoaded", () => {
  const backBtn = document.querySelector(".btn-secondary");
  const notifyClinicBtn = document.querySelector("#notify-clinic");

  // Back to Home
  backBtn.addEventListener("click", () => {
    window.location.href = "index.html";
  });

  // Notify Clinic Button
  notifyClinicBtn.addEventListener("click", () => {
    alert("Notifying clinic that you're coming...");
    // You can change this later
    // window.location.href = "schedule.html";
  });
});

// --- 🔥 MANUAL TESTING (VERY USEFUL FOR DEMO) ---
// You can open browser console and type:
// setManualState("urgent")

function setManualState(type) {
  setState(type);
}
