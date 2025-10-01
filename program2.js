const http = require('http');
const server = http.createServer((req,res) => {
    if(req.url === '/')
    {
        res.write('Welcome to Node.js Server');
        res.end();
    }
    else{
        res.write('404 not Found');
        res.end();
    }
});
server.listen(1200,() => console.log('Server running on http://localhost:1200'));