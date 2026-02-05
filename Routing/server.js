const http = require('http');
const fs = require('fs');
const path = require('path');

function serverHTML(res, fileName) {
    fs.readFile(path.join(__dirname, fileName), (err, data) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' })
            res.end('<h1>404 Not Found</h1>')
        }
        else {
            res.writeHead(200, { 'Content-Type': 'text/html' })
            res.end(data)
        }
    })
}
const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/') {
        serverHTML(res, 'home.html')
    }

    else if (req.method === 'GET' && req.url === '/about') {
        serverHTML(res, 'about.html')
    }
    else if (req.method === 'GET' && req.url === '/contact') {
        serverHTML(res, 'contact.html')
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/html' })
        res.end('<h1>404 Not Found</h1>')
    }
})

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
