// Temu-botu.py: Gerçek zamanlı, geliştirilebilir Node.js sunucusu
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Basit API
app.get('/api/ping', (req, res) => {
  res.json({ message: 'pong', timestamp: Date.now() });
});

// Gerçek zamanlı bağlantı
io.on('connection', (socket) => {
  console.log('Bir kullanıcı bağlandı:', socket.id);
  socket.emit('welcome', { message: 'Gerçek zamanlı Temu-botu bağlantısı kuruldu!' });

  socket.on('mesaj', (data) => {
    console.log('Gelen mesaj:', data);
    // Tüm kullanıcılara yay
    io.emit('mesaj', { from: socket.id, ...data });
  });

  socket.on('disconnect', () => {
    console.log('Kullanıcı ayrıldı:', socket.id);
  });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`Temu-botu gerçek zamanlı sunucu çalışıyor: http://localhost:${PORT}`);
});
