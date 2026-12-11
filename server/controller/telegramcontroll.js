
export const telegramget=async(req , res)=>{
    try{
        const results = await fetch("https://api.telegram.org/bot9039547349:AAHShz1W4nCY17LDEYp_BPsrXo1a1Lmlsyo/getUpdates")
        const data =await results.json()
        const getter = data.result.find(item =>{
           return item?.message?.chat?.username === "VIPPISMART"
        });
        console.log("the actual data "+ getter?.message?.text);
                console.log("the actual data "+ getter);

        
        res.json({msg:"get the data of telegram bot "})

    }catch(e){
        console.log("the error in telegram get"+e);
        console.log("error stack"+e.stack);
    }
}