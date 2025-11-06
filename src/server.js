import http from 'http';
import dotenv from 'dotenv';

// In-memory storage for users
let users = [
  { id: "1", username: "Alice", age: 24, hobbies: ["reading"] },
  { id: "2", username: "Bob", age: 30, hobbies: ["gaming"] },
];

// Load environment variables
dotenv.config();

// Read port (fallback to 4000)
const PORT = process.env.PORT || 4000;

// Create server
const server = http.createServer((req, res) => {
    //console.log(req.url),
    console.log('Request URL:', req.url);
  console.log('Request Method:', req.method);
  console.log('Headers:', req.headers);
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ message: 'Server workskkk!' }));
});

// Start listening
server.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

// Handle startup errors (e.g., port in use)
server.on('error', (err) => {
  console.error('❌ Server error:', err.message);
});