const nodemailer = require('nodemailer')


// Connecting to google smtp server
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        type: "OAuth2",
        user: process.env.EMAIL_USER,
        clientId: process.env.CLIENT_ID,
        clientSecret: process.env.CLIENT_SECRET,
        refreshToken: process.env.REFRESH_TOKEN
    }
})

// verify the connection 
transporter.verify((error, success)=>{
    if(error){
        console.log('Error connecting to email server:', error)
    } else{
        console.log('Email server is ready to send messages')
    }
})

// function to send email

const sendEmail = async (to, subject, text, html) =>{
    try {
      const info = await transporter.sendMail({
        from: `"Vikram Bank", <${process.env.EMAIL_USER}>`, // sender name and address
        to, // list of recipients
        subject, // subject line
        text, // plain text body
        html // HTML body
      });

      console.log("Message sent: %s", info.messageId);
      // Preview URL is only available when using an Ethereal test account
      console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    } catch (err) {
      console.error("Error while sending mail:", err);
}
}

async function sendRegistrationEmail(userEmail, name){
    const subject = 'Welcome to Vikram Bank!'
    const text = `Hello ${name},\n\nThank you for registering at Vikram Bank.
    We're excited to have you on board!\n\nBest regards,\nThe Vikram Bank Team`
    const html = `<p>Hello ${name}</p><p>Thank you for registering at Vikram Bank.
    We're excited to have you on board!</p><p>Best regards<br>The Vikram Bank Team</p>`

    await sendEmail(userEmail,subject,text,html)
}

module.exports= {
    sendRegistrationEmail
}

