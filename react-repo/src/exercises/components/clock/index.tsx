import { useEffect, useState } from "react"

export function Clock () {
    const [timer, setTimer] = useState("--:--:--")
    const [showTimer, setShowTimer] = useState<boolean>(true)

    useEffect(() => {
        if (!showTimer) return

        const timer = setInterval(() => {
            console.log('rodou')
            const day = new Date()
            const hour = day.getHours();
            const minutes = day.getMinutes();
            const seconds = day.getSeconds();

            setTimer(`${hour}:${minutes}:${seconds}`);

        }, 1000) 

        return () => clearInterval(timer)        

    }, [showTimer])

    return(
        <div>            
            <button
                onClick={() => setShowTimer(!showTimer)}
            >
                {!showTimer ? 'Show' : 'Hidde'} Clock
            </button>
            {showTimer && <p>{timer}</p>}
        </div>
    )
}