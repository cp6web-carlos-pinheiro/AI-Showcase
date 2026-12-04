import { useEffect, useState } from "react"

export function PhraseOfDay () {
    const [phrase, setPhrase] = useState<string | null>('')
    const [loading, setLoading] = useState<boolean>(false)

    async function getPhrase() {
        try {
            setLoading(true)
            const req = await fetch('https://api.adviceslip.com/advice')
            if (!req.ok) {
                throw new Error(`Request failed with status ${req.status}`)
            }            
            const json = await req.json()
            setPhrase(json.slip.advice)
        } catch (error) {
            console.error('Failed to load phrase of the day:', error)
            setPhrase('Deu erro!')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getPhrase()
    }, [])

    return (
        <div>
            
            {loading && <p>Carregando...</p>}            
            
            <p>{phrase}</p>
            
        </div>
    )
}