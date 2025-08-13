import React from 'react'

export const Score = ({point,time,restart,togglePause,running, allCleared,stop}) => {
  return (
    <div className='bg-white p-4 rounded shadow-md flex flex-col items-start justify-start mb-4'>
        <h3>LET'S PLAY</h3>
        <div className='flex justify-between items-center'>
      <p>Points: </p><input type="text" className='p-1 border border-gray-300 rounded ms-10' value={point} readOnly />
        </div>
      <p>Time: <span className='ms-12'>{time}</span></p>
      <div className='flex gap-2 mt-2'>
        <button >{restart}</button>
        <button 
    onClick={togglePause} 
    disabled={allCleared || time === 0 }
    className={`${allCleared|| time==0 ? 'bg-gray-500 cursor-not-allowed' : ''} ${running ? 'bg-red-500' : 'bg-green-500'} text-white px-4 my-2 py-2 rounded cursor-pointer shadow-md`}>
    {running ? "Pause" : "Resume"}

</button>
        <button >{stop}</button>
      </div>

    </div>
  )
}
