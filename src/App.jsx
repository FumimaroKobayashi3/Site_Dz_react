import { useEffect, useState } from 'react' 
import './App.css'
import FilmCard from './components/FilmCard'

function MovieWatched(props) {
    const [watched, setWatched] = useState([])
    
    useEffect(() => {
        const allInteracted = [...props.liked, ...props.disliked]

        let newWatched = [...watched]
        //цикл чтобы добавлять просмотренное в зависимости от тыка
        for (let i = 0; i < allInteracted.length; i = i + 1) {
            const currentFilm = allInteracted[i]
            if (newWatched.includes(currentFilm) === false) {
                // Добавляем новый фильм к старым
                newWatched = [...newWatched, currentFilm]
            }
        }
        
        // Если счетчик реально вырос — обновляем стейт
        if (newWatched.length > watched.length) {
            setWatched(newWatched)
        }
        
    }, [props.liked, props.disliked])   
    
    return (
        <div style={{ 
            position: 'fixed', 
            bottom: '20px', 
            right: '20px', // Ставим счетчик справа, как по заданию
            backgroundColor: 'lightblue', 
            padding: '15px', 
            border: '2px solid blue',
            borderRadius: '10px',
            zIndex: 1000
        }}>
            <h2 style={{color: 'blue'}}>Список просмотреных фильмов</h2>
            <h2 style={{ color: 'blue' }}>Просмотрено: {watched.length}</h2>
        </div>
    )
}

export default function App() {
    //массив для списка лайкедфильмов
    const [likedFilms, setLikedFilms] = useState([])
    const [disLikedFilms, setDisLikedFIlms] = useState([])

    function handleToggleLike(title, isAdding) {
        isAdding === true 
            ? setLikedFilms([...likedFilms, title]) : setLikedFilms(likedFilms.filter(function(name) {
                return name !== title
            }))
    }
    
    function handleToggleDisLike(title, isDisAdding) {
        isDisAdding === true 
            ? setDisLikedFIlms([...disLikedFilms, title]) : setDisLikedFIlms(disLikedFilms.filter(function(name){
                return name !== title
            }))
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