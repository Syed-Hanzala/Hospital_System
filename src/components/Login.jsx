import React, { useState } from 'react'

function Login() {
  
  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  return (
    <div className='container flex justify-center items-center'>

        <div className='myform mt-40'>

          <h2 className='text-3xl mb-4'>Login Account</h2>

          <div className='flex flex-col mb-4'>
             <label className='font-bold'>Username</label>
             <input className='border border-gray-300 p-2 focus:outline-emerald-500' type='text' placeholder='Enter username'></input>
          </div>

          <div className='flex flex-col mb-4'>
            <label className='font-bold'>Password</label>
            <input className='border border-gray-300 p-2 focus:outline-emerald-500' type='password' placeholder='Enter password'></input>
          </div>
          
          <button className='bg-emerald-500  text-white px-6 py-2 hover:bg-emerald-700 transition rounded'>Login</button>

        </div>


    </div>
  )
}

export default Login