'use client';
import Image from 'next/image'
import { useEffect, useRef } from "react";

export default function Homepage(){
    //ai code
    const carouselRef = useRef(null);

    useEffect(() => {
        const bootstrap = require("bootstrap/dist/js/bootstrap.bundle.min.js");

        if (carouselRef.current) {
            const carouselInstance = new bootstrap.Carousel(carouselRef.current, {
                interval: 3000, // 3 seconds 
                ride: "carousel"
            });
            
            carouselInstance.cycle();
        }
    }, []);
    //to here only

    return(
        <>
            <div className="ab1">
                <div ref={carouselRef} id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel" data-bs-interval="1000">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                        <img src="/hero2.jpg" className="d-block w-100" alt="..."/>
                        </div>
                        <div className="carousel-item">
                        <img src="/hero6.jpg" className="d-block w-100" alt="..."/>
                        </div>
                        <div className="carousel-item">
                        <img src="/hero3.jpg" className="d-block w-100" alt="..."/>
                        </div>
                    </div>
                </div>
            </div>

            <div className='a container mt-5'>
                <div className='row align-items-center'>
                    <div className='col-md-6'>
                        <div className='a2'>
                            <h1 style={{fontFamily: 'Orbitron, sans-serif'}}>Welcome to Ferrari</h1>
                            <p className='mt-4 fw-bold' style={{fontFamily: 'Gruppo, sans-serif'}}>Experience the thrill of driving a Ferrari, where precision engineering meets unparalleled performance. Our collection of luxury sports cars is designed to ignite your passion for speed and style. Discover the perfect blend of power, elegance, and innovation that defines the Ferrari legacy.</p>
                        </div>
                    </div>
                    <div className='col-md-6'>
                        <div className='a1 mb-2'>
                           <Image src="/ferrari.jpg" alt="Ferrari" className='img-fluid' width={400} height={300} loading="lazy"/>
                        </div>
                    </div>
                </div>
            </div>

            <div className='b container mt-5 mb-3'>
                <div className='row'>
                    <div className='col-md-6'>
                        <div className='b1'>
                           <Image src="/f1.jpg" alt="Ferrari" className='img-fluid' width={400} height={300} loading="lazy"/>
                        </div>
                    </div>

                    <div className='col-md-6'>
                        <div className='b2'>
                            <Image src="/f2.jpg" alt="Ferrari" className='img-fluid' width={400} height={300} loading="lazy"/>
                        </div>
                    </div>
                </div>
            </div>

        <div className="love5 mt-5 mb-1 container-fluid p-0" style={{ backgroundColor: 'black', fontFamily: 'Orbitron, sans-serif', fontSize: '0.8rem'}}>
            <div className="footer">
                <div className='c container'>
                    <div className="row">
                <div className="row gx-0">
                    <div className="col-md-3">
                        <div className="futer p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-6" style={{color: '#84172C'}}>RACING</div>
                            <p className="mb-2">SF-26</p>
                            <p className="mb-2">Charles Leclerc</p>
                            <p className="mb-2">Hypercar</p>
                            <p className="mb-2">Hypersail</p>
                            <p className="mb-0">Esports</p>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="futer p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-6" style={{color: '#84172C'}}>SPORTS CARS</div>
                            <p className="mb-2">Range</p>
                            <p className="mb-2">Configure your Ferrari</p>
                            <p className="mb-2">MyFerrari</p>
                            <p className="mb-2">Dealers</p>
                            <p className="mb-0">Recall information</p>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <div className="futer p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-6" style={{color: '#84172C'}}>COLLECTIONS</div>
                            <p className="mb-2">Men</p>
                            <p className="mb-2">Women</p>
                            <p className="mb-2">Kids</p>
                            <p className="mb-2">Collectibles</p>
                            <p className="mb-0">Scuderia Ferrari Selection</p>
                        </div>
                    </div>
                    <div className="col-md-3 text-md-end">
                        <div className="futer p-5" style={{color: '#F0EBE3'}}>
                            <div className="help mb-3 fs-6" style={{color: '#84172C'}}>ABOUT US</div>
                            <p className="mb-2">Corporate</p>
                            <p className="mb-2">Sustainability</p>
                            <p className="mb-2">News</p>
                            <p className="mb-2">Magazine</p>
                            <p className="mb-0">Join us</p>
                        </div>
                    </div>
                    <div className="copyright d-flex justify-content-center">
                        <p>&copy; 2026 FERRARI. All Rights Reserved.</p>
                    </div>
                    </div>
                    </div> 
                </div> 
            </div>  
        </div> 
        </>
    )
}