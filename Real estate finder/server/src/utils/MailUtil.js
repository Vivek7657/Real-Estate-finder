//to,from,subject,text(mail)

const mailer= require("nodemailer")

const sendingMail = async (to,subject,text) => {

    const transporter = mailer.createTransport({
        service: 'gmail',
        auth: {
            user: "",
            pass: ""
        }
    })

    const mailOptions = {
        from: "",
        to: to,
        subject: subject,
        // text: text
        html:text  
    }

    const mailResponse = await transporter.sendMail(mailOptions);
    console.log("mailResponse", mailResponse);
    return mailResponse;
}


// sendingMail("vivek@gmail.com", "test mail", "hello this is a test mail")
module.exports = {sendingMail}

