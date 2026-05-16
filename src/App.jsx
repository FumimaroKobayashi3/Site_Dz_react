import { useState } from 'react' 
import './App.css'
//на заметку код делал я, а не нейронка. та помогала мне лишь с оптимизацией чтобы то запустилось

export default function App() {
    let [ButtonLike, SetButtonLike] = useState(0)
    let [ButtonDislike, SetButtonDislike] = useState(0)
    let movieName = "Космическая одиссея 2001"
    let movieYear = "1968"
    let CreatorName = "Стэнли Кубрик"

    //разделил функции лайк и дизлайк для удобства

    function like() {
        if (ButtonLike === 1) {
            SetButtonLike(0)
            SetButtonDislike(0)
        } else {
            SetButtonLike(1) 
            SetButtonDislike(0) 
        }
    }

    function Dislike() {
        if (ButtonDislike === 1) {
            SetButtonDislike(0)
            SetButtonLike(0)
        } else {
            SetButtonDislike(1) 
            SetButtonLike(0) 
        }
    }

    function rate(tip) {
        //для того чтобы понимать как работает - выучил тернарный оператор
        // работает оно следующим образом - если тип (tip) лайк то активируется функция лайка и кнопка зеленеет и текст кнопки становится белым. иначе он по дефолту серый и становится черным
        //Кнопкам добавил дополнительный колор чтобы оно читалось
        if (tip === "Like") {
            return <button onClick={like} style={{ backgroundColor: ButtonLike ? 'green': 'gray', cursor: 'pointer', color: ButtonLike ? 'white' : 'black' }}>Лайк</button>
        } else if (tip === "Dislike") { 
            return <button onClick={Dislike} style={{ backgroundColor: ButtonDislike ? 'red' : 'gray', cursor: 'pointer', color: ButtonDislike ? 'white' : 'black' }}>Дизлайк</button>
        }
    }

    function popup() {
        //здесь прогонял через нейронку но не сильно просто чтобы понять как сделать эту часть с попапом ибо не особо понимал как тут сделать
        if (ButtonLike === 1) {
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
            <p>{CreatorName}</p>
            <div>
                <p>Нравится: {ButtonLike}</p>
                <p>Не Нравится: {ButtonDislike}</p>
                {rate("Like")}
                {rate("Dislike")}
            </div>
            {popup()}
        </div>
    )
}
