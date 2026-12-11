import { sendmails,mailtools } from "../tools/mailtool.js";
import { msgtools , sendmsg } from "../tools/telegram.js";
import ai from "../config/ai_config.js";

export const ai_dispatch=async(req,res)=>{
    try{
        const {message} = req.body;
        const gemini_response = await ai.models.generateContent({
            model:process.env.MODEL,
            contents:message,
            config:{
                tools:[mailtools[0],msgtools[0]]
            }
            
        })

        const function_call = gemini_response.functionCalls?.[0];
        console.log(function_call?.name||"no tools called")
        console.log(function_call?.args)
        function cleanAIResponse(text) {
    return text
        // Remove bold and italic markers
        .replace(/\*{1,3}/g, "")

        // Remove heading markers
        .replace(/^#{1,6}\s*/gm, "")

        // Remove horizontal lines
        .replace(/^[-_]{3,}\s*$/gm, "")

        // Remove unwanted slash characters
        .replace(/\//g, "")

        // Remove extra spaces
        .replace(/[ \t]+/g, " ")

        // Remove excessive empty lines
        .replace(/\n{3,}/g, "\n\n")

        .trim();
}
        switch(function_call?.name){
            case "sendmails":
                const results = await sendmails(function_call)
                return res.json({msg:"mail sent"})
                break;
            case "sendmsg":
                const results2 =await sendmsg(function_call) 
                return res.json({msg:"join telegram group  and see the result",link:"https://t.me/+Jyr2JKgPGB5lYzk9"})
            default:
                return res.json({msg:cleanAIResponse(gemini_response.text)})
        }
    }

    catch(e){
        console.log(`there is an error in ai dispatcher ${e}`);
        console.log("error stack"+e.stack);
        
                return res.status(500).json({ error: e.message });

        
    }
}