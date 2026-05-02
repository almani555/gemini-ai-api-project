const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

// Simpan histori percakapan
let conversation = [];

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  // Tampilkan pesan user
  appendMessage('user', userMessage);

  // Simpan ke conversation
  conversation.push({
    role: 'user',
    text: userMessage
  });

  input.value = '';

  // Tampilkan placeholder bot
  const thinkingMessage = appendMessage('bot', 'Thinking...');

  try {
    const res = await fetch('http://localhost:3000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ conversation })
    });

    if (!res.ok) {
      throw new Error('Server error');
    }

    const data = await res.json();

    // Support response atau result
    const aiReply = data.response || data.result;

    if (!aiReply) {
      thinkingMessage.textContent = 'Sorry, no response received.';
      return;
    }

    // Ganti "Thinking..." dengan jawaban AI
    thinkingMessage.textContent = aiReply;

    // Simpan jawaban AI ke conversation
    conversation.push({
      role: 'model',
      text: aiReply
    });

  } catch (err) {
    console.error(err);
    thinkingMessage.textContent = 'Failed to get response from server.';
  }
});

// Function append message
function appendMessage(sender, text) {
  const wrapper = document.createElement('div');
  wrapper.classList.add('message', sender);

  const bubble = document.createElement('div');
  bubble.classList.add('bubble');
  bubble.textContent = text;

  wrapper.appendChild(bubble);
  chatBox.appendChild(wrapper);

  chatBox.scrollTop = chatBox.scrollHeight;

  return bubble; // penting untuk update "Thinking..."
}