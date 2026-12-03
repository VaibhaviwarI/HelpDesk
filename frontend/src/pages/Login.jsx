import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'


const Login = () => {

    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const navigate = useNavigate();

    function handleLogin(){
        navigate("/dashboard");
    }

    function handleSubmit(e){
        e.preventDefault();
        console.log("Email is: ", email);
        console.log("Password is: ", password);

    }

  return (
    <div>
    <Link to = "/register"> Don't have an account. Click to Register</Link>    
    <button onClick={handleLogin}>Log In</button>


    <form onSubmit={handleSubmit}>

    <input type = "email" name = "email" value = {email} placeholder='Enter your email' onChange={(e) => setEmail(e.target.value)} required/>
    <input type = "password" name = "password" value = {password} placeholder='Enter your password' onChange={((e)=> setPassword(e.target.value))} required/>
    <button type = 'submit'>Submit</button>
    </form>


    </div>
  )
}

export default Login