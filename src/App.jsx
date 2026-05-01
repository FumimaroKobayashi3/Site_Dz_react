//на заметку - комментарии писал я а не нейронка.
// код тоже написан мной по большей части на основе предыдущего, нейронка помогала только корректировать и исправлять ошибки

import { useState } from 'react'
import './App.css'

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
  
  //Добавил стайл текста и стайл инфо и стайл кнопок
  const style_text = {
    fontFamily: 'Helvetica',
    textTransform: 'uppercase',
    color: 'white'
  }
  const style_info = {
    color: 'gray',
    fontStyle: 'italic',
    textTransform: 'lowercase',
    fontFamily : 'Helvetica'
  }
  const style_button_like = {
    borderRadius: '5px',
    color: 'white',
    backgroundColor: 'green'
  }
  
  const style_button_dislike = {
    borderRadius: '5px',
    color: 'white',
    backgroundColor: 'red'
  }
  
  return (
    //выполненно без стилей и классов как и просили, хоть это и выглядит, максимально... ну чуть чуть стало похоже да
    //применил только один или два из трех методов (я не совсем считал методы) потому что удобно. остальное я взял по памяти и из прошлых занятий
    
    <div style={{ border: '1px solid black', borderRadius: '10px', padding: '20px', width: '300px', margin: '0 auto', textAlign: 'center' }}>
      <h2 style={style_text}>{name}</h2>
      <p style={style_info}>{year}</p>
      <p style={style_info}>{genre}</p>
      
      <div>
        <p>Нравится: {countlike}</p>
        <p>Не нравится: {countdislike}</p>
      </div>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button name="like" onClick={like_dislike} style={style_button_like} className='actionButton'>Нравится</button>
        <button name="dislike" onClick={like_dislike} style={style_button_dislike} className='actionButton'>Не нравится</button>
      </div>
    </div>
  )
}