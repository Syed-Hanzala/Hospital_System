import React from 'react'

function Hero() {
  return (
    <div className='flex items-center md:flex-row flex-col-reverse mt-8 justify-center gap-4'>
        <div className="hero-info max-w-[500px] p-3">
            <h1 className='text-4xl mb-4 font-bold'>Welcome</h1>
            <p className='text-2xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati, ad inventore voluptas atque rerum adipisci cupiditate sit praesentium aut facere error voluptates quibusdam dolorum quo reiciendis quas. Molestias, laudantium magni!</p>
            <button className='bg-emerald-500 text-white p-2 rounded-xl mt-4 font-bold px-3 hover:scale-110 transition hover:bg-emerald-700'>Book Appointment</button>
        </div>

        <div className="hero-img">
            <img src="./assets/hero-img.jpg" width="700px" alt="" />
        </div>
    </div>
  )
}

export default Hero