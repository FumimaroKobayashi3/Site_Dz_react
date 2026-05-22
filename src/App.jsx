import { useState } from 'react' 
import './App.css'

export default function App() {


    
let moviesList = [
    {
        id: 1,
        movieName : "Космическая одиссея 2001",
        movieYear : 1968,
        creatorName : "Стэнли Кубрик",
        initialLikes: 15,    
        initialDislikes: 2
    },
    {   
        id: 2,
        movieName: "Теккен",
        movieYear: 2009,
        creatorName: "Дуайт Х. Литтл",
        initialLikes: 5,
        initialDislikes: 10
    },
    {   
        id: 3,
        movieName: "Перл-Харбор",
        movieYear: 2001,
        creatorName: "Майкл Бэй",
        initialLikes: 120,
        initialDislikes: 15
    },
        {   
        id: 4,
        movieName: "Трансформеры",
        movieYear: 2007,
        creatorName: "Майкл Бэй",
        initialLikes: 220,
        initialDislikes: 25
    }
]

const sortedMovies = [... moviesList].sort(function(a, b){
    const sumA = a.initialLikes + a.initialDislikes
    const sumB = b.initialLikes + b.initialDislikes
    
    return sumA - sumB
})
//маппинг здесь передает данные через (movie={movie})
const movieRend = sortedMovies.map(function(movie) {
    return <MovieItem key={movie.id} movie={movie} />
})

function MovieItem({ movie }) {
const [rate, setRate] = useState({
        buttonLike: false,
        buttonDislike: false,
        likesCount: movie.initialLikes,
        dislikesCount: movie.initialDislikes
    })

    function like() {
        if (rate.buttonLike) {
           setRate({
                ...rate,
                buttonLike: false,
                likesCount: rate.likesCount - 1
            })
        } else {
            setRate({
                ...rate,
                buttonLike: true,
                likesCount: rate.likesCount + 1,
                buttonDislike: false, // сбрасываем дизлайк
                dislikesCount: rate.buttonDislike ? rate.dislikesCount - 1 : rate.dislikesCount
            })
        }
    }

    function dislike() {
       if (rate.buttonDislike) {
            setRate({
                ...rate,
                buttonDislike: false,
                dislikesCount: rate.dislikesCount - 1
            })
        } else {
            setRate({
                ...rate,
                buttonDislike: true,
                dislikesCount: rate.dislikesCount + 1,
                buttonLike: false, // сбрасываем лайк
                likesCount: rate.buttonLike ? rate.likesCount - 1 : rate.likesCount
            })
        }
    }

return (
        <div style={{ display: 'flex', flexDirection: "column", width: 'fit-content', padding: '24px', border: '1px solid black', margin: '10px' }}>
            <strong>{movie.movieName}</strong>
            <h5>{movie.movieYear}</h5>
            <p>{movie.creatorName}</p>
            <p>Понравилось {rate.likesCount}</p>
            <p>Не понравилось {rate.dislikesCount}</p>
            <div>
                <button onClick={like} style={{backgroundColor: rate.buttonLike ? 'green' : 'gray', cursor: 'pointer', color: rate.buttonLike ? 'white' : 'black', marginRight: '8px'}}>
                    Лайк
                </button>
                <button onClick={dislike} style={{backgroundColor: rate.buttonDislike ? 'red' : 'gray', cursor: 'pointer', color: rate.buttonDislike ? 'white' : 'black', marginRight: '8px'}}>
                    Дизлайк
                </button>
            </div>
        </div>
    )
}
    


    return (

    <div style={{display: 'flex', flexDirection: "column", width: 'fit-content',  padding: '24px', border: '1px solid black'}}>
        <div style={{display: 'flex', gap: '20px'}}>
            {movieRend}
        </div>
    </div>
    )
}