import React, { useEffect, useRef, useState } from 'react'

const SignUp = () => {
     const usernameRef = useRef();
     const passwordRef = useRef();
     const confirmPasswordRef = useRef();

    const handleFormSubmit = (e)=>{
        e.preventDefault();
        console.log(usernameRef.current.value);
        console.log(passwordRef.current.value);
        console.log(confirmPasswordRef.current.value);
        
    }   
  return (
    <div>
        <form onSubmit={handleFormSubmit}>
            <label>Username :</label>
            <br />
            <input placeholder='Enter your name' type='text' ref={usernameRef}/>
            <br />
            <br />
            <label>Password :</label>
            <br />
            <input placeholder='Enter your password' type='text' ref={passwordRef}/>
            <br />
            <br />
            <label>Confirm Password :</label>
            <br />
            <input placeholder='Confirm your password' type='text' ref={confirmPasswordRef}/>
            <br />
            <br />
            <button type='submit'>Sign Up</button>
        </form>
    </div>
  )
}

export default SignUp