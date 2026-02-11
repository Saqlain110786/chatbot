async function sendMessage() {
    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");
    const userText = input.value.trim();

    if (!userText) return;

    // Add user message
    const userMessage = document.createElement("div");
    userMessage.classList.add("message", "user");
    userMessage.innerText = userText;
    chatBox.appendChild(userMessage);

    input.value = "";

    // Bot loading message
    const botMessage = document.createElement("div");
    botMessage.classList.add("message", "bot");
    botMessage.innerText = "Typing...";
    chatBox.appendChild(botMessage);

    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyC8IYDFaCASfmoQr2HzM8EnBTSZSq6nrFM",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            role: "user",
                            parts: [
                                { text: userText }
                            ]
                        }
                    ]
                })
            }
        );

        const data = await response.json();
        console.log(data);

        if (data.candidates && data.candidates.length > 0) {
            botMessage.innerText =
                data.candidates[0].content.parts[0].text;
        } else {
            botMessage.innerText = "No response from Gemini.";
        }

    } catch (error) {
        botMessage.innerText = "Error: " + error.message;
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}
