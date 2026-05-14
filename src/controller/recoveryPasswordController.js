import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcrypt";
import crypto from "crypto";
import nodemailer from "nodemailer";
import HTMLRecoveryEmail from "../utils/sendMailRecoveryPassword.js"

import {config} from "../../config.js";
import studentsModel from "../models/students.js";

const recoveryPasswordController = {};

recoveryPasswordController.requestCode = async (req, res) => {
    try{
        const {emails} = req.body;
        const userFound = await studentsModel.findOne({email:emails});

        if(!userFound){
            return res.status(400).json({message: "student not found"});
        }

        const randomCode = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign(
        {email:emails, randomCode, userType:"student", verified:false},
        config.JWT.secret,
        {expiresIn:"15m"}
        )

        res.cookie("recoveryCookie", token, {maxAge: 15 * 60 * 1000});
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth:{
                user: config.email.user_email,
                pass: config.email.user_password
            }
        });

        const mailOptions = {
            from: config.email.user_email,
            to: emails,
            subject: "Código de recuperación de contraseña",
            text: "El código de recuperación expira en 15 minutos",
            html: HTMLRecoveryEmail(randomCode)
        }

        transporter.sendMail(mailOptions, (error, info) => {
            if(error){
                console.log(error);
                return res.status(500).json({message: "Error al enviar el correo"});
            }

            res.status(200).json({message: "Correo enviado"});
        });
    }catch(error){
        res.status(500).json({message: "Error en el servidor"});
    }
}


recoveryPasswordController.verifyCode = async (req, res) => {
    try{
        const {code} = req.body;
        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if(code !== decoded.randomCode){
            return res.status(400).json({message: "Código incorrecto"});
        }

        const newToken = jsonwebtoken.sign({
            email:decoded.email, userType:"student", verified:true},
            config.JWT.secret,
            {expiresIn:"15m"});

        res.cookie("recoveryCookie", newToken, {maxAge: 15 * 60 * 1000});
        res.status(200).json({message: "Código verificado"});
    }catch(error){
        console.log("error" + error);
        res.status(500).json({message: "Error en el servidor"});
    }
}

recoveryPasswordController.newPassword = async (req, res) => {
    try{
        const {newPassword, confirmNewPassword} = req.body;

        if(newPassword !== confirmNewPassword){
            return res.status(400).json({message: "Las contraseñas no coinciden"});
        }

        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if(!decoded.verified){
            return res.status(400).json({message: "Código no verificado"});
        }

        const passwordHash = await bcrypt.hash(newPassword, 10);

        await studentsModel.findOneAndUpdate({email:decoded.email}, {password:passwordHash}, {new:true});

        res.clearCookie("recoveryCookie");
        res.status(200).json({message: "Contraseña actualizada"});
    }catch(error){
        console.log("error" + error)
        res.status(500).json({message: "Error en el servidor"});
    }
}

export default recoveryPasswordController;

