const http = require('http');
const server = http.createServer((req,res)=>{
    res.write('Hello,World!');
    res.end();
});
server.listen(1000,() => console.log('Server running on port 1000'));