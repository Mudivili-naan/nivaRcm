const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config(); // Protects your credentials

const app = express();
app.use(cors());
app.use(express.json());

let EMAIL_USER = "jana6thanan24@gmail.com";
let EMAIL_PASS="brelxfvktdjeokxe";

// 1. Configure the Email Transporter
const transporter = nodemailer.createTransport({
    service: 'gmail', // Or your SMTP host
    auth: {
        user: process.env.EMAIL_USER, // Your email
        pass: process.env.EMAIL_PASS  // Your App Password (not your login password)
    }
});

// 2. The Mail Route
app.post('/api/send-consultation', (req, res) => {
    const { first_name, last_name, email, message } = req.body;

    const mailOptions = {
        from: email,
        to: process.env.EMAIL_USER, // Where you want to receive the lead
        subject: `New Consultation: ${first_name} ${last_name}`,
        text: `You have a new lead from NIVA Healthcare:\n\n
               Name: ${first_name} ${last_name}\n
               Email: ${email}\n
               Message: ${message}`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log(error);
            return res.status(500).send({ success: false, message: "Email failed to send" });
        }
        res.status(200).send({ success: true, message: "Email sent successfully!" });
    });
});

const PORT =  5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));