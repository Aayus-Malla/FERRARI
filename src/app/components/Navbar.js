"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {motion} from 'motion/react';

export default function Navbar(){
   const pathname = usePathname();
   const isActive = (path) => pathname === path ? "active" : "";
  return(
    <>
    <div className='site-navbar'>
            <motion.nav 
            initial={{ opacity: 0, y: -120 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="awesome navbar navbar-expand-lg" style={{background: 'linear-gradient(to right, #F3E8D3 0%, #F3E8D3 60%, #72152D 100%)'}}>
                <div className="container-fluid">
                  <Link className="navbar-brand" href="/">
                    <Image 
                      src="/logo.svg"     
                      alt="Logo" 
                      width={120}         
                      height={40}         
                      priority            
                    />
                  </Link>
                  <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                  </button>
                  <div className="mintu collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-4">
                      <li className="nav-item">
                        <Link className={`nav-link ${isActive('/')}`} href="/">Racing</Link>                      
                      </li>
                      <li className="nav-item">
                         <Link className={`nav-link ${isActive('/sportscar')}`} href="/sportscar">Sports Car</Link>
                      </li>
                      <li className="nav-item">
                         <Link className={`nav-link ${isActive('/collections')}`} href="/collections">Collections</Link>
                      </li>
                      <li className="nav-item">
                        <Link className={`nav-link ${isActive('/experiences')}`} href="/experiences">Experiences</Link>
                      </li>
                      <li className="nav-item">
                         <Link className={`nav-link ${isActive('/aboutus')}`} href="/aboutus">About Us</Link>
                      </li>
                    </ul>
                  </div>
                </div>
            </motion.nav>
          {/* </div>
        </div>
      </div> */}
    </div>
    </>
  )
}