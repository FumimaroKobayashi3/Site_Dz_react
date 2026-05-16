import { useState } from 'react' 
import './App.css'

export default function App() {
    let [ButtonLike, SetButtonLike] = useState(0)
    let [ButtonDislike, SetButtonDislike] = useState(0)
    let movieName = "Космическая одиссея 2001"
    let movieYear = "1968"
    let CreatorName = "Стэнли Кубрик"

    function like() {
        SetButtonLike(ButtonLike + 1) 
        SetButtonDislike(ButtonDislike - 1)
        if (ButtonLike === (1)){
            SetButtonLike(SetButtonLike -1)
            SetButtonDislike(0)
        }
    }

    function Dislike() {
        SetButtonDislike(ButtonDislike + 1) 
        SetButtonLike(ButtonLike - 1)
            if (ButtonDislike === (1)){
            SetButtonDislike(SetButtonDislike -1)
            SetButtonLike(0)
        }
    }

    function rate(tip) {
        if (tip === "Like") {
            // Для этой функции я впервые попробовал тернарный оператор чтобы разобрать как работает условный рендеринг
            return <button onClick={like} style={{ backgroundColor: ButtonLike ? 'green' : 'gray', cursor: 'pointer' }}>Лайк</button>
        } else if (tip === "Dislike") { 
            
            return <button onClick={Dislike} style={{ backgroundColor: ButtonDislike ? 'red' : 'gray', cursor: 'pointer' }}>Дизлайк</button>
        }
    }

    function popup() {
        return <button>Поп-ап</button>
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
            <p>{CreatorName}</p>
            <div>
                <p>Нравится: {SetButtonLike}</p>
                <p>Не Нравится: {SetButtonDisLike}</p>
                {rate("Like")}
                {rate("Dislike")}
            </div>
        </div>
    )
}
