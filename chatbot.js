document.addEventListener('DOMContentLoaded', function () {
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatWindow = document.getElementById('chat-window');

  // Append a message bubble
  function appendMessage(text, sender) {
    const messageElem = document.createElement('div');
    messageElem.classList.add('message', sender);

    // Message text
    const textNode = document.createElement('span');
    textNode.textContent = text;
    messageElem.appendChild(textNode);

    // Optional timestamp
    const time = document.createElement('small');
    time.classList.add('text-muted', 'd-block', 'mt-1');
    time.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    messageElem.appendChild(time);

    chatWindow.appendChild(messageElem);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  // Typing indicator
  function showTypingIndicator() {
    const typingElem = document.createElement('div');
    typingElem.classList.add('typing', 'bot');
    typingElem.id = 'typing-indicator';
    typingElem.textContent = 'Bot is typing...';
    chatWindow.appendChild(typingElem);
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  function removeTypingIndicator() {
    const typingElem = document.getElementById('typing-indicator');
    if (typingElem) typingElem.remove();
  }

  // Simple bot logic
  function getBotReply(userMsg) {
    const lowerMsg = userMsg.toLowerCase();
    if (lowerMsg.includes('help')) {
      return "How can I assist you with your engineering tasks?";
    } else if (lowerMsg.includes('error')) {
      return "Could you please provide more details about the error?";
    } else if (lowerMsg.includes('project')) {
      return "I can help with project management, architecture, and debugging. What do you need?";
    }
    return "I'm here to help with any engineering questions you have.";
  }

  // Handle form submission
  chatForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const userMessage = chatInput.value.trim();
    if (userMessage === '') return;

    appendMessage(userMessage, 'user');
    chatInput.value = '';
    chatInput.focus();

    // Show typing indicator
    showTypingIndicator();

    // Simulate bot thinking
    setTimeout(() => {
      removeTypingIndicator();
      const botReply = getBotReply(userMessage);
      appendMessage(botReply, 'bot');
    }, 800);
  });

  // Allow Enter key to send
  chatInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      chatForm.dispatchEvent(new Event('submit'));
    }
  });
});