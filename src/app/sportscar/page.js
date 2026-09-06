'use client';
import Navbar from '../components/Navbar';
import Link from 'next/link';
import Image from 'next/image';

export default function sportscar() {
    return (
    <>
    <Navbar/>

    <div className='sports-car container-fluid p-0'>
    <div className='row g-0 align-items-stretch gallery-row'>
        <div className="col-md-8">
            <div className="gallery-item main-img">
                <Image src='/c.jpeg' alt='sportscar' className='img-fluid w-100 h-100' loading="lazy" width={400} height={300}/>
            </div>
        </div>
        
        <div className="col-md-4 d-flex flex-column">
            <div className="gallery-item top-right">
                <Image src='/c1.jpeg' alt='track' className='img-fluid w-100 h-100' loading="lazy" width={400} height={300}/>
            </div>

            <div className='row g-0 flex-grow-1'>
                <div className="col-6">
                    <div className="gallery-item">
                        <Image src='/c2.jpg' alt='red car' className='img-fluid w-100 h-100' loading="lazy" width={400} height={300}/>
                    </div>
                </div>
                <div className="col-6">
                    <div className="gallery-item">
                        <Image src='/c3.jpg' alt='logo' className='img-fluid w-100 h-100' loading="lazy" width={400} height={300}/>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </div>

    <div className='s1 container mt-5 mb-0'>
        <div className='row'>
            <div className='col-md-12'>
                <div className='s2'>
                    <h2 style={{fontFamily: 'Orbitron, sans-serif'}}>THE ART OF PERFORMANCE</h2>
                    <p style={{fontFamily: 'Space Grotesk, sans-serif', opacity: '70%'}}>Discover Ferrari's latest generation of sports cars</p>
                </div>
            </div>
        </div>
    </div>

    <div className="love2 container mb-5">
            <div className="row">
                <div className="col-md-4">
                    <div className="box1 mt-4 rounded-top">
                        <div className="box2">
                         <Image src="/v13.jpg" alt="" className="rounded-top" width={400} height={300} loading="lazy"/>
                        </div>

                        <div className="box5 mt-4">
                         <h3 className="text text-light mx-3" style={{fontFamily: 'Orbitron, sans-serif'}}>LA FERRARI</h3>
                        </div>

                        <div className="box4">
                          <Link href="/details/Laferrari" className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Specifications</Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-4 rounded-top">
                        <div className="box2">
                         <Image src="/v8.jpg" alt="" className="rounded-top" width={400} height={300} loading="lazy"/>
                        </div>

                        <div className="box5 mt-4">
                         <h3 className="text text-light mx-3" style={{fontFamily: 'Orbitron, sans-serif'}}>FERRARI SPIDER 448</h3>
                        </div>

                        <div className="box4">
                          <Link href="/details/Ferrarispider" className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Specifications</Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-4 rounded-top">
                        <div className="box2">
                         <Image src="/hybrid.jpg" alt="" className="rounded-top" width={400} height={300} loading="lazy"/>
                        </div>

                        <div className="box5 mt-4">
                         <h3 className="text text-light mx-3" style={{fontFamily: 'Orbitron, sans-serif'}}>FERRARI URGO</h3>
                        </div>

                        <div className="box4">
                          <Link href="/details/Ferrariurgo" className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Specifications</Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-4 rounded-top">
                        <div className="box2">
                         <Image src="/purgo.jpg" alt="" className="rounded-top" width={400} height={300} loading="lazy"/>
                        </div>

                        <div className="box5 mt-4">
                         <h3 className="text text-light mx-3" style={{fontFamily: 'Orbitron, sans-serif'}}>FERRARI PUROSANGUE</h3>
                        </div>

                        <div className="box4">
                          <Link href="/details/Ferraripurosangue" className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Specifications</Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-4 rounded-top">
                        <div className="box2">
                         <Image src="/nf1.jpeg" alt="" className="rounded-top" width={400} height={300} loading="lazy"/>
                        </div>

                        <div className="box5 mt-4">
                         <h3 className="text text-light mx-3" style={{fontFamily: 'Orbitron, sans-serif'}}>FERRARI F1</h3>
                        </div>

                        <div className="box4">
                          <Link href="/details/FerrariF1" className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Specifications</Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="box1 mt-4 rounded-top">
                        <div className="box2">
                         <Image src="/show.jpeg" alt="" className="rounded-top" width={400} height={300} loading="lazy"/>
                        </div>

                        <div className="box5 mt-4">
                         <h3 className="text text-light mx-3" style={{fontFamily: 'Orbitron, sans-serif'}}>FERRARI CILINDRI</h3>
                        </div>

                        <div className="box4">
                          <Link href="/details/FerrariCilindri" className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Specifications</Link>
                        </div>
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