import React, { useState } from 'react'
import Nav from '../components/Nav'
import Categaries from '../Categery'
import Card from '../components/Card'
import { food_items } from '../food'

function Home() {
  // initialize state with full food_items array
  let [cate, setCate] = useState(food_items)

  function filter(category) {
    if (category === "All") {
      setCate(food_items)
    } else {
      let newList = food_items.filter((item) => item.food_category === category)
      setCate(newList)
    }
  }

  return (
    <div className='bg-slate-200 w-full min-h-screen'>
      <Nav />

      {/* Category section */}
 
 <div className='flex flex-wrap justify-center items-center gap-5 mt-10'>
  {Categaries.map((item) => {
    return (
      <div
        key={item.title}
        className="w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-green-200 cursor-pointer transition-all duration-200"
        onClick={() => filter(item.title)}>
        {item.icon}
        {item.title}
      </div>
    )
  })}
</div>

      {/* Food items section */}
      <div className='w-full flex flex-wrap gap-5 p-5 justify-center items-center'>
        {cate.map((item) => {
          return (
            <Card
              key={item.id}
              name={item.food_name}
              image={item.food_image}
              id={item.id}
              price={item.price}
              type={item.food_type}
            />
          )
        })}
      </div>
    </div>
  )
}

export default Home
