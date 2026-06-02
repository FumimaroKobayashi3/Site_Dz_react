import { useEffect, useState } from 'react' 
import './App.css'
import FilmCard from './components/FilmCard'
import MovieWatched from './components/MovieWatched'

export default function App() {
    //массив для списка лайкедфильмов
        const [likedFilms, setLikedFilms] = useState([])
        const [disLikedFilms, setDisLikedFIlms] = useState([])

        function handleToggleLike(title, isAdding) {
            isAdding === true 
                ? setLikedFilms([...likedFilms, title]) 
                : setLikedFilms(likedFilms.filter(function(name) { return name !== title }))
        }

        function handleToggleDisLike(title, isDisAdding) {
            isDisAdding === true 
                ? setDisLikedFIlms([...disLikedFilms, title]) 
                : setDisLikedFIlms(disLikedFilms.filter(function(name){ return name !== title }))
        }
    
    const filmsData = [
        { title: "Космическая одиссея 2001", date: "1968", genre: "Фантастика", creatorName: "Стэнли Кубрик", likes: 17, dislikes: 7 },
        { title: "Трансформеры", date: "2001", genre: "Фантастика", creatorName: "Майкл Бэй", likes: 162, dislikes: 176 },
        { title: "Теккен", date: "2009", genre: "Боевик", creatorName: "Дуайт Х. Литтл", likes: 173, dislikes: 186 },
        { title: "Пёрл - Харбор", date: "2009", genre: "Документалистика", creatorName: "Майкл Бэй", likes: 173, dislikes: 186 },
        { title: "На западном фронте без перемен", date: "2022", genre: "По мотивам...", creatorName: "Эдвард Бергер", likes: 370, dislikes: 200 }
    ]
    return(
       <div>
       {filmsData.map(function(film, index) {
                return (
                    <FilmCard 
                        key={index}
                        title={film.title} 
                        date={film.date} 
                        genre={film.genre}
                        creatorName={film.creatorName}
                        likes={film.likes}
                        dislikes={film.dislikes}
                        handleLike={handleToggleLike}    
                        handleDislike={handleToggleDisLike}
                    />
                )
            })}
        
        <div style={{ 
                position: 'fixed', 
                bottom: '20px', 
                left: '20px', 
                backgroundColor: 'beige', 
                color: 'brown', 
                padding: '15px', 
                border: '2px solid brown',
                borderRadius: '10px',
                zIndex: 1000
            }}>
                <h2 style={{ color: 'brown' }}>Мне понравилось ({likedFilms.length}):</h2>
                <ul>
                    {likedFilms.map(function(film, index) {
                        return <li key={index}>{film}</li>
                    })}
                </ul>
                <h2 style={{ color: 'black' }}>Мне не понравилось ({disLikedFilms.length}):</h2>
                <ul>
                    {disLikedFilms.map(function(film, index) {
                        return <li key={index}>{film}</li>
                    })}
                </ul>
            </div>
            
            <MovieWatched liked={likedFilms} disliked={disLikedFilms} />
        </div>
    )
}