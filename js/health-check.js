// File path: js/health-check.js
document.addEventListener("DOMContentLoaded", () => {
  const chatWindow = document.querySelector(".chat-window");

  // --- Utility to scroll chat to bottom ---
  const scrollToBottom = () => {
    chatWindow.scrollTop = chatWindow.scrollHeight;
  };

  // --- Add Bot Message ---
  const addBotMessage = (text) => {
    const msg = document.createElement("div");
    msg.classList.add("message", "bot-msg");
    msg.textContent = text;
    chatWindow.appendChild(msg);
    scrollToBottom();
  };

  // --- Add User Message ---
  const addUserMessage = (text) => {
    const msg = document.createElement("div");
    msg.classList.add("message", "user-msg");
    msg.textContent = text;
    chatWindow.appendChild(msg);
    scrollToBottom();
  };

  // --- Store answers ---
  const userAnswers = {
    name: "",
    symptoms: [],
    severity: "",
    duration: "",
    sleep: "",
    meals: "",
    water: "",
    emotional: [],
  };

  // --- Show input at bottom for full name ---
  const askName = () => {
    addBotMessage(
      "Hi Asianista, I am your health assistant. Before we go any further, may I ask your full name, please?",
    );

    const inputContainer = document.createElement("div");
    inputContainer.classList.add("name-input-container");

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Enter your full name";

    const submitBtn = document.createElement("button");
    submitBtn.classList.add("submit-btn");
    submitBtn.textContent = "Submit";

    inputContainer.appendChild(input);
    inputContainer.appendChild(submitBtn);
    chatWindow.appendChild(inputContainer);
    input.focus();
    scrollToBottom();

    const submitName = () => {
      const name = input.value.trim();
      if (!name) return alert("Please enter your full name");
      addUserMessage(name);
      inputContainer.remove();
      userAnswers.name = name;
      nextQuestion();
    };

    submitBtn.addEventListener("click", submitName);
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") submitName();
    });
  };

  // --- Questions & Options ---
  const questions = [
    {
      key: "symptoms",
      bot: "What are you experiencing? (Select all that apply)",
      options: [
        "Headache",
        "Fever",
        "Stomach Pain",
        "Cough",
        "Difficulty Breathing",
      ],
      multiSelect: true,
    },
    {
      key: "severity",
      bot: "How would you describe the severity of your symptoms?",
      options: [
        "Light (not too bad)",
        "Medium (bothers me)",
        "Serious (very hard to handle)",
      ],

      multiSelect: false,
    },
    {
      key: "duration",
      bot: "How long have you been experiencing these symptoms?",
      options: ["Started Today", "2-3 days", "More than 3 days"],
      multiSelect: false,
    },
    {
      key: "sleep",
      bot: "Let's check your wellness. Did you sleep enough last night?",
      options: ["Yes", "No"],
      multiSelect: false,
    },
    {
      key: "meals",
      bot: "Did you eat your meals on time?",
      options: ["Yes", "No"],
      multiSelect: false,
    },
    {
      key: "water",
      bot: "Are you drinking enough water today?",
      options: ["Yes", "No"],
      multiSelect: false,
    },
    {
      key: "emotional",
      bot: "Are there any personal or emotional issues affecting your health? (Select all that apply)",
      options: [
        "Family Problems",
        "Academic Stress",
        "Bullying",
        "Personal issues",
        "None",
      ],
      multiSelect: true,
    },
  ];

  let currentQ = 0;

  // --- Ask questions dynamically ---
  const nextQuestion = () => {
    if (currentQ >= questions.length) return finishChat();

    const q = questions[currentQ];
    addBotMessage(q.bot);

    const optionsContainer = document.createElement("div");
    optionsContainer.classList.add("options-container");
    const selectedOptions = new Set();

    q.options.forEach((optionText) => {
      const btn = document.createElement("button");
      btn.classList.add("option-btn");
      btn.textContent = optionText;

      btn.addEventListener("click", () => {
        if (q.multiSelect) {
          if (selectedOptions.has(optionText)) {
            selectedOptions.delete(optionText);
            btn.classList.remove("active");
          } else {
            selectedOptions.add(optionText);
            btn.classList.add("active");
          }
        } else {
          addUserMessage(optionText);
          userAnswers[q.key] = optionText;
          optionsContainer.remove();
          currentQ++;
          nextQuestion();
        }
      });

      optionsContainer.appendChild(btn);
    });

    chatWindow.appendChild(optionsContainer);

    if (q.multiSelect) {
      const doneContainer = document.createElement("div");
      doneContainer.classList.add("sticky-bottom");

      const doneBtn = document.createElement("button");
      doneBtn.textContent = "Done";
      doneBtn.classList.add("submit-btn");

      doneBtn.addEventListener("click", () => {
        if (selectedOptions.size === 0)
          return alert("Please select at least one option");
        addUserMessage([...selectedOptions].join(", "));
        userAnswers[q.key] = [...selectedOptions];
        optionsContainer.remove();
        doneContainer.remove();
        currentQ++;
        nextQuestion();
      });

      doneContainer.appendChild(doneBtn);
      chatWindow.appendChild(doneContainer);
    }

    setTimeout(() => scrollToBottom(), 100);
  };

  // --- Finish chat and redirect to assessment ---
  const finishChat = () => {
    addBotMessage(
      `Thank you ${userAnswers.name}! Your responses are recorded. Redirecting to assessment...`,
    );

    // Save to localStorage
    localStorage.setItem("healthData", JSON.stringify(userAnswers));

    // Redirect after a short delay
    setTimeout(() => {
      window.location.href = "assessment.html";
    }, 1500);
  };

  // --- Start chat ---
  askName();
});
