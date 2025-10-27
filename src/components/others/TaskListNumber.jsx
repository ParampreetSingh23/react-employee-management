import React from 'react'

const TaskListNumber = () => {
  return (
    <div className=' flex justify-between gap-5'>
     <div className='rounded-xl w-[45%] mt-20 bg-red-300 flex flex-col items-center gap-5 px-10 py-8 font-semibold text-white'>
     <h1 className='text-2xl'>0</h1>
     <h2 className='text-2xl font-medium'>New Task</h2>
     </div>
  
      <div className='rounded-xl w-[45%] mt-20 bg-blue-300 flex flex-col items-center gap-5 px-10 py-8 font-semibold text-white'>
     <h1 className='text-2xl'>0</h1>
     <h2 className='text-2xl font-medium'>New Task</h2>
     </div>

      <div className='rounded-xl w-[45%] mt-20 bg-yellow-300 flex flex-col items-center gap-5 px-10 py-8 font-semibold text-white'>
     <h1 className='text-2xl'>0</h1>
     <h2 className='text-2xl font-medium'>New Task</h2>
     </div>

      <div className='rounded-xl w-[45%] mt-20 bg-emerald-300 flex flex-col items-center gap-5 px-10 py-8 font-semibold text-white'>
     <h1 className='text-2xl'>0</h1>
     <h2 className='text-2xl font-medium'>New Task</h2>
     </div>
    </div>
  )
}

export default TaskListNumber