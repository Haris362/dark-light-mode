import './App.css'
import { useState } from 'react'

function App() {
  let [icon, setIcon] = useState('🌞')
  let [bgcolor, setBgcolor] = useState(true);
  let [color,setColor] = useState('black');

  function setBackground() {
    setBgcolor(bgcolor === true ? 'white' : 'black')
    setBgcolor(bgcolor === 'black' ? 'white' : 'black')
    setIcon(bgcolor === 'black' ? icon = '🌙' : icon = '🌞')
    setColor(bgcolor === 'black' ? color ='white' : color = 'black')
    document.body.style.backgroundColor = bgcolor
  }


  return (
    <>
      <div className="icon-changer">
        <h1 className="content" style={{color:color}}>Light mode/Dark mode</h1>
        <span className="icon" onClick={setBackground}>{icon}</span>
      </div>
    </>
  )
}
export default App