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
  
  //поменял здесь на тернарник для условного рендеринга (даже более менее заучил как это работает)
  function like_dislike(event) {
    const buttonName = event.target.name
   if (buttonName === "like"){
    setCountLike(countlike === 0 ? 1 : 0)
    setCountDisLike(0)
   } else if (buttonName === "dislike"){
      setCountDisLike(countlike === 0 ? 1 : 0)
      setCountLike(0)
   }
  
  const style_text = {
    fontFamily: 'Helvetica',
    textTransform: 'uppercase',
    //переделал в блэе чтобы было видно на белом фоне
    color: 'black'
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
    backgroundColor: countlike > 0 ? 'green' : 'gray',
    padding: '5px 10px',
    cursor: 'pointer'
  }
  
  const style_button_dislike = {
    borderRadius: '5px',
    color: 'white',
    backgroundColor: countdislike > 0 ? 'red' : 'gray',
    padding: '5px 10px',
    cursor: 'pointer'
  }
  
 return (
    <div style={{ border: '1px solid black', borderRadius: '10px', padding: '20px', width: '300px', margin: '0 auto', textAlign: 'center', marginTop: '50px' }}>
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

      {countlike > 0 && (
        <div style={{
          position: 'fixed', 
          bottom: '20px', 
          right: '20px', 
          backgroundColor: '#d4edda', 
          color: '#155724', 
          padding: '15px', 
          borderRadius: '8px', 
          border: '1px solid #c3e6cb',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <strong>Вам понравилось:</strong><br/>
          {name}
        </div>
      )}
    </div>
  )
}