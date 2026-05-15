import { use, useState } from 'react'
import './App.css'

export default function App(){
    let [ButtonLike, SetButtonLike] = useState(0)
    let [ButtonDislike, SetButtonDislike] = useState(0)
    let [RateUp, RateDown] = useState(null)
    let movieName = "Космическая одиссея 2001"
    let movieYear = "1968"
    let CreatorName = "Стэнли Кубрик"
    function Like_dislike () {
        //специально для этой функции выучил что такое тернарный оператор, здесь это для проверки могу ли я им пользоваться
        let sLike = (ButtonLike(0) ? SetButtonLike(1) && SetButtonDislike(0) : SetButtonDislike(0) && SetButtonLike(0))
        let sDisLike = (ButtonDisLike(0) ? SetButtonDisLike(1) && SetButtonlike(0) : SetButtonDislike(0) && SetButtonLike(0))
    function popup(){
        (<button onClick={sLike}>
            retutn(
                
            )
        </button>)
    }
    return(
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
                <button onClick={Like_dislike('like')} style={{ color: ButtonLike === 1 ? 'green' : 'grey' }}>Лайк</button>
                <button onClick={Like_dislike('dislike')} style={{ color: ButtonDislike === 1 ? 'red' : 'grey' }}>Дизлайк</button>
            </div>
        </div>
    )
    }
}