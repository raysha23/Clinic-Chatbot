// ---------------- Elements ----------------
const chatWindow = document.getElementById("chat-window");
const userInput = document.getElementById("user-input");
const startButton = document.querySelector(".start-button button");
const startUI = document.querySelector(".start-ui");
const chatContainer = document.querySelector(".chat-container");

let viewedOptions = [];
let userData = {
  id: "",
  firstName: "",
  lastName: "",
  name: "",
  ageGroup: "",
  mainReason: "",
  symptoms: [],
  severity: "",
  duration: "",
  dailyHealth: {},
  risk: "",
};

// ---------------- Global Submit Button ----------------
const submitBtn = document.createElement("button");
submitBtn.className = "option-btn";
submitBtn.innerText = "Submit";
submitBtn.style.display = "none"; // hidden initially
userInput.appendChild(submitBtn);

// ---------------- Utility Functions ----------------
function addMessage(text, sender = "bot") {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);

  if (sender === "bot") {
    const avatar = document.createElement("img");
    avatar.src = "images/bot-logo.png";
    avatar.classList.add("bot-avatar");
    msg.appendChild(avatar);

    const msgText = document.createElement("span");
    msgText.innerText = text;
    msg.appendChild(msgText);
  } else {
    msg.innerText = text;
  }

  chatWindow.appendChild(msg);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function clearInput() {
  userInput.innerHTML = "";
  userInput.appendChild(submitBtn); // keep global submit
}

function resetSession() {
  userData = {
    id: "",
    firstName: "",
    lastName: "",
    name: "",
    ageGroup: "",
    mainReason: "",
    symptoms: [],
    severity: "",
    duration: "",
    dailyHealth: {},
    risk: "",
  };
  viewedOptions = [];
  chatWindow.innerHTML = "";
  chatContainer.style.display = "none";
  startUI.style.display = "grid";
}

// ---------------- Start Chat ----------------
startButton.addEventListener("click", () => {
  startUI.style.display = "none";
  chatContainer.style.display = "flex";
  mainMenu();
});

// ---------------- Main Menu ----------------
function mainMenu() {
  clearInput();
  submitBtn.style.display = "none";

  addMessage(
    "Hello! Welcome to the Campus Clinic Assistant. How can I assist you today?",
  );

  const options = ["Start Health Check", "Clinic Hours", "Clinic Location"];
  options.forEach((opt) => {
    if (!viewedOptions.includes(opt)) {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.innerText = opt;
      btn.onclick = () => {
        addMessage(opt, "user");
        viewedOptions.push(opt);

        if (opt === "Start Health Check") stepStudentID();
        if (opt === "Clinic Hours") showClinicHours();
        if (opt === "Clinic Location") showClinicLocation();
      };
      userInput.appendChild(btn);
    }
  });

  const endBtn = document.createElement("button");
  endBtn.className = "option-btn";
  endBtn.innerText = "End Session";
  endBtn.onclick = resetSession;
  userInput.appendChild(endBtn);
}

// ---------------- Clinic Info ----------------
function showClinicHours() {
  clearInput();
  submitBtn.style.display = "none";

  addMessage(`Campus Clinic Hours:
- Monday to Friday: 8:00 AM – 5:00 PM
- Break: 12:00 PM – 1:00 PM
- Emergencies: 24/7 via nurse call`);
  showNextOptions();
}

function showClinicLocation() {
  clearInput();
  submitBtn.style.display = "none";

  addMessage(`Campus Clinic Location:
- Main Building, 2nd Floor, Room 210`);
  showNextOptions();
}

function showNextOptions() {
  clearInput();
  submitBtn.style.display = "none";

  addMessage("What would you like to do next?");
  const remaining = [
    "Start Health Check",
    "Clinic Hours",
    "Clinic Location",
  ].filter((opt) => !viewedOptions.includes(opt));

  remaining.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = opt;
    btn.onclick = () => {
      addMessage(opt, "user");
      viewedOptions.push(opt);

      if (opt === "Start Health Check") stepStudentID();
      if (opt === "Clinic Hours") showClinicHours();
      if (opt === "Clinic Location") showClinicLocation();
    };
    userInput.appendChild(btn);
  });

  const endBtn = document.createElement("button");
  endBtn.className = "option-btn";
  endBtn.innerText = "End Session";
  endBtn.onclick = resetSession;
  userInput.appendChild(endBtn);
}

