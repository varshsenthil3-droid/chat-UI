function sendMessage() {
  const input = document.getElementById("msgInput");
  const chatBody = document.getElementById("chatBody");

  if (input.value.trim() === "") return;

  // Create message
  const msg = document.createElement("div");
  msg.classList.add("message", "sent");

  msg.innerHTML = `
    <p>${input.value}</p>
    <span>${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
  `;

  chatBody.appendChild(msg);
  input.value = "";
  chatBody.scrollTop = chatBody.scrollHeight;

  // Auto reply
  setTimeout(() => {
    const reply = document.createElement("div");
    reply.classList.add("message", "received");
    reply.innerHTML = `
      <p>Nice 😊</p>
      <span>${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
    `;
    chatBody.appendChild(reply);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 1000);
}
