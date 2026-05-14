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
 
  function like_dislike(){
    return(
     <div>
      
     </div> 
    )
  }


}