import { text } from "express";

export const msgtools = [{
    functionDeclarations:[{
        name:"sendmsg",
        description:"send the message to the telegram bot",
        parameters:{
            type:"OBJECT",
            properties:{
                text:{
                    type:"STRING",
                description:"message send to the bot to send to the group"},
                
            },
            required:["text"]
        }

    }]
}]

export const sendmsg=async(functioncall)=>{
    try{
            const tele = await fetch(process.env.TELE,{
                method:"POST",
                headers:{
                    "content-type":"application/json"
                },
                body:JSON.stringify({
                    chat_id:process.env.CHATID,
                    text:functioncall.args.text
                })
            })
            const respons = await tele.json();
              console.log("Telegram response:", respons);

    console.log("Success:", respons.ok);
    console.log("Message:", respons.result);

    if (!respons.ok) {
        throw new Error(respons.description);
    }}
    catch(e){
        console.log(" there is an error in telegram message "+e);
        
    }
}