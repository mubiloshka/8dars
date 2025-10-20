import React from 'react'
import Card from './Components/Card'
import img1 from './assets/img1.png'
import img2 from './assets/img2.png'
import img3 from './assets/img3.png'
import img4 from './assets/img4.png'
import Info from './Components/Info'
import ocean from './assets/ocean.png'
import mountean from './assets/mountain.png'
import forest from './assets/forest.png'

const App = () => {
  return (
    <div className="min-h-screen bg-[#FFF8F0] p-10">
      <h1 className="text-center font-bold text-5xl mb-10">User Cards</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
        <Card name="Emily Johnson" opisaniye="Product Manager" img={img1} />
        <Card name="Arjun Patel" opisaniye="Software Engineer" img={img2}/>
        <Card name="Carlos Hernández" opisaniye="UI Designer" img={img3}/>
        <Card name="Amina Idris" opisaniye="Marketing Specialist" img={img4}/>
        <Card name="Takumi Sato" opisaniye="Quality Control" img={img1}/>
        <Card name="Chen Wei" opisaniye="Sales Manager" img={img2}/>
        <Card name="Emma Dubois" opisaniye="Data Analyst" img={img3}/>
        <Card name="Igor Sokolov" opisaniye="HR Specialist" img={img4}/>
      </div>

      <div className="min-h-screen bg-[#F8F5F2] flex flex-col items-center p-10">
      <h1 className="text-5xl font-bold mb-10">Info Card</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        <Info
          image={ocean}
          title="Unraveling the Mysteries of the Ocean"
          description="From the mesmerizing marine life that inhabits the coral reefs to the vast and uncharted depths that hold untold secrets, we embark on a journey of discovery and exploration."
        />

        <Info
          image={mountean}
          title="Discovering the World of Mountains"
          description="In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration."
        />

        <Info
          image={forest}
          title="Exploring the Secrets of the Forest"
          description="Step into the mesmerizing realm of the forest, a sanctuary of life teeming with a symphony of sounds, scents, and vibrant green hues."
        />
      </div>
    </div>
    </div>
  )
}

export default App
