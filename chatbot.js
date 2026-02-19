const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");

// Predefined replies
const botReplies = {
  "hi": "Hello 👋 How can I help you?",
  "hello": "Hi there! 😊",
  "how are you": "I'm doing great! What about you?",
  "your name": "I am your Smart ChatBot 🤖",
  "who are you": "I am an AI chatbot created by Farid Khan.",
  "help": "Sure! I can answer your basic questions.",
  "bye": "Goodbye 👋 Have a nice day!",
  "thank you": "You're welcome 😊",
  "what is html": "HTML stands for HyperText Markup Language.",
  "what is css": "CSS is used to style web pages.",
  "what is javascript": "JavaScript makes websites interactive."
};

// Enter key support
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

// Send message
function sendMessage() {
  let text = userInput.value.trim().toLowerCase();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  setTimeout(() => {
    const reply = getBotReply(text);
    addMessage(reply, "bot");
  }, 500);
}

// Add message to chat
function addMessage(text, sender) {
  let div = document.createElement("div");
  div.className = `message ${sender}`;
  div.innerText = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Get predefined reply
function getBotReply(userText) {
  for (let key in botReplies) {
    if (userText.includes(key)) {
      return botReplies[key];
    }
  }
  return "Sorry 🤖 I didn't understand that. Try asking something else.";
}

// Voice input
function startVoice() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = "en-US";
  recognition.start();

  recognition.onresult = (event) => {
    userInput.value = event.results[0][0].transcript;
    sendMessage();
  };
}