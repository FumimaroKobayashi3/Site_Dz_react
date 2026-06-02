import { useEffect, useState } from 'react'

export default function MovieWatched(props) {
    const [watched, setWatched] = useState([])
    
    useEffect(() => {
        const allInteracted = [...props.liked, ...props.disliked]
        let newWatched = [...watched]
        
        for (let i = 0; i < allInteracted.length; i = i + 1) {
            const currentFilm = allInteracted[i]
            if (newWatched.includes(currentFilm) === false) {
                newWatched = [...newWatched, currentFilm]
            }
        }
        
        if (newWatched.length > watched.length) {
            setWatched(newWatched)
        }
    }, [props.liked, props.disliked])   
    
    return (
        <div style={{ 
            position: 'fixed', 
            bottom: '20px', 
            right: '20px', 
            backgroundColor: 'lightblue', 
            padding: '15px', 
            border: '2px solid blue',
            borderRadius: '10px',
            zIndex: 1000
        }}>
            <h2 style={{color: 'blue'}}>Список просмотреных фильмов</h2>
            <h2 style={{ color: 'blue' }}>Просмотрено: {watched.length}</h2>
        </div>
    )
}