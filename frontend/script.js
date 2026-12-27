
// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const chatMessages = document.getElementById("chat-messages");
const sendButton = document.getElementById("send-button");


// ==========================================
// 2. CREATE A UNIQUE CHAT SESSION
// ==========================================

const sessionId = crypto.randomUUID();


// ==========================================
// 3. DISPLAY CHAT MESSAGES
// ==========================================

function displayMessage(message, sender) {

    const messageElement = document.createElement("div");

    messageElement.classList.add("message");

    if (sender === "user") {

        // Display user's message
        messageElement.classList.add("user-message");
        messageElement.textContent = message;

    } else {

        // Display Santa's message
        messageElement.classList.add("santa-message");

        // Convert Markdown into HTML
        const formattedMessage = marked.parse(message);

        // Sanitize HTML for safety
        messageElement.innerHTML = DOMPurify.sanitize(formattedMessage);
    }

    // Add message to chat
    chatMessages.appendChild(messageElement);

    // Scroll to latest message
    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// ==========================================
// 4. CREATE SANTA'S TYPING INDICATOR
// ==========================================

function showTypingIndicator() {

    const typingIndicator = document.createElement("div");

    typingIndicator.classList.add("message", "santa-message", "typing-indicator");

    typingIndicator.textContent = "🎅 Santa is thinking... 🎄";

    chatMessages.appendChild(typingIndicator);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    return typingIndicator;
}


// ==========================================
// 5. HANDLE CHAT FORM SUBMISSION
// ==========================================

chatForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const message = userInput.value.trim();

    // Do not send empty messages
    if (message === "") {
        return;
    }

    // Display user's message
    displayMessage(message, "user");

    // Clear input field
    userInput.value = "";

    // Disable send button while waiting
    sendButton.disabled = true;
    sendButton.textContent = "Santa is thinking...";

    // Show typing indicator
    const typingIndicator = showTypingIndicator();


    // ======================================
    // 6. SEND MESSAGE TO FASTAPI BACKEND
    // ======================================

    try {

        const response = await fetch("http://127.0.0.1:8000/chat", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                session_id: sessionId
            })

        });


        // Check for server errors
        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }


        // ==================================
        // 7. RECEIVE SANTA'S RESPONSE
        // ==================================

        const data = await response.json();

        // Remove typing indicator
        typingIndicator.remove();

        // Display Santa's response
        displayMessage(data.reply, "santa");


    } catch (error) {

        // Remove typing indicator if an error occurs
        typingIndicator.remove();

        console.error("Chat error:", error);

        // Display error message
        displayMessage(
            "Oh no! My Christmas magic is having trouble. Please try again! 🎅",
            "santa"
        );

    } finally {

        // Enable send button again
        sendButton.disabled = false;
        sendButton.textContent = "Send 🎄";

        // Focus on input field
        userInput.focus();

    }

});
