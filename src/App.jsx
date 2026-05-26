import { useState } from 'react' 
import './App.css'
import FilmCard from './components/FilmCard'

export default function App() {
    //массив для списка лайкедфильмов
    const [likedFilms, setLikedFilms] = useState([])
    const [disLikedFilms, setDisLikedFIlms] = useState([])

function handleToggleLike(title, isAdding) {
        isAdding === true 
            ? setLikedFilms(likedFilms.concat(title)) : setLikedFilms(likedFilms.filter(function(name) {
                return name !== title
            }))
    }
    function handleToggleDisLike(title, isDisAdding){
        (isDisAdding===true ? setDisLikedFIlms(disLikedFilms.concat(title)) : setDisLikedFIlms(disLikedFilms.filter(function(name){
            return name !== title
        })))
    }

    
    return(
        
       <div>
        <FilmCard title="Космическая одиссея 2001" 
        date = "1968" 
        genre="Фантастика"
        creatorName = "Стэнли Кубрик"
        likes={17}
        dislikes={7}
        handleLike={handleToggleLike}     
        handleDislike={handleToggleDisLike}
        />
        
        <FilmCard title="Трансформеры" 
        date = "2001" 
        creatorName = "Майкл Бэй"
        genre="Фантастика"
        likes={162}
        dislikes={176}
        handleLike={handleToggleLike}     
        handleDislike={handleToggleDisLike}
        />

        <FilmCard title="Теккен" 
        date = "2009" 
        creatorName = "Дуайт Х. Литтл"
        genre="Боевик"
        likes={173}
        dislikes={186}
        handleLike={handleToggleLike}         
        handleDislike={handleToggleDisLike}
        />

        <FilmCard title="Пёрл - Харбор" 
        date = "2009"
        genre="Документалистика" 
        creatorName = "Майкл Бэй"
        likes={173}
        dislikes={186}
        handleLike={handleToggleLike}     
        handleDislike={handleToggleDisLike}
        />

        <FilmCard
        title="На западном фронте без перемен"
        date="2022"
        genre="По мотивам..."
        creatorName="Эдвард Бергер"
        likes={370}
        dislikes={200}
        handleLike={handleToggleLike}     
        handleDislike={handleToggleDisLike}
        />
        <div style={{ 
                position: 'fixed', 
                bottom: '20px', 
                right: '20px', 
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
        </div>
    )
}