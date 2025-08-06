const express = require("express")
const nodemailer = require("nodemailer")
const cors = require("cors")
const bodyParser = require("body-parser")
const app = express()
app.use(cors(
))
app.use(bodyParser.json())
app.use(express.json())
app.set("port", process.env.port || 3000)
app.listen(app.get("port"), () => {
    console.log(`Server is listening on port ${app.get("port")}`)
})

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "desimexicanaexpress@gmail.com",
        pass: "lxqy tedl wvus nbys",
    }
})

const sendEmail = (email, subject, text) => {
    const mailOptions = {
        from: "desimexicanaexpress@gmail.com",
        to: email,
        subject: subject,
        text: text,
    };
    try{
        transporter.sendMail(mailOptions);
        return {status: 1, message: "Email sent successfully"};
    } catch(err){
        return {status: 500, message: err.message}
    }
}
app.post("/sendEmail", async(req,res) => {
    const subject = "New Order";
    const result = sendEmail("saikrishnagupta786@gmail.com", subject, req.body.text)
    if (result.status == 1) {
    res.send("Done");
  } else if (result.status == 500) {
    res.status(500).send(result.message);
  }
})