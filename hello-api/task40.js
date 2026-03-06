const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {    
    res.sendFile(path.join(__dirname, 'chat.html'));
});

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('chat message', (msg) => {
        console.log(`Message from ${socket.id}: ${msg}`);
        io.emit('chat message', {
            userId: socket.id.substring(0, 5),
            text: msg,
            time: new Date().toLocaleTimeString()
        });
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

const port = 3000;
server.listen(port, () => {
    console.log(`Task 40 (Socket.io Chat) is running at http://localhost:${port}`);
    console.log(`Open http://localhost:${port} in multiple browser tabs to test.`);
});
