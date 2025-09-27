import React from 'react'

export const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-green-100 to-white px-6 py-12 md:flex items-center justify-between max-w-7xl mx-auto rounded-xl mt-10">
      
      {/*left side */}
      
        <div className='md:w-1/2 space-y-4'>
        <h1 className='text-4xl md:text-5xl font-bold text-green-800'> fast delibery</h1>
        <p className='text-gray-800'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet sapiente adipisci quisquam, dicta quod repellendus delectus illum necessitatibus esse ea similique deleniti dolore est. Alias nam eum nesciunt nisi dolorum!</p>
          <button className='rounded-lg px-4 mt-4 bg-green-500 hover:bg-green-700 text-white font-semibold  py-3 '>shop now</button>
        </div>
        {/*right */}
        <div className='md:w-1/2 mt-8 ml-0 md:mt-0 '>
        <img className='w-full max-w-md mx-auto h-50' src="https://www.creativefabrica.com/wp-content/uploads/2021/03/02/Shopping-bag-Hand-holding-a-shopping-Graphics-9096002-1.png" alt="" />

        </div>

    </section>
  )
}
export default Hero