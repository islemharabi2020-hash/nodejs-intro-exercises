const nodemailer = require("nodemailer");

// Create transporter
let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your-email@gmail.com",
    pass: "your-app-password",
  },
});

// Email options
let mailOptions = {
  from: "your-email@gmail.com",
  to: "receiver-email@gmail.com",
  subject: "Hello from Node.js",
  text: "This is a test email sent using Node.js and Nodemailer!",
};

// Send email
transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Email sent: " + info.response);
  }
});