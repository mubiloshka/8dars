import React from 'react'

const Card = ({ name, opisaniye, bg , img }) => {
  return (
    <div
      className={`w-[250px] h-[350px] bg-[#FCF2E5] rounded-2xl  flex flex-col items-center p-5  ${bg}`}
    >
      <img
        src={img}
        alt=''
        className=""
      />
      <h1 className="text-2xl font-bold text-center">{name }</h1>
      <p className="text-center text-gray-600 mt-2">
        {opisaniye}
      </p>
    </div>
  )
}

export default Card
