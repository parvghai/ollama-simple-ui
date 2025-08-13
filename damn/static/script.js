// Wait for the DOM to fully load before executing event listeners
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("send-btn").addEventListener("click", sendMessage);
    document.getElementById("export-btn").addEventListener("click", exportChat);
    document.getElementById("model-select").addEventListener("change", updateModel);

    document.getElementById("userInput").addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();
            sendMessage();
        }
    });
});

let currentModel = "llama3"; // Default model

function updateModel() {
    let selectedModel = document.getElementById("model-select").value;
    showLoading("Switching model...");

    fetch("/set_model", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: selectedModel })
    })
    .then(response => response.json())
    .then(data => {
        currentModel = selectedModel;
        hideLoading();
    })
    .catch(error => {
        console.error("Error:", error);
        hideLoading();
    });
}

function sendMessage() {
    let inputBox = document.getElementById("userInput");
    let chatBox = document.getElementById("chatBox");
    let message = inputBox.value.trim();

    if (message === "") return;

    chatBox.innerHTML += `<div class='chat-bubble user-bubble'>${message}</div>`;
    chatBox.innerHTML += `<div class='chat-bubble bot-bubble' id="loading">Typing... 0%</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
    inputBox.value = "";

    let progress = 0;
    let interval = setInterval(() => {
        progress += 10;
        if (progress >= 100) {
            clearInterval(interval);
        } else {
            document.getElementById("loading").innerText = `Typing... ${progress}%`;
        }
    }, 300);

    fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: message, model: currentModel })
    })
    .then(response => response.json())
    .then(data => {
        clearInterval(interval);
        document.getElementById("loading").remove();

        let botResponse = formatResponse(data.response);
        chatBox.innerHTML += `<div class='chat-bubble bot-bubble'>${botResponse}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    })
    .catch(error => {
        clearInterval(interval);
        document.getElementById("loading").remove();
        chatBox.innerHTML += `<div class='chat-bubble bot-bubble'>Error: Failed to get a response</div>`;
        console.error("Error:", error);
    });
}

// Helper function to escape HTML special characters
function escapeHTML(str) {
    var p = document.createElement("p");
    p.appendChild(document.createTextNode(str));
    return p.innerHTML;
}

// Format response to maintain paragraphs and steps
function formatResponse(response) {
    // Escape HTML to prevent XSS, but do it carefully to preserve intentional HTML
    let escapedResponse = response.replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // Convert newlines to <br> for paragraphs
    let withParagraphs = escapedResponse.replace(/\n/g, "<br>");

    // Find and format ordered lists
    let formattedResponse = withParagraphs.replace(/((?:<br>|^)\s*\d+\.\s+.*(?:\n|(<br>))*)/g, (match) => {
        let listItems = match.trim().split(/<br>|\n/).filter(line => line.trim().length > 0);
        if (listItems.length > 1) {
            let listHTML = listItems.map(item => `<li>${item.replace(/^\s*\d+\.\s*/, '')}</li>`).join('');
            return `<ol>${listHTML}</ol>`;
        }
        return match; // Return original match if it's not a list
    });

    return formattedResponse;
}


function exportChat() {
    fetch("/export")
    .then(response => response.blob())
    .then(blob => {
        let link = document.createElement("a");
        link.href = window.URL.createObjectURL(blob);
        link.download = "chat.txt";
        link.click();
    })
    .catch(error => console.error("Export failed:", error));
}

function showLoading(text) {
    document.getElementById("loading-text").innerText = text;
    document.getElementById("loading-container").style.display = "block";
}

function hideLoading() {
    document.getElementById("loading-container").style.display = "none";
}
