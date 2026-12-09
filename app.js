const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Hello! My Node.js application is running on AWS EC2.');
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000');
});