// ---------------- Health Check Flow ----------------

// --- Student ID Step ---
function stepStudentID() {
  clearInput();
  submitBtn.style.display = "inline-block";
  addMessage("Please enter your Student ID (Format: 23-2001971):");

  const container = document.createElement("div");
  container.className = "student-id-container";
  container.style.display = "flex";
  container.style.gap = "5px";
  userInput.appendChild(container);

  const boxes = [];
  // 2 boxes for YY
  for (let i = 0; i < 2; i++) {
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 1;
    input.className = "id-box";
    input.oninput = () => {
      input.value = input.value.replace(/[^0-9]/g, "");
      if (input.value.length === 1 && i < 1) boxes[i + 1].focus();
    };
    input.onkeydown = (e) => {
      if (e.key === "Backspace" && input.value === "" && i > 0)
        boxes[i - 1].focus();
    };
    container.appendChild(input);
    boxes.push(input);
  }

  const dash = document.createElement("span");
  dash.innerText = "-";
  dash.style.margin = "0 5px";
  container.appendChild(dash);

  // 7 boxes for numeric part
  for (let i = 2; i < 9; i++) {
    const input = document.createElement("input");
    input.type = "text";
    input.maxLength = 1;
    input.className = "id-box";
    input.oninput = () => {
      input.value = input.value.replace(/[^0-9]/g, "");
      if (input.value.length === 1 && i < 8) boxes[i + 1].focus();
    };
    input.onkeydown = (e) => {
      if (e.key === "Backspace" && input.value === "" && i > 2)
        boxes[i - 1].focus();
    };
    container.appendChild(input);
    boxes.push(input);
  }

  // --- Attach handler to global submit button ---
  submitBtn.onclick = () => {
    const id = boxes.map((b) => b.value).join("");
    if (id.length !== 9) {
      alert("Please fill in all boxes correctly.");
      return;
    }
    userData.id = id.slice(0, 2) + "-" + id.slice(2);
    addMessage(userData.id, "user");
    stepName("first");
  };
}

// --- Name Step ---
function stepName(part = "first") {
  clearInput();
  submitBtn.style.display = "inline-block";

  if (part === "first") addMessage("Please enter your First Name:");
  else addMessage("Please enter your Last Name:");

  const input = document.createElement("input");
  input.placeholder = part === "first" ? "e.g., Maria" : "e.g., Santos";
  userInput.appendChild(input);

  submitBtn.onclick = () => {
    const name = input.value.trim();
    const nameRegex = /^[A-Za-z]{2,20}$/;
    if (!nameRegex.test(name)) {
      alert("Please enter a valid name (letters only, 2–20 characters).");
      return;
    }

    if (part === "first") {
      userData.firstName = name;
      addMessage(name, "user");
      stepName("last");
    } else {
      userData.lastName = name;
      addMessage(name, "user");
      userData.name = `${userData.firstName} ${userData.lastName}`;
      stepAge();
    }
  };
}

// --- Age Step ---
function stepAge() {
  clearInput();
  submitBtn.style.display = "inline-block";

  addMessage("Please enter your Age (18–70):");

  const div = document.createElement("div");
  div.style.display = "flex";
  div.style.justifyContent = "center";
  div.style.alignItems = "center";
  div.style.gap = "10px";
  userInput.appendChild(div);

  const input = document.createElement("input");
  input.type = "number";
  input.min = 18;
  input.max = 70;
  input.placeholder = "e.g., 21";
  input.style.width = "80px";
  input.style.padding = "10px";
  input.style.borderRadius = "5px";
  input.style.border = "1px solid #ccc";
  input.style.fontSize = "14px";

  const label = document.createElement("span");
  label.innerText = "year(s) old";
  label.style.fontSize = "14px";
  label.style.fontWeight = "600";
  label.style.color = "#001ea2";

  div.appendChild(input);
  div.appendChild(label);

  submitBtn.onclick = () => {
    const age = parseInt(input.value.trim());
    if (isNaN(age) || age < 18 || age > 70) {
      alert("Please enter a valid age between 18 and 70.");
      return;
    }
    userData.ageGroup = age;
    addMessage(`${age} year(s) old`, "user");
    stepMainReason();
  };
}

