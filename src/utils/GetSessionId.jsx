export const getSessionId = ()=>{
    const sessionId = localStorage.getItem("X-session-id")

    if(!sessionId){
        const uuid = crypto.randomUUID()
        localStorage.setItem("X-session-id",uuid)
    }
    
    return sessionId
}