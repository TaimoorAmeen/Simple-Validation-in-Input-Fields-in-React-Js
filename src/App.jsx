import React, { useState } from "react";
import "./App.css";
const App = () => {
  const [name, setName] = useState('');
  const [nameErr,setNameErr] = useState();

  const [password, setPassword] = useState();
  const [passErr, setPassErr] = useState();

  const handleName = (event) => {
    console.log(event.target.value);
    if(event.target.value.length > 5){
      setNameErr("plz enter valid user name. only 5 characters allowed")
    }else{
      setNameErr();
    }
  }

  const handlePassword = (event) => {
    let regex = /^[A-Z0-9]+$/i;
    if(regex.test(event.target.value)){
      setPassErr();
    }else{
      setPassErr("Please enter valid password. only numbers and aplphabetic characters are allowed");
    }
  }
  return (
    <div>
      <input className={nameErr ? "error" : ''} type="text" onChange={handleName} placeholder="enter name " />
      <span className="red-color">{nameErr}</span>
      <br />
      <br />
      <input className={passErr ? "error" : ''} type="text" placeholder="enter password" onChange={handlePassword} />
      <span className="red-color">{passErr}</span>
      <br />
      <br />
      <button disabled={nameErr || passErr}>Login</button>
    </div>
  );
};

export default App;
