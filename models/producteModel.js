const mongoose  = require("mongoose")

const userSchema = new mongoose.Schema({
    product:{
        type:String,
        required:true

    }
})
const userModel = mongoose.model("starproduct",userSchema)
module.exports = userModel;