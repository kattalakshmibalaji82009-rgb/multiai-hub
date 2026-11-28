
function sendMessage() {
    const input = document.getElementById("userInput");
    const messages = document.getElementById("messages");

    const question = input.value.trim();

    if (question === "") {
        return;
    }

    const userMessage = document.createElement("div");

    userMessage.className = "user-message";
    userMessage.textContent = question;

    messages.appendChild(userMessage);

    input.value = "";

    const reply = document.createElement("div");

    reply.className = "ai-message";
    reply.textContent =
        "Your AI connection will be added in a future step.";

    messages.appendChild(reply);
}