function stepSymptoms() {
  clearInput();
  addMessage("Which symptoms are you experiencing?");

  const options = [
    "Fever",
    "Cough / Cold",
    "Headache",
    "Stomach Pain",
    "Difficulty Breathing",
    "None",
  ];

  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = opt;
    btn.onclick = () => {
      if (opt === "None") userData.symptoms = ["None"];
      else userData.symptoms = [opt];

      addMessage(opt, "user");
      stepSeverity();
    };
    userInput.appendChild(btn);
  });
}

function stepSeverity() {
  clearInput();
  addMessage("How severe are your symptoms?");

  ["A little", "Somewhat", "A lot"].forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = opt;
    btn.onclick = () => {
      userData.severity = opt;
      addMessage(opt, "user");
      stepDuration();
    };
    userInput.appendChild(btn);
  });
}

function stepDuration() {
  clearInput();
  addMessage("How long have you been experiencing the symptoms?");

  ["Less than 1 day", "1–3 days", "More than 3 days"].forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = opt;
    btn.onclick = () => {
      userData.duration = opt;
      addMessage(opt, "user");
      stepDailyHealth();
    };
    userInput.appendChild(btn);
  });
}

function stepDailyHealth() {
  clearInput();
  addMessage("Are you eating properly?");

  yesNo("eating", () => {
    addMessage("Are you sleeping at least 6 hours?");
    yesNo("sleeping", () => {
      addMessage("Are you drinking enough water?");
      yesNo("hydration", calculateRisk);
    });
  });
}

function yesNo(field, next) {
  clearInput();

  ["Yes", "No"].forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.innerText = opt;
    btn.onclick = () => {
      userData.dailyHealth[field] = opt;
      addMessage(opt, "user");
      next();
    };
    userInput.appendChild(btn);
  });
}

// ---------------- Risk Logic ----------------
function calculateRisk() {
  clearInput();

  let risk = "Low";

  if (
    userData.severity === "A lot" ||
    userData.duration === "More than 3 days" ||
    userData.symptoms.includes("Difficulty Breathing")
  ) {
    risk = "High";
  } else if (
    userData.severity === "Somewhat" ||
    userData.duration === "1–3 days"
  ) {
    risk = "Moderate";
  }

  userData.risk = risk;

  let emoji = risk === "Low" ? "🟢" : risk === "Moderate" ? "🟡" : "🔴";
  addMessage(`${emoji} Risk Level: ${risk}`);

  showSummary();
}

// ---------------- Summary + Guidance ----------------
function showSummary() {
  clearInput();

  addMessage(
    `Student ID: ${userData.id}
Name: ${userData.name}
Main Reason: ${userData.mainReason}
Symptoms: ${userData.symptoms.join(", ")}
Severity: ${userData.severity}
Duration: ${userData.duration}
Daily Health:
- Eating: ${userData.dailyHealth.eating}
- Sleeping: ${userData.dailyHealth.sleeping}
- Hydration: ${userData.dailyHealth.hydration}`,
  );

  if (userData.risk === "Low") {
    addMessage(
      "Based on your responses, home monitoring is suggested. If you decide to visit the clinic, please notify the clinic below.",
    );
  } else {
    addMessage(
      "A clinic visit is recommended. Please register your intended visit below.",
    );
  }

  const notifyBtn = document.createElement("button");
  notifyBtn.className = "option-btn";
  notifyBtn.innerText = "Notify Clinic of Intended Visit";
  notifyBtn.onclick = () => {
    addMessage("✔ Clinic has been notified of your intended visit.");
  };
  userInput.appendChild(notifyBtn);

  const endBtn = document.createElement("button");
  endBtn.className = "option-btn";
  endBtn.innerText = "End Session";
  endBtn.onclick = resetSession;
  userInput.appendChild(endBtn);
}
