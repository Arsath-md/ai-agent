import { useState, useEffect } from "react";

export default function Chatbot() {

    const [chat, setChat] = useState("");
    const [aichat, setAichat] = useState("");
    const [loading, setLoading] = useState(false);
    const [link , setLink] = useState(null)

    function cleanAIResponse(text) {
    return text
        .replace(/[*#\/]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}
    // GET request
    // useEffect(() => {

    //     const getfromai = async () => {

    //         try {

    //             const req = await fetch("http://localhost:3000/apiai");

    //             if (!req.ok) {
    //                 throw new Error("Failed to fetch AI response");
    //             }

    //             const mails = await req.json();

    //             setAichat(mails.message);

    //         } catch (error) {

    //             console.log("GET error:", error);

    //         }

    //     };

    //     getfromai();

    // }, []);


    // POST request
    const hdlesubmit = async (e) => {

        e.preventDefault();

        if (!chat.trim()) return;

        setLoading(true);
       const VITE_API_URL="http://localhost:3000/"
        try {

            const response = await fetch("https://ai-agent-server-fj0c.onrender.com/apiai", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message: chat
                })

            });

            if (!response.ok) {

    const errorData = await response.json();

    throw new Error(errorData.error || errorData.message);

}

            const res = await response.json();

            console.log("Response from Express:", res);

            setAichat(cleanAIResponse(res.msg));
            setLink(res.link)
            
            setChat("");

        } catch (error) {

            console.log("There is an error:", error);

        } finally {

            setLoading(false);

        }

    };


    return (

        <div style={{
            backgroundColor: "#f1f5f9",
            minHeight: "100vh",
            padding: "30px",
            fontFamily: "Arial"
        }}>

            <div style={{
                backgroundColor: "white",
                maxWidth: "600px",
                margin: "auto",
                padding: "20px",
                borderRadius: "12px"
            }}>

                <h1>AI Agent</h1>

                {/* AI response */}

                <div style={{
                    minHeight: "200px",
                    padding: "15px",
                    backgroundColor: "#e2e8f0",
                    borderRadius: "8px",
                    marginBottom: "20px",
                    color: "#111827"
                }}>

                    <div>
                        <strong>AI:</strong>
                    </div>

                    <p>{aichat || "Hello! How can I help you?"}</p>
                                        <b>{link ?(<a href={link} target="_blank">click to go </a>): ""}</b>

                    {loading && <p>AI is thinking...</p>}

                </div>


                {/* Input form */}

                <form onSubmit={hdlesubmit} style={{
                    display: "flex",
                    gap: "10px"
                }}>

                    <input
                        type="text"
                        value={chat}
                        onChange={(e) => setChat(e.target.value)}
                        placeholder="Ask something..."
                        style={{
                            flex: 1,
                            padding: "12px",
                            border: "1px solid #94a3b8",
                            borderRadius: "8px",
                            backgroundColor: "white",
                            color: "black",
                            fontSize: "16px",
                            outline: "none"
                        }}
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            padding: "12px 20px",
                            backgroundColor: "#2563eb",
                            color: "white",
                            border: "none",
                            borderRadius: "8px",
                            cursor: "pointer"
                        }}
                    >
                        {loading ? "Sending..." : "Send"}
                    </button>

                </form>

            </div>

        </div>

    );

}