const socket = io();

// contenedor de mensajes
const list = document.getElementById("messages");
const input = document.getElementById("m");
const sendBtn = document.getElementById("send");

// historial
socket.on("history", (msgs) => {
  msgs.forEach(addMessage);
});

// mensajes nuevos
socket.on("chat message", (msg) => addMessage(msg));

// enviar mensaje
sendBtn.onclick = () => {
  const text = input.value;
  if (!text) return;
  socket.emit("chat message", text);
  input.value = "";
};

function addMessage(m) {
  const li = document.createElement("li");
  li.innerHTML = `<strong>${m.user}:</strong> ${m.text}`;
  list.appendChild(li);
}