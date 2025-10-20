import React from 'react'

const Info = ({ image, title, description }) => {
  return (
    <div className="w-[360px] h-[566px] bg-white rounded-xl shadow-md flex flex-col overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <img
        src={image}
        alt=''
        className="w-full h-[230px] object-cover"
      />
      <div className="p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-lg font-bold text-blue-700 mb-2">{title}</h2>
          <p className="text-gray-700 text-sm ">{description}</p>
        </div>
        <button className="mt-6 bg-blue-600 text-white font-semibold py-2 px-4 rounded-md w-fit">
          Read now
        </button>
      </div>
    </div>
  )
}

export default Info
