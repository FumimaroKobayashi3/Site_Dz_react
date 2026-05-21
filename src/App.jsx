import { useState } from 'react' 
import './App.css'

export default function App() {
    const [buttonLike, setButtonLike] = useState(false)
    const [buttonDislike, setButtonDislike] = useState(false)
    const [initialLikes, setInitialLikes] = useState(movie.initialLikes)
    const [initialDisLikes, setInitialDisLikes] = useState(movie.initialDislikes)
    let moviesList = [
        {
            id: 1,
            movieName : "Космическая одиссея 2001",
            movieYear : 1968,
            creatorName : "Стэнли Кубрик",
            initialLikes: {InitialLikes},
            initialDislikes: {InitialDisLikes}
        },
        {   id: 2,
            movieName: "Теккен",
            movieYear: 2009,
            creatorName: "Дуайт Х. Литтл",
            initialLikes: {InitialLikes},
            initialDislikes: {InitialDisLikes}

        },
        {   id: 3,
            movieName: "Перл-Харбор",
            movieYear: 2001,
            creatorName: "майкл Бэй",
            initialLikes: {InitialLikes},
            initialDislikes: {InitialDisLikes}
        }
        
    ]
const movieRend = moviesList.map((movie) => 
    <div key={movie.id} style={{ display: 'flex', flexDirection: "column", width: 'fit-content', padding: '24px', border: '1px solid black', margin: '10px' }}>
        <strong>{movie.movieName}</strong>
        <h5>{movie.movieYear}</h5>
        <p>{movie.creatorName}</p>
        <p>Понравилось {movie.initialLikes}</p>
        <p>Не понравилось {movie.initialDislikes}</p>
        <button onClick={like} style={{backgroundColor: buttonLike ? 'green' : 'gray', cursor: 'pointer', color: buttonLike ? 'white' : 'black', marginRight: '8px'}}>
            Лайк
        </button>
        <button onClick={dislike} style={{backgroundColor: buttonDislike ? 'red' : 'gray', cursor: 'pointer', color: buttonDislike ? 'white' : 'black', marginRight: '8px'}}>
            Дизлайк
        </button>
    </div>
)
//сильно перелопатил функцию лайк дизлайк чтобы работало с переменными в списке
function like() {
        if (buttonLike) {
            setButtonLike(false)
            setInitialLikes -= 1
        } else {
            setButtonLike(true)
            setInitialLikes +=1
            setButtonDislike(false) 
            setInitialDisLikes -= 1
        }
    }

    function dislike() {
        if (buttonDislike) {
            setButtonDislike(false) 
            setInitialDisLikes -=1
        } else {
            setButtonDislike(true)
            movie.initiaDislLikes +=1  
            setButtonLike(false)
            setInitialLikes +=1
        }
    }


    return (

    <div style={{display: 'flex', flexDirection: "column", width: 'fit-content',  padding: '24px', border: '1px solid black'}}>
        <div style={{display: 'flex', gap: '20px'}}>
            {movieRend}
        </div>
    </div>
    )
}