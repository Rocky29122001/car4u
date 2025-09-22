import React, { useState } from 'react'
import { Link } from 'react-router-dom';

function Nav() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useState(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return (
        <>
            <nav className={`px-[12%] text-white fixed top-0 left-0 w-full z-[9999] 
                transition-all duration-300 ${isScrolled ? 'bg-[#111111] shadow-md' :
                'bg-transparent'
                }`}>
                    <div className="navbar max-w-7xl py-4 flex items-center justify-between relative">
                        <Link to = '/' className="text-2xl md:text-4xl font-bold logo
                        font-bricolage">
                            Car <span>4U</span>
                        </Link>
                    </div>
            </nav>
        </>
    )
}

        export default Nav  