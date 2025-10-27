import React from 'react'

const Header = () => {
  return (
    <div className='flex items-center justify-between text-white '>
     <h1 className='text-white text-2xl font-semibold'>Hello , <br /> <span className='text-3xl font-bold'>Param</span> </h1>
     <button className='px-4 py-2 rounded bg-red-500'> Logout </button>
    </div>
  )
}

export default Header