import React, { useState } from 'react'

export default function FilmCard  (props){
    const [isLiked, setIsLiked] = useState(false)
    const [isDisliked, setIsDisliked] = useState(false)
    
    //здесь обновлена функцияя лайк-дизлайк
    function handleLikes() {
        const newIsLiked = !isLiked 
        setIsLiked(newIsLiked)
        props.handleLike(props.title, newIsLiked)
        
        // Если стоял дизлайк - снимаем его
        if (isDisliked) {
            setIsDisliked(false)
            props.handleDislike(props.title, false)
        }
    }

    function handleDisLikes() {
        const newIsDisliked = !isDisliked
        setIsDisliked(newIsDisliked)
        props.handleDislike(props.title, newIsDisliked)

        // Если стоял лайк - снимаем его
        if (isLiked) {
            setIsLiked(false)
            props.handleLike(props.title, false)
        }
    }
    return(
        <div style={{ display: 'flex', flexDirection: "column", padding: '24px', border: '1px solid black', margin: '10px' }}>
            <h1>{props.title}</h1>
            <h4>{props.date}</h4>
            <h4>{props.genre}</h4>
            <h3>{props.creatorName}</h3>
            <p>Понравилось : {props.likes + Number(isLiked)}</p>
            <p>НЕ Понравилось : {props.dislikes + Number(isDisliked)}</p>
            
            <button 
                onClick={handleLikes}
                style={{ background: isLiked ? 'green' : 'gray', color: isLiked ? 'white' : 'black' }}
            >
                Лайкнуть
            </button>
            
            <button 
                onClick={handleDisLikes}
                style={{ background: isDisliked ? 'red' : 'gray', color: isDisliked ? 'white' : 'black' }}
            >
                Дизлайкнуть
            </button>
        </div>
    )

}
