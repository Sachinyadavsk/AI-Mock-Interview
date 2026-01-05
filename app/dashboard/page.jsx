"use client"
import React from 'react'
import AddNewInterview from './_components/AddNewInterview.jsx'
import InterviewList from './_components/InterviewList.jsx'

function Dashbaord() {
  return (
    <div className='p-10'>
      <h2 className='font-bold text-2xl'>Dasboard</h2>
      <h1 className='text-gray-500'>Create and Start your AI Mockup Interview</h1>
      <div className='grid grid-cols-1 md:grid-cols-3 my-5'>
        <AddNewInterview />
      </div>

      {/* Previous Interview List */}
      <InterviewList/>
    </div>
  )
}

export default Dashbaord