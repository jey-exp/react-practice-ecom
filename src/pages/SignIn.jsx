import React, { useEffect, useRef, useState } from 'react'

const SignIn = () => {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");


    const handleFormSubmit = (e)=>{
        e.preventDefault();
        console.log(userName);
        console.log(password);
    } 

    const handleUserNameChange=(e)=>{
        setUserName(e.target.value);
    }

    const handlePasswordChange=(e)=>{
        setPassword(e.target.value);
    }

  return (
    <div>
        <form onSubmit={handleFormSubmit}>
            <label>Username :</label>
            <br />
            <input placeholder='Enter your name' type='text' value={userName} onChange={handleUserNameChange}/>
            <br />
            <br />
            <label>Password :</label>
            <br />
            <input placeholder='Enter your password' type='text' value={password} onChange={handlePasswordChange}/>
            <br />
            <br />
            <button type='submit'>Sign In</button>
        </form>
    </div>
  )
}

export default SignIn