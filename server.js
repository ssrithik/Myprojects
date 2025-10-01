const express = require('express');
const session = require('express-session');

const app = express();
const PORT = 3000;
app.use(
    session({
        secret: 'your_secret_key',
        resave : false,
        saveUninitialized : true,

        cookie : {maxAge:60000}
    })
);
app.get('/',(req,res) => {
    if(!req.session.message)
    {
        req.session.message = 'Hello';
        res.send(req.session.message);
    }else if(req.session.message === 'Hello')
    {
        setTimeout(()=>{
            req.send.message = 'World';
            res.send(req.session.message);
        },5000);
    }
    else
    {
        res.send(req.session.message);
    }

});
app.listen(PORT,()=>{
    console.log('Server is running on http://localhost:${PORT}');
});
