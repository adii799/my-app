import React, { useState } from 'react';
import './App.css';
// import About from './components/About';
// import Contact from './components/Contact';
import Navbar from './components/Navbar';
import TextArea from './components/TextArea';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
// } from "react-router-dom";

function App() {

  const [mode, setMode] = useState(`light`);

  const toggleMode = () => {
    if(mode === `light`){
      setMode("dark")
      document.body.style.backgroundColor = "black"
      document.body.style.color = "white"
    } else {
      setMode("light")
      document.body.style.backgroundColor = "white"
      document.body.style.color = "black"

    }
  }

  return (
    <>
    {/* <Router> */}
      <Navbar title="My-App" mode={mode} toggleMode={toggleMode}/>
      <div className='container my-3'>
        {/* <Routes> */}
          {/* <Route exact path="/" element={<TextArea mode={mode}/>}/> */}
          <TextArea mode={mode}/>
          {/* <Route exact path="/about" element={<About/>}/> */}
           {/* <Route path="/contact" element={<Contact/>}/> */}
        {/* </Routes> */}
      </div>
    {/* </Router> */}
    </>
);
}

export default App;
