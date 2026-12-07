import React, { useState } from 'react'

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faRightFromBracket } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from 'react-router-dom';
import { faUserPlus } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    return (
        <div className="fixed top-0 z-50 flex w-full flex-wrap items-center justify-between border-2 border-blue-600 bg-white px-4 py-2 sm:px-6">
            <div className='flex min-w-0 items-center'>
                <div className='mr-3 flex items-center rounded-lg px-1 py-1 hover:shadow-2xl sm:mr-6'>
                    <div className='mr-2 rounded-full border-2 border-black bg-blue-400 px-1 py-1 text-2xl sm:text-3xl'><FontAwesomeIcon icon={faGlobe} className="text-black" /></div>
                    <h1 className='truncate text-xl font-bold sm:text-2xl lg:text-3xl'>connectGlobally</h1>
                </div>
                <div className='hidden lg:mr-8 lg:block'>
                    <Link to={"/"} className='font-semibold text-gray-600'>Home</Link>
                </div>
                <div className='hidden lg:mr-8 lg:block'>
                    <Link to={"/products"} className='font-semibold text-gray-600'>Products</Link>
                </div>
                <div className='hidden lg:mr-8 lg:block'>
                    <Link to={"/about"} className='font-semibold text-gray-600'>About</Link>
                </div>
            </div>


            <button
                aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isOpen}
                className="rounded-lg px-3 py-2 text-2xl lg:hidden"
                onClick={() => setIsOpen(!isOpen)}
            >
                ☰
            </button>
            {isOpen && (
                <div className="flex w-full flex-col gap-3 border-t border-gray-100 py-3 lg:hidden">
                    <Link to={"/"} className='font-semibold text-gray-600'>Home</Link>
                    <Link to={"/products"} className='font-semibold text-gray-600'>Products</Link>
                    <Link to={"/about"} className='font-semibold text-gray-600'>About</Link>
                </div>
            )}



        </div>
    )
}

export default Navbar