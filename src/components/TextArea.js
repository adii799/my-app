import React, { useState } from 'react'

export default function TextArea(props) {

  const [text, setText] = useState("");

  const handleUpClick = () => {
    setText(text.toUpperCase())
  }

  const handleDnClick = () => {
    setText(text.toLowerCase())
  }

  const handleClearClick = () => {
    setText("")
  }

  const handleOnChange = (event) => {
    setText(event.target.value)
  }

  const removeSpace = () => {
    const newText = text.split(/[ ]+/).join(" ")
    setText(newText)
  }

  const copyText = () => {
    navigator.clipboard.writeText(text)
  }

  return (
    <>
      <div className='container'>
        <h2>Enter text below to analyze:</h2>
        <div className="mb-3">
          <textarea className="form-control my-3" style={{backgroundColor: props.mode === "dark" ? `black` : `white`, color: props.mode === "dark" ? `white` : `black` , borderColor: props.mode === "dark"? "blue":"grey"}} id="myBox" rows="8" value={text} onChange={handleOnChange} placeholder='Enter Text Here'></textarea>
        </div>
        <button type="button" className="btn btn-primary mx-2"        onClick={handleUpClick}>Convert To UpperCase</button>
        <button type="button" className="btn btn-secondary mx-2 my-2" onClick={handleDnClick}>Convert To LowerCase</button>
        <button type="button" className="btn btn-info mx-1"        onClick={removeSpace}>Remove Extra Spaces</button>
        <button type="button" className="btn btn-success mx-1"        onClick={handleClearClick}>Clear Text</button>
        <button type="button" className="btn btn-warning mx-1"        onClick={copyText}>Copy</button>
      </div>

      <div className='container my-3'>
        <h2>Your Text Summary</h2>
        <h6>{text === "" ? 0 : text.replace(/ /g, "").length} words and {text.replace(/ /g, "").length} characters</h6>
        <p>{0.008 * text.length} Minutes to Read</p>
      </div>
    </>
  );
}