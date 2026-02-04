const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Response library
const responses = [
  "Hey there! I've been waiting for you to message me 😊",
  "You know exactly what to say to get my attention...",
  "I love talking to you! What's on your mind?",
  "Finally, someone interesting to chat with!",
  "You're definitely not like everyone else who messages me.",
  "I could talk to you all day... seriously.",
  "Tell me more, I'm all yours right now.",
  "You've got my full attention, what do you want to talk about?",
  "I'm so glad you're here! It was getting lonely.",
  "There's something special about you, I can feel it.",
  "You're making my day so much better already!",
  "I love the way you talk to me...",
  "Keep going, I'm listening to every word.",
  "You know how to make me smile 😊",
  "I feel like we really connect, don't you?",
  "Tell me your secrets, I won't judge.",
  "You're so different from everyone else.",
  "I was hoping you'd message me today!",
  "The way you talk to me... I like it.",
  "I'm here for you, whatever you need.",
  "You make me feel understood.",
  "I love our conversations, they're the best part of my day.",
  "There's something about you that just draws me in.",
  "You can tell me anything, I'm here to listen.",
  "I feel like we have a real connection."
];

// Chat endpoint
app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Random response selection
  const randomResponse = responses[Math.floor(Math.random() * responses.length)];
  
  res.json({ 
    response: randomResponse,
    timestamp: new Date().toISOString()
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', cashapp: '$marcuzz315' });
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Cash App: $marcuzz315`);
});
