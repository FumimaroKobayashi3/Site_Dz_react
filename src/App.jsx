import { useState } from 'react' 
import './App.css'

export default function App() {
    const [buttonLike, setButtonLike] = useState(false)
    const [buttonDislike, setButtonDislike] = useState(false)
    //cюда можно вставить любое число чтобы оно работало и не сбоило. в остальном ничего не должно сломаться
    let initialLikes = 10 
    let initialDislikes = 2
    let likesCount = initialLikes + (buttonLike ? 1 : 0)
    let dislikesCount = initialDislikes + (buttonDislike ? 1 : 0)

    let movieName = "Космическая одиссея 2001"
    let movieYear = "1968"
    let creatorName = "Стэнли Кубрик"

function like() {
        if (buttonLike) {
            setButtonLike(false) // Если лайк уже стоит - убираем
        } else {
            setButtonLike(true)  // Ставим лайк
            setButtonDislike(false) // И сразу убираем дизлайк (даже если его не было, ничего не сломается)
        }
    }

    function dislike() {
        if (buttonDislike) {
            setButtonDislike(false) // Если дизлайк уже стоит - убираем
        } else {
            setButtonDislike(true)  // Ставим дизлайк
            setButtonLike(false) // И сразу убираем лайк
        }
    }

    function popup() {
        if (buttonLike) {
            return (
                <div style={{ position: 'fixed', bottom: '20px', right: '20px', backgroundColor: 'lightgreen', color: 'black', padding: '10px', border: '1px solid green' }}> 
                    Вы лайкнули: <strong>{movieName}</strong>
                </div>
            )
        } else {
            return null
        }
    }

    return (
        <div style={{
            display: 'flex',
            flexDirection: "column",
            width: 'fit-content',
            padding: '24px',
            border: '1px solid black'
        }}>
            <h2>{movieName}</h2>
            <p>{movieYear}</p>
            <p>{creatorName}</p>
            <div>
                <p>Нравится: {likesCount}</p>
                <p>Не Нравится: {dislikesCount}</p>
                
                <button 
                    onClick={like} 
                    style={{ 
                        backgroundColor: buttonLike ? 'green' : 'gray', 
                        cursor: 'pointer', 
                        color: buttonLike ? 'white' : 'black',
                        marginRight: '8px'
                    }}
                >
                    Лайк
                </button>
                
                <button 
                    onClick={dislike} 
                    style={{ 
                        backgroundColor: buttonDislike ? 'red' : 'gray', 
                        cursor: 'pointer', 
                        color: buttonDislike ? 'white' : 'black' 
                    }}
                >
                    Дизлайк
                </button>
            </div>
            {popup()}
        </div>
    )
}