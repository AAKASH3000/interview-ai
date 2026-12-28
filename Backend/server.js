require("dotenv").config();
const app = require("./src/app.js");
const connectToDB = require("./src/config/database.js");
const {resume, selfDescription, jobDescription } = require("./src/services/temp.js");
const  generateInterviewReport  = require('./src/services/ai.service.js');

//
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
//

connectToDB();
generateInterviewReport({resume,selfDescription,jobDescription})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});