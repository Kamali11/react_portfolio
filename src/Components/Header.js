import { Bars3Icon } from '@heroicons/react/24/solid'
import { useState } from 'react'


export default function Header() {
    const [toggleMenu, setToggleMenu] = useState(false);



    return <header className="flex justify-between px-5 py-5 md:px-7 md:    py-7 text-white shadow">
        <a className="text-black font-bold md:text-2xl" href="#">KAMALI.DEV</a>
        <nav className="hidden md:block">
            <ul className="flex bg-third gap-5">
                <li className='hover:text-pink-500'><a href="#">Home</a></li>
                <li className='hover:text-pink-500'><a href="#">About</a></li>
                <li className='hover:text-pink-500'><a href="#">Skills</a></li>
                <li className='hover:text-pink-500'><a href="#">Projects</a></li>
                <li className='hover:text-pink-500'><a href="#">Contact</a></li>
               
            </ul>
        </nav>
        {toggleMenu && <nav className="block md:hidden ">
            <ul className="flex flex-col text-white mbl-nav">
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Skills</a></li>
                <li><a href="#">Projects</a></li>
                <li><a href="#">Contact</a></li>
                {/* <li><a href="#">Resume</a></li> */}
            </ul>
        </nav>}
        <button onClick={()=> setToggleMenu(!toggleMenu)} className='block md:hidden'><Bars3Icon className='text-black h-5' /></button>
    </header>
}