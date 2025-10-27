
import React from 'react'

const CreateTask = () => {
  return (
    <div className='flex justify-center mt-10'>
        <form
          action=""
          className='bg-[#252525] shadow-lg rounded-xl p-8 w-full max-w-5xl grid grid-cols-2 gap-8 '
        >
          {/* LEFT SIDE */}
          <div className='flex flex-col gap-4'>
            {/* Task Title */}
            <div className='flex flex-col gap-1'>
              <label className='text-sm text-gray-300'>Task Title</label>
              <input
                type="text"
                placeholder="Make a UI design"
                className='bg-transparent border border-gray-600 rounded-md px-3 py-2 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-emerald-400'
              />
            </div>

            {/* Date */}
            <div className='flex flex-col gap-1'>
              <label className='text-sm text-gray-300'>Date</label>
              <input
                type="date"
                className='bg-transparent border border-gray-600 rounded-md px-3 py-2 text-gray-400 focus:outline-none focus:border-emerald-400'
              />
            </div>

            {/* Assign To */}
            <div className='flex flex-col gap-1'>
              <label className='text-sm text-gray-300'>Assign To</label>
              <input
                type="text"
                placeholder="employee name"
                className='bg-transparent border border-gray-600 rounded-md px-3 py-2 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-emerald-400'
              />
            </div>

            {/* Category */}
            <div className='flex flex-col gap-1'>
              <label className='text-sm text-gray-300'>Category</label>
              <input
                type="text"
                placeholder="design, dev, etc"
                className='bg-transparent border border-gray-600 rounded-md px-3 py-2 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-emerald-400'
              />
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className='flex flex-col justify-between'>
            <div className='flex flex-col gap-2'>
              <label className='text-sm text-gray-300'>Description</label>
              <textarea
                placeholder="Enter description"
                rows="6"
                className='bg-transparent border border-gray-600 rounded-md px-3 py-2 text-gray-200 placeholder-gray-500 resize-none focus:outline-none focus:border-emerald-400'
              ></textarea>
            </div>

            <button
              type="submit"
              className='mt-6 bg-emerald-400 hover:bg-emerald-500 text-gray-900 font-semibold py-2.5 rounded-md transition-all duration-300'
            >
              Create Task
            </button>
          </div>
        </form>
      </div>

  )
}

export default CreateTask