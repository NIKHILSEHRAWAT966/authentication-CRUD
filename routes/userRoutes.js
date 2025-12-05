
const genToken = require("../config/token");
const {   addUser,  getUserByEmail,   isUserExist,  } = require("../controllers/usersController");
const { authMiddleware } = require("../middlewares/router/authMiddleware");
// const jwt = require("jsonwebtoken")
const router = require("express").Router()
router.post("/", addUser);
router.post("/login",async(req,res)=>{
    const {email,password}=req.body;
    const loggedInUser = await isUserExist(email,password)
    console.log(loggedInUser);
 if (loggedInUser._id) 
    {
        const token = genToken(loggedInUser._id)
        delete loggedInUser.password
        res.status(200).send({
            data:loggedInUser,
            token:token,
        })
    }
    else
    {
        return res.status(400).json({ message: "Invalid credentials" });
    }
});
router.use(authMiddleware);
router.get("/email/:email", getUserByEmail);
module.exports = router;