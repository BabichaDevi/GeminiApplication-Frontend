import React, { useState } from 'react';
import './App.css';
import axios from 'axios';
function App() {
  const [question,setQuestion]=useState("");
  const [response,setResponse]=useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(question);
    axios.post('http://localhost:3000/getResponse', {
      question:question 
    }).then((res) => {
      setResponse(res.data.response);


    }).catch((error) => {
      console.error('There was an error!', error);
    });
  };

  const speakHandler = () => {
    const a = new SpeechSynthesisUtterance(response);
    window.speechSynthesis.speak(a);
   
  };

  return (
    <div className="App">
      <div className='box'>
        <div className='profile-pic'>
          <img className='pic' alt='png' src={require('../src/assets/babicha.jpg')}/>
        </div>
        <p className='label'>Question</p>
        <textarea onChange={(e)=>(setQuestion(e.target.value))}/>
        <button onClick={submitHandler}>Send</button>
      </div>
      <div className='box'>
        <div className='profile-pic'>
          <img className='pic' alt='png' src={require('../src/assets/ai.jpg')}/>
        </div>
        <p className='label'>Response</p>
        <textarea value={response} readOnly/>
        <button onClick={speakHandler}>Speak</button>
      </div>
    </div>
  );
}

export default App;
