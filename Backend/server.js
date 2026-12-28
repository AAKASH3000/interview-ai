require("dotenv").config();
const app = require("./src/app.js");
const connectToDB = require("./src/config/database.js");
const {resume, selfDescription, jobDescription } = require("./src/services/temp.js");

//
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
//

connectToDB();


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});