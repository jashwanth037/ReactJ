const http = require("http");

// const server = http.createServer((req, res) => {

// if (req.url === '/') {
//     res.end("Home");
// }
// else if (req.url === '/about') {
//     res.end("About");
// }
// else {
//     res.end("404 Not Found");
// }



// });

const url = require("url");

http.createServer((req, res) => {
    const parsedURL = url.parse(req.url, true);

    res.end(JSON.stringify(parsedURL.query));
}).listen(3000);

// server.listen(3000, () => {
//     console.log("Server running at http://localhost:3000");
// });