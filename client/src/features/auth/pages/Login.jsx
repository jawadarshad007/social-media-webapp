import React, { useState } from 'react'
import "../style/form.scss"
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'

const Login = () => {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const { handleLogin, loading, user } = useAuth()
  const navigate = useNavigate()

  if(loading){
    return (
      <h1>Loading...</h1>
    )
  }
  

  async function handleSubmit(e){
    e.preventDefault()

    await handleLogin(username, password)
    .then((res)=>{
      console.log("User LoggedIn" +res)
      navigate("/")
    }) 
   
  }


  return (
    <main>
        <div className='form-container'>
            <h1>Login Form</h1>
            <form onSubmit={handleSubmit}>

                <input
                onInput={(e)=>{setUsername(e.target.value)}}
                type="text"
                name='username' 
                placeholder='Enter username' />

                <input
                onInput={(e)=>{setPassword(e.target.value)}}
                type="password" 
                name='password'
                placeholder='Enter password' />

                <button type='submit'>Login</button>
            </form>

        <p>Dont have an account? <Link className='toggleAuthForm' to="/register">Register</Link></p>

        </div>
    </main>
  )
}

export default Login
