let socket;
let username = "";
let typingTimeout;
let isTyping = false;

// Elements
const typingIndicator = document.getElementById("typingIndicator");

const modal = document.getElementById("onboardingModal");
const joinBtn = document.getElementById("joinBtn");
const usernameInput = document.getElementById("usernameInput");
const welcomeText = document.getElementById("welcomeText");
const userList = document.getElementById("userList");
const userCount = document.getElementById("userCount");
const messagesDiv = document.getElementById("messages");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

window.addEventListener("load", () => {
  const storedUser = localStorage.getItem("chatterup_user");

  if (storedUser) {
    username = storedUser;
    joinApplication();
  } else {
    modal.style.display = "flex";
  }
});

joinBtn.addEventListener("click", () => {
  const value = usernameInput.value.trim();
  if (!value) return alert("Enter your name");

  username = value;
  localStorage.setItem("chatterup_user", username);
  joinApplication();
});

function joinApplication() {
  modal.style.display = "none";
  welcomeText.textContent = `Welcome, ${username} 👋`;

  socket = io();

  socket.on("users-update", handleUsersUpdate);
  socket.on("chat-history", renderChatHistory);
  socket.on("new-message", renderMessage);

  socket.on("user-typing", (name) => {
    typingIndicator.textContent = `${name} is typing...`;
  });

  socket.on("user-stop-typing", () => {
    typingIndicator.textContent = "";
  });

  socket.on("system-message", renderSystemMessage);

  socket.emit("join-chat", {
    name: username,
    avatar: `https://ui-avatars.com/api/?name=${username}&background=random`,
  });
}

// Send message
sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  socket.emit("send-message", {
    username,
    avatar: `https://ui-avatars.com/api/?name=${username}&background=random`,
    text,
  });

  messageInput.value = "";
  typingIndicator.textContent = "";
}

messageInput.addEventListener("input", () => {
  if (!socket) return;

  if (!isTyping) {
    isTyping = true;
    socket.emit("typing", username);
  }

  clearTimeout(typingTimeout);

  typingTimeout = setTimeout(() => {
    isTyping = false;
    socket.emit("stop-typing", username);
  }, 1000);
});

// Render functions
function renderChatHistory(messages) {
  messagesDiv.innerHTML = "";
  messages.forEach(renderMessage);
}

function renderMessage(message) {
  const div = document.createElement("div");
  div.classList.add("message");

  div.innerHTML = `
    <img src="${message.avatar}" />
    <div class="message-content">
      <strong>${message.username}</strong>
      <p>${message.text}</p>
      <small>${new Date(message.createdAt).toLocaleTimeString()}</small>
    </div>
  `;

  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function handleUsersUpdate({ users, count }) {
  userList.innerHTML = "";

  users.forEach((user) => {
    const li = document.createElement("li");
    li.textContent = user.name;
    userList.appendChild(li);
  });

  userCount.textContent = count;
}

function renderSystemMessage(data) {
  const div = document.createElement("div");
  div.classList.add("system-message", data.type);

  div.textContent = data.text;

  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}
