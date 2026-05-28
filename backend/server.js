const express = require("express");

const cors = require("cors");

const nodemailer = require("nodemailer");

require("dotenv").config();

const app = express();

app.use(cors());

app.use(express.json());

const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {

        user: process.env.EMAIL,

        pass: process.env.PASSWORD
    },

    tls: {
        rejectUnauthorized: false
    }
});

app.post("/send-sos", async(req,res)=>{

    const { latitude, longitude } = req.body;

    const message = `
EMERGENCY ALERT

User needs help urgently.

Live Location:
https://www.google.com/maps?q=${latitude},${longitude}
`;

    const mailOptions = {

        from: process.env.EMAIL,

        to: process.env.RECEIVER,

        subject: "Emergency SOS Alert",

        text: message
    };

    try{

        await transporter.sendMail(mailOptions);

        res.json({

            success:true,

            message:"Emergency Email Sent Successfully"
        });

    }catch(error){

        console.log(error);

        res.json({

            success:false,

            message:"Failed To Send Email"
        });
    }
});

app.listen(5000,()=>{

    console.log("Server Running On Port 5000");
});