const userModel = require("../models/user");
const bcrypt = require("bcrypt")
exports.isUserExist = async (email,password)=>{
     try {
        const user = await userModel.findOne({email})
        const status = await bcrypt.compare(password,user.password)
        
        if (user) {
            return user; 
        } else {
            return {message:"invalid credencial"}
        }
    } catch (error) {
        throw Error(error.message)
    }
}



exports.getUserByEmail = async (req,res)=>{
    try {
        const email = req.params.email;
        const user = await userModel.findOne({email})
        res.json(user)
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message })
    }
}
exports.addUser = async (req,res)=>{
    try {
        const body = req.body
        const newPass = await bcrypt.hash(body.password,10)
        body.password = newPass
        const inserted = await userModel.create(body)
        // console.log(req);
       return  res.status(201).json({ message: "user added", user: inserted })
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "add user: " + error.message })
    }
}

