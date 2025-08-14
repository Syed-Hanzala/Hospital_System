import React from 'react'
// import {Link, Outlet} from "react-router-dom"

function Navbar() {
  return (
    <>
    <nav className='md:flex block justify-between p-6 shadow-xl'>
        <h2 className='text-3xl md:text-left text-center font-bold text-teal-500'>Med Cure+</h2>
        <ul className='flex flex-row text-[25px] gap-3 '>
            <li>
                <a href="/" className='hover:text-rose-500'>Home</a>
            </li>
            <li>
                <a href="/appointment" className='hover:text-rose-500'>Appointment</a>
            </li>
            <li>
                <a href="/doctors" className='hover:text-rose-50W0'>Doctors</a>
            </li>
            <li>
                <a href="/login" className=' ml-2 bg-emerald-500 text-white p-1 rounded-xl mt-4 px-3 hover:scale-110 transition hover:bg-emerald-700 '>Login</a>
            </li>
        </ul>
    </nav>
    {/* <Outlet/> */}
    </>
  )
}

export default Navbar