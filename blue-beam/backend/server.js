require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const connectDB = require('./config/db');
const adminRoutes = require('./routes/adminRoutes');
const clientRoutes = require('./routes/clientRoutes');
const downloadRoutes = require('./routes/downloadRoutes');
const Account = require('./models/Account');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());
connectDB();

// Routes
app.use('/api/admin', adminRoutes);
app.use('/api/client', clientRoutes);
app.use('/api/download', downloadRoutes);

// WebSocket Handling for Real-time Sync & Logs
io.on('connection', (socket) => {
  console.log(`📡 Device Connected: ${socket.id}`);

  // Join a room specific to this device ID if provided in handshake
  socket.on('join-device', (deviceId) => {
    socket.join(deviceId);
    console.log(`Device ${deviceId} joined room.`);
  });

  // Handle incoming logs from clients
  socket.on('push-log', ({ deviceId, message }) => {
    const logEntry = { deviceId, message, timestamp: new Date() };
    // Save to DB (async fire-and-forget for speed)
    const Log = require('./models/Log');
    new Log(logEntry).save().catch(console.error);
    
    // Broadcast to Admin Panel in real-time
    io.to('admin-room').emit('new-log', logEntry);
  });

  socket.on('disconnect', () => {
    console.log(`📡 Device Disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Blue Beam Server running on port ${PORT}`));