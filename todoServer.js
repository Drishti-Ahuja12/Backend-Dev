const http = require('http');
const url = require('url');

let todos = [];
let nextId = 1;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  res.setHeader('Content-Type', 'application/json');

  // GET all todos
  if (path === '/api/todos' && method === 'GET') {
    res.end(JSON.stringify(todos));
  }

  // POST new todo
  else if (path === '/api/todos' && method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const todo = JSON.parse(body);
      todo.id = nextId++;
      todos.push(todo);
      res.statusCode = 201;
      res.end(JSON.stringify(todo));
    });
  }

  // PUT update todo
  else if (path.match(/\/api\/todos\/\d+/) && method === 'PUT') {
    const id = parseInt(path.split('/')[3]);
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const updated = JSON.parse(body);
      const index = todos.findIndex(t => t.id === id);
      if (index !== -1) {
        todos[index] = { ...todos[index], ...updated };
        res.end(JSON.stringify(todos[index]));
      } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'Todo not found' }));
      }
    });
  }

  // DELETE todo
  else if (path.match(/\/api\/todos\/\d+/) && method === 'DELETE') {
    const id = parseInt(path.split('/')[3]);
    const index = todos.findIndex(t => t.id === id);
    if (index !== -1) {
      todos.splice(index, 1);
      res.end(JSON.stringify({ message: 'Todo deleted' }));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: 'Todo not found' }));
    }
  }

  // Not found
  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'Route not found' }));
  }
});

server.listen(3000, () => {
  console.log('TODO API running on http://localhost:3000');
});
