// For Creating a Server

const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const foodRoutes = require('./routes/food.routes')

const app = express();
// this is one middleware jo data ko readable banata hai, fir us data se kuch bhi kaam kr sakte
app.use(express.json()); //bydefault server req.body se data read nhi kr pata uske liye ye use krte hain.
app.use(cookieParser());

app.get("/", (req, res)=>{
    res.send("Welcome to Thekmar World");
})

app.use('/api/auth', authRoutes); // with this we make aware the server that some auth API's are existing 
app.use('/api/food', foodRoutes); // with this we make aware the server that some food API's are existing 

module.exports = app;
