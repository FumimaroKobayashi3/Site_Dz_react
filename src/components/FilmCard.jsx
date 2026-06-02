import React, { useState } from 'react'

export default function FilmCard  (props){
    const [isLiked, setIsLiked] = useState(false)
    const [isDisliked, setIsDisliked] = useState(false)
    
    //здесь обновлена функцияя лайк-дизлайк
function handleLikes() {
    setIsLiked(!isLiked) 
    props.handleLike(props.title, !isLiked)
    
    // Если мы ставим лайк, а до этого стоял дизлайк — сбрасываем дизлайк
    if (!isLiked === true && isDisliked === true) {
        setIsDisliked(false)
        props.handleDislike(props.title, false)
    }
}
//тоже самое но с дизлайком
function handleDisLikes() {
    setIsDisliked(!isDisliked)
    props.handleDislike(props.title, !isDisliked)

    // Если мы ставим дизлайк, а до этого стоял лайк — сбрасываем лайк
    if (!isDisliked === true && isLiked === true) {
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
                style={{
                    backgroundColor: isLiked ? 'green' : 'gray',
                    color: isLiked ? 'white' : 'black'
                }}
            >
                Лайкнуть
            </button>
            <button 
                onClick={handleDisLikes}
                style={{
                    backgroundColor: isDisliked ? 'red' : 'gray',
                    color: isDisliked ? 'white' : 'black'
                }}
            >
                Дизлайкнуть
            </button>
        </div>
    )

}
