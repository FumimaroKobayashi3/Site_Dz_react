//на заметку - комментарии писал я а не нейронка.
// код тоже написан мной по большей части на основе предыдущего, нейронка помогала только корректировать и исправлять ошибки

import { useState } from 'react'

export default function App() {
  //делаем для лайк - дизлайк
  const [countlike, setCountLike] = useState(0)
  const [countdislike, setCountDisLike] = useState(0)

  let name = "Космическая Одиссея 2001"
  let genre = "Научная фантастика"
  let year = 1968
  //сделал максимально примитивную и простую для понимания но работающую функцию
  function like_dislike(event) {
    const buttonName = event.target.name
    //вот так реализованно задание по чтобы когда был лайк было +1 лайк 0 диз и когда дизлайк - +1 диз 0 лайк, Основанно на прошлом занятии
    //Объясняю - код берет из countlike который по дефолту 0
    //и затем в зависимости от того что прожала кнопка он добавляет +1 или минус 1
if (buttonName === "like") {
      if (countlike === 0) {
        setCountLike(countlike + 1) 
        if (countdislike > 0) {
          setCountDisLike(countdislike - 1) 
        }
      } else {
        setCountLike(countlike - 1) 
      }
    } else if (buttonName === "dislike") {
      if (countdislike === 0) {
        setCountDisLike(countdislike + 1) 
        if (countlike > 0) {
          setCountLike(countlike - 1) 
        }
      } else {
        setCountDisLike(countdislike - 1) 
      }
    }
  } 

  return (
    //выполненно без стилей и классов как и просили, хоть это и выглядит, максимально... ну не похоже на карточку
    <div>
      <h2>{name}</h2>
      <p>{year}</p>
      <p>{genre}</p>
      
      <div>
        <p>Нравится: {countlike}</p>
        <p>Не нравится: {countdislike}</p>
      </div>

      <div>
        <button name="like" onClick={like_dislike}>Нравится</button>
        <button name="dislike" onClick={like_dislike}>Не нравится</button>
      </div>
    </div>
  )
}