const express = require('express')
const userModel = require('../models/userModel')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const blacklistModel = require("../models/blacklistModel")
const crypto = require('crypto')
const sendEmail = require('../services/emailService')
const errorHandler = require("../middlewares/errorHandler")

async function userRegisterController(req,res){

    const {name,email,password,role} = req.body;

    if(!name || !email || !password){
        return res.status(400).json({
            message : "All fields are mandatory to create an account",
            success : false
        })
    }


    const isExists = await userModel.findOne({email})

    if(isExists){
        return res.status(409).json({
            message : "Account with this email already exists",
            success : false
        })
    }

    const user = await userModel.create({
        name,email,password,role
    })


    const token = jwt.sign({ id: user._id, role: user.role , name: user.name},process.env.JWT_SECRET,{expiresIn: '2d'})

    
    res.cookie("token",token);


    return res.status(201).json({
        message : "Account created Successfully",
        name,
        email,
        role
    })

}

async function userLoginController(req,res){

    const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            message  : "Email and Password are required for login",
            success: false
        })
    }

    const user = await userModel.findOne({email}).select('+password');

    if(!user){
        return res.status(401).json({
            message : "Email does not exists, please try register first",
            success : false
        })
    }

   const isMatch = await bcrypt.compare(password, user.password);

   if(!isMatch){

    return res.status(401).json({
        message : "Either email or password is incorrect",
        success: false,
    })

   }

    


    const token = jwt.sign({id:user._id, name : user.name, role: user.role},process.env.JWT_SECRET,{expiresIn : "2d"})

    

   
    

    res.cookie("token",token);

    return res.status(200).json({
        message : "User successfully logged in",
        token
    })

}


async function userLogoutController(req,res){

   const token = req.cookies.token || req.headers.authorization?.split(" ")[ 1 ]

   if(!token){
    return res.status(200).json({
        message : "User logged out Successfully",
        success : true
    })
   }

   await blacklistModel.create({
    token : token
   })

   res.clearCookie("token")

     return res.status(200).json({
        message: "User logged out successfully"
    })

}

async function forgotPassword(req,res){

    try{

        const {email} = req.body;
        const user = await userModel.findOne({email})

        if(!user){
            return res.status(404).json({
                message : "User with this email does not exists",
                success : false
            })
        }

        //Generate random token
        const resetToken = crypto.randomBytes(20).toString('hex')

        //Token ko hash krke database me save kro
        user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex')

        //Expire token time set kro (10 minutes)
        user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

        await user.save();

        //email ke liye link bnao aur use bhejo
        const resetUrl = `http://localhost:3000/reset-password/${resetToken}`

        const message = `To reset password click on this link : ${resetUrl}`

        try{
            await sendEmail(user.email,"Password reset request message",message)
            return res.status(200).json({
                message : "Link Successfully sent to email to reset password",
                success : true
            })

        }catch(err){
            user.resetPasswordToken = undefined;
            user.resetPasswordExpire = undefined;
            await user.save();
            return res.status(500).json({
                message : err.message,
                success : false
            })
        }


    }catch(err){
        return res.status(500).json({
            message : `Error in forgot password ${err.message}`,
            success : false
        })
    }



}


async function resetPassword(req,res){

    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex')

    const user = await userModel.findOne({
        resetPasswordToken,
        resetPasswordExpire : { $gt : Date.now() }

    })

    if(!user){
        return res.status(400).json({
            message : "Invalid or expired token",
            success : false
        })
    }

    const {password} = req.body;
    if(!password){
        return res.status(400).json({
            message : "Password is required",
            success : false
        })
    }

    user.password = password;

    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;


    await user.save();
  

    return res.status(200).json({
        message : "Password successfully changed",
        success : true
    })


}

async function changePassword(req,res,next){

    try{

     const {email} = req.user;

    const {oldPassword, newPassword} = req.body;

    if(!oldPassword || !newPassword){
        return res.status(400).json({
            message : "Old and new password are required for changing the password",
            success : false
        })
    }

    const user = await userModel.findOne({email}).select("+password");;

    if(!user){
        return res.status(400).json({
            message : "User with this email does not exists",
            success : false
        })
    }


    const isPasswordMatch = await bcrypt.compare(oldPassword,user.password);

    if(!isPasswordMatch){
        return res.status(401).json({
            message : "Entered password is incorrect",
            success : false
        })
    }

    user.password = newPassword;

    
    await user.save();

    return res.status(200).json({
        message : "Password Successfully changed"
    })


    }catch(err){
        return next(err);
    }


}

module.exports = {
    userRegisterController, userLoginController, userLogoutController, forgotPassword, resetPassword, changePassword
}





