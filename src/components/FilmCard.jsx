import React, { useState } from 'react'

export default function FilmCard  (props){
    const [likes, SetLikes] = useState(props.likes)
    const [dislikes, SetDislikes] = useState(props.dislikes)
    
    //здесь обновлена функцияя лайк-дизлайк
function handleLikes() {
        // Проверяем, равны ли текущие лайки начальным. Если да - мы добавляем лайк.
        const isAdding = likes === props.likes ? true : false
        SetLikes(isAdding === true ? likes + 1 : likes - 1)
        SetDislikes(props.dislikes) // Сбрасываем дизлайк, если он был
        props.handleLike(props.title, isAdding)
        
        // Если стоял дизлайк, убираем его
        dislikes > props.dislikes ? props.handleDislike(props.title, false) : null
    }

    //тоже самое но с дизлайком
        function handleDisLikes() {
                const isDisAdding = dislikes === props.dislikes ? true : false
                SetDislikes(isDisAdding === true ? dislikes + 1 : dislikes - 1)
                SetLikes(props.likes) // Сбрасываем лайк, если он был
                props.handleDislike(props.title, isDisAdding)

                likes > props.likes ? props.handleLike(props.title, false) : null
            }

    return(
        <div style={{ display: 'flex', flexDirection: "column", padding: '24px', border: '1px solid black', margin: '10px' }}>
            <h1>{props.title}</h1>
            <h4>{props.date}</h4>
            <h4>{props.genre}</h4>
            <h3>{props.creatorName}</h3>
            <p>Понравилось : {likes}</p>
            <p>НЕ Понравилось : {dislikes}</p>
            <button 
                onClick={handleLikes}
                style={{
                    backgroundColor: likes > (props.likes) ? 'green' : 'gray',
                    color: likes > (props.likes) ? 'white' : 'black'
                }}
            >
                Лайкнуть
            </button>
            <button 
                onClick={handleDisLikes}
                style={{
                    backgroundColor: dislikes > (props.dislikes) ? 'red' : 'gray',
                    color: dislikes > (props.dislikes) ? 'white' : 'black'
                }}
            >
                Дизлайкнуть
            </button>
        </div>
    )

}
