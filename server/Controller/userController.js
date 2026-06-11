const users = require('../Models/userModel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

exports.registerController = async (req, res) => {
    console.log("inside registerController");

    const { name, email, password } = req.body

    try {
        const exitingUser = await users.findOne({ email })
        if (exitingUser) {
            res.status(401).json("Alredy exits users")
        }
        else {
            const encrptedPassword = await bcrypt.hash(password, 10)
            const newuser = new users({ name, email, password: encrptedPassword })
            await newuser.save()
            res.status(200).json(newuser)
        }
    }
    catch (err) {
        res.status(500).json(err)
    }

}


exports.loginController = async (req, res) => {
    console.log("inisde  loginController");
    const { email, password } = req.body
    console.log(email, password);


    try {
        const exitinglogin = await users.findOne({ email })
        if (exitinglogin) {

            const isPswdMatch = await bcrypt.compare(password, exitinglogin.password)
            if (isPswdMatch) {
                const token = jwt.sign({ UserId: exitinglogin._id }, process.env.jwt_password)
                res.status(200).json({ user: exitinglogin, token })


            }
            else {
                res.status(404).json("Invalid email/password")
            }
        }
        else {
            res.status(404).json("Invalid email/password ")
        }
    }
    catch (err) {
        res.status(500).json(err)
    }

}


// profile image updation


exports.profileUpdateController = async (req, res) => {
    console.log("inisde  profileUpdateController");
    const { profilePic } = req.body

    const userId = req.userId

    try {
        const userprofile = await users.findById({ _id: userId })
        userprofile.profile = profilePic
        await userprofile.save()
        res.status(200).json(userprofile)
    }
    catch (err) {
        res.status(500).json(err)
    }

}


exports.getAllUserController = async (req, res) => {
    console.log("inisde  getAllUserController");
   

    try {
        const userList = await users.find({ role: "User" })
        
        res.status(200).json(userList)
    }
    catch (err) {
        res.status(500).json(err)
    }

}