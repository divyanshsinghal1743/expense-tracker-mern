const http = require('http');

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello from a basic Node.js server');
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ app: 'Expense Tracker', server: 'Node http module' }));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Page not found');
  }
});

server.listen(4000, () => console.log('Basic server running on port 4000'));