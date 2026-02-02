import { useState, useEffect } from 'react';
import photo from './images/photo2.jpg'
import meme from './images/meme.jpg';
import './Main.css';
export default function Main() {
  const [content, setContent] = useState({
    topText: "One does not simply",
    bottomText: "Walk into Mordor",
    imgUrl:meme
  });
  const[allMemes, setAllMemes] = useState([]);
  useEffect(() => {
       fetch("https://api.imgflip.com/get_memes")
          .then(res => res.json())
          .then(data => setAllMemes(data.data.memes));
  },[])
  function newMemeImage(){
    if(allMemes.length === 0) return;
    const randomNumber = Math.floor(Math.random() * allMemes.length)
    const newMeme = allMemes[randomNumber].url
    setContent(prevContent=>({
      ...prevContent,
      imgUrl: newMeme
    }
    ))
  }
  function handleChange(event){
    const {value,name} = event.currentTarget;
    setContent(prevMeme=>({
      ...prevMeme,
      [name]: value
    }))
  }
  return (
    <main>
      <div className="form">
        <label htmlFor="top">
          Top Text:
          <input 
           type="text"
           placeholder="One does not simply" 
           name="topText" 
           id='top'
           onChange={handleChange}
           value={content.topText} />
        </label>
        <label htmlFor="bottom">
          Bottom Text:
          <input 
          type="text" 
          placeholder="Walk into Mordor" 
          name="bottomText" 
          id='bottom' 
          onChange={handleChange}
          value={content.bottomText}/>
        </label>
      </div>
      <button 
      onClick={newMemeImage} 
      className='meme-button'
      disabled={allMemes.length === 0}
      >
        {allMemes.length === 0 ? "Loading memes...": "Get a new meme images 🃏"}</button>
      <div className="meme">
        <img src={content.imgUrl} alt="meme" />
        <span className='top'>{content.topText}</span>
        <span className='bottom'>{content.bottomText}</span>
      </div>
    </main>
  );
}
