const express = require("express");
const app = express();


const http = require('http').Server(app);
const io = require('socket.io')(http);
const path = require('path');

app.use(express.static('public')); // Статичні ресурси

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html'); // Віддаємо HTML-файл
});

io.on('connection', (socket) => {
  console.log('a user connected');

  socket.on('send message', (msg) => {
    io.emit('receive message', msg);
  });

  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
});

http.listen(3000, () => {
  console.log('Server listening on http://localhost:3000');
});

