import React, { useState } from 'react';
import './App.css';
// import About from './Components/About';
import Navbar from './Components/Navbar';
import Textform from './Components/Textform';
import Alert from './Components/Alert';
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
function App() {
  const [mode, setmode] = useState('light')  // whether dark mode is enabled or not
  const [alert, setalert] = useState(null);
  const showalert = (message, type) =>{
    setalert({
      msg: message,
      type: type
    })

    setTimeout(() => {
      setalert(null)
    }, 3000);
  }
  const toggleMode = () => {
    if(mode === 'light'){
      setmode ('dark');
      document.body.style.backgroundColor = '#042743';
      showalert("Dark mode has been enabled", "success"); 
      document.title = 'TextUtils - Dark Mode';    
    }else{
    setmode ('light');
    document.body.style.backgroundColor = 'white';
    showalert("Light mode has been enabled", "success");  
    document.title = 'TextUtils - Light Mode';      
  }
}



   return (
    <>
   {/*<Router> */}
      
      <Navbar title="TextUtils2" mode={mode} toggleMode={toggleMode} />
      <Alert alert={alert} /><div className="container my-3">
       {/* <Routes> */}
       {/* <Route path="/about" element={<About />} /> */}
       {/*<Route path="/" element={<Textform showalert={showalert} heading="Enter the text to analyze" mode={mode} />} /> */}
       <Textform showalert={showalert} heading="Enter the text to analyze" mode={mode} />
       {/*</Routes> */}
     </div>
    {/*</Router> */}
    </>
  ); 
}
export default App;