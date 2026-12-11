import { createTransport } from "nodemailer";

const transporter = createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth:{
            user:process.env.GMAIL,
            pass:process.env.GPASS
    }
})

export const mailtools = [{
    functionDeclarations:[{
        name:"sendmails",
        description:"send the mail from hifi4682@gmail.com to another provided mail",
        parameters:{
            type:"OBJECT",
            properties:{
                to:{
                    type:"STRING",
                description:"receiver mail address"},
                subject:{
                    type:"STRING",
                    description:"subject of the mail"},
                    text:{
                        type:"STRING",
                        description:"body of the email"
                }
            },
            required:["to","subject","text"]
        }

    }]
}]

export const sendmails=async(functioncall)=>{
   try{
     const sendmails = await transporter.sendMail({
         from:process.env.GMAIL,
            to:functioncall.args.to,
            subject:functioncall.args.subject,
            text:functioncall.args.text
    })
    console.log("mail is getting to be send.....");
   }catch(e){
    console.log("there is an error in sendmail function tool"+ e);
    
   }
    
}