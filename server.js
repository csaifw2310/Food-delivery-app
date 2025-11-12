// Run Server
const app = require("./src/app");
const mongoDB = require("./src/db/db");
require('dotenv').config();


mongoDB();


app.listen(3000,()=>{
    console.log("Server is running  on port 3000")
});


