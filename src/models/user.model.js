const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    username:{
        type:String,
        required:[true,"Username is required"],
        unique:[true,"Username already taken"]
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:[true,"Account alredy exists with this email address"],
    },
    password:{
        type:String,
        required:[true,"Password is required"]
    }

});

const userModel = mongoose.model("users",userSchema);

module.exports = userModel;