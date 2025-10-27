import React, { useState } from 'react'

const Login = () => {
 const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')


 const submitHandler = (e) =>{
   e.preventDefault();
   console.log("Submitted");
   setEmail('')
   setPass('')
 } 
 return (
  <div className='flex h-screen w-screen items-center justify-center'>
   <div className='border-2 border-emerald-300 px-15 py-20 rounded-3xl'>
    <form onSubmit={(e)=>{submitHandler(e)}} action="" className='flex flex-col items-center justify-center gap-8'>
     <input onChange={(e)=>{
       setEmail(e.target.value)
     }}
     value={email}
     required type="email" placeholder='email' className='border-2 border-emerald-300 px-5 py-3 outline-0 rounded-full text-white bg-transparent' />
     <input  onChange={(e)=>{
       setPass(e.target.value)
     }}
     value={pass}
     required type="password" placeholder='password' className='border-2 border-emerald-300 px-5 py-3 outline-0 rounded-full text-white bg-transparent' />
     <button className='bg-emerald-300 px-5 py-3 outline-0 rounded-full text-white  '>Log In</button>
    </form>
   </div>
  </div>
 )
}

export default Login