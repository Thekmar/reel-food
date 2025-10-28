// To Start Server 

require('dotenv').config();// this line is very important inorder to use jwt_sercet token controllers from env file if we fail to include we will receive undefined error
const app = require('./src/app');
const connectDB = require('./src/db/db')

connectDB();

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
})