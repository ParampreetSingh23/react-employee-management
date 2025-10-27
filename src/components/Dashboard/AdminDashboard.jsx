import React from 'react'
import Header from '../others/Header'
import CreateTask from '../others/CreateTask'
import AllTask from '../others/AllTask'
const AdminDashboard = () => {
  return (
    <div className='min-h-screen w-screen bg-[#1E1E1E] text-white p-10'>
      <Header />
      <CreateTask/>
      <AllTask/>
         </div>
  )
}

export default AdminDashboard
