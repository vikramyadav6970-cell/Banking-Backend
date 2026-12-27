const userModel = require("../models/user.model")
const jwt = require("jsonwebtoken")
const emailService = require("../services/email.service")


/**
 * - User register controller
 * - POST /api/auth/register
 */
async function userRegisterController(req, res){
    const {email, password, name} = req.body

    const isEmailAlreadyExists = await userModel.findOne({
        email: email
    })

    if(isEmailAlreadyExists){
        return res.status(422).json({
            message: "User already exists with email.",
            status: "failed"
        })
    }

    const user = await userModel.create({
        email, password, name
    })

    const token = jwt.sign({ userId: user._id}, process.env.JWT_SECRET, { expiresIn: "3d"})

    res.cookie("token", token)

    res.status(201).json({
        user: {
            _id: user._id,
            email: user.email,
            name: user.name
        }
    })

    await emailService.sendRegistrationEmail(user.email,user.name)

}

/**
 * - User Login Controller
 * - POST /api/auth/login
 */

async function userLoginController(req,res) {

    const {email, password} = req.body

    const user = await userModel.findOne({email}).select("+password")

    if(!user){
        return res.status(401).json({message: "user does not exists"})
    }

    //const isMatch = await bcrypt.compare(password, user.password)
    // instead of above code we will use the method that we have created inside userModel
   const isValidPassword = await user.comparePassword(password)

    if(!isValidPassword){
        return res.status(401).json({message: "Invalid password"})
    }

    const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET)
    res.cookie("token", token)

    res.status(200).json({
        message: "User login successfully",
        user: {
            name: user.name,
            email: user.email
        }
    })


}

module.exports = {
    userRegisterController, 
    userLoginController
}