import React, { useState } from 'react'

export default function Textform(props) {
    const handleUpclick = () => {
        let newText = text.toUpperCase();  // 3 on button click text is converted
        setText(newText)                  // 4 Memory is updated with uppercase Text 
        props.showalert("Converted to upper case","success");
    }
    const handleLoclick = () => {
      let newText = text.toLowerCase();
      setText(newText)
      props.showalert("Converted to Lower case","success");
    }

    const handlecopy = () => {
      var text = document.getElementById("myBox");
      text.select();
      navigator.clipboard.writeText(text.value);
      
      
    }
    const clearText = () => {
      let newText = '';
      setText(newText);
    }

    const handleOnChange = (event) => {
        setText(event.target.value);  // 2 As you type, this updates the meomory
    }
  const [text, setText] = useState('Enter text here');   // 1 React sets up memory
  return (
    <>
    <div className = "container" style={{color: props.mode==='dark'? 'white' : '#042743'}}>
        <h1>{props.heading} </h1>
       <div className="mb-3">
      <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'grey':'white', color: props.mode==='dark'?'white':'#042743'}}
      id="myBox" rows="8"></textarea>
    </div>
    <button className="btn btn-primary mx-2" onClick={handleUpclick}>Convert to Uppercase</button>
     <button className="btn btn-primary mx-2" onClick={handleLoclick}>Convert to LowerCase</button>
     <button className="btn btn-primary mx-2" onClick={clearText}>Clear Text</button>
     <button className="btn btn-primary mx-2" onClick={handlecopy} >Copy Text</button>
    </div>
  <div className = "container  my-3" style={{color: props.mode==='dark'?'white':'#042743'}}>
    <h1>Your Text Summary </h1>
    <p>{text.split(" ").length} words and {text.length} characters</p>
    <p>{0.008 * text.split(" ").length} Minutes read. </p>
    <h2>Preview</h2>
    <p>{text.length>0?text:"Enter something in the textbox above to preview here"}</p>
  </div>
    </>
  )
}
