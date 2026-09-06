'use client';
import Navbar from '../components/Navbar';
import Image from 'next/image';

export default function Collections() {
    return (
        <>
        <Navbar/>

        <div className='c container-fluid p-0'>
            <div className='row g-0'>
                <div className='col-md-12'>
                    <div className='collection-card'>
                        <Image src='/col3.jpeg' alt='' fill style={{ objectFit: 'cover' }} priority/>
                    </div>
                </div>
            </div>
        </div>

        <div className='c1 container mt-5 mb-0'>
            <div className='row'>
                <div className='col-md-12'>
                    <div className='c2'>
                        <div className='c3' style={{fontFamily: 'Orbitron, sans-serif'}}>FERRARI HERITAGE</div>
                        <p style={{fontFamily: 'Space Grotesk, sans-serif', opacity: '60%'}}>A legacy born from racing and shaped by decades of innovation</p>
                    </div>
                </div>
            </div>
        </div>

        <div className='c5 container mb-5 mt-3'>
            <div className='row g-1'>
                <div className='col-md-3 col-6 mb-1'>
                    <div className='c5a'>
                        <Image src='/f40.jpeg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                    <div className='history text-center mt-2 mt-2' style={{fontFamily: 'Orbitron, sans-serif', opacity: '70%'}}>1962 MODEL</div>
                </div>

                <div className='col-md-3 col-6'>
                    <div className='c5a'>
                        <Image src='/f50.jpeg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                    <div className='history text-center mt-2' style={{fontFamily: 'Orbitron, sans-serif', opacity: '70%'}}>1987 MODEL</div>
                </div>

                <div className='col-md-3 col-6'>
                    <div className='c5a'>
                        <Image src='/geto.jpg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                    <div className='history text-center mt-2' style={{fontFamily: 'Orbitron, sans-serif', opacity: '70%'}}>1995 MODEL</div>
                </div>

                <div className='col-md-3 col-6'>
                    <div className='c5a'>
                        <Image src='/enzo.jpeg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                    <div className='history text-center mt-2' style={{fontFamily: 'Orbitron, sans-serif', opacity: '70%'}}>2002 MODEL</div>
                </div>
            </div>
        </div>

        <div className='c1 container mt-3 mb-5'>
            <div className='row'>
                <div className='col-md-12'>
                    <div className='c2'>
                        <div className='c3' style={{fontFamily: 'Orbitron, sans-serif'}}><span className=''>GALLERY</span> OF FERRARI</div>
                    </div>
                </div>
            </div>
        </div>

        <div className='c5 container mb-5 mt-3'>
            <div className='row g-1'>
                <div className='col-md-3 col-6 mb-1'>
                    <div className='c5a'>
                        <Image src='/j1.jpg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>

                <div className='col-md-3 col-6'>
                    <div className='c5a'>
                        <Image src='/j2.jpg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>

                <div className='col-md-3 col-6'>
                    <div className='c5a'>
                        <Image src='/j3.jpg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>

                <div className='col-md-3 col-6 mb-2'>
                    <div className='c5a'>
                        <Image src='/j4.jpg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>
            </div>

            <div className='row g-1'>
                <div className='col-md-3 col-6 mb-1'>
                    <div className='c5a'>
                        <Image src='/j5.jpg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>

                <div className='col-md-3 col-6'>
                    <div className='c5a'>
                        <Image src='/j6.jpg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>

                <div className='col-md-3 col-6'>
                    <div className='c5a'>
                        <Image src='/geto.jpg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>

                <div className='col-md-3 col-6 mb-2'>
                    <div className='c5a'>
                        <Image src='/j7.jpg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>
            </div>

            <div className='row g-1'>
                <div className='col-md-3 col-6 mb-1'>
                    <div className='c5a'>
                        <Image src='/j8.jpeg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>

                <div className='col-md-3 col-6'>
                    <div className='c5a'>
                        <Image src='/j9.jpeg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>

                <div className='col-md-3 col-6'>
                    <div className='c5a'>
                        <Image src='/j11.jpeg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>

                <div className='col-md-3 col-6'>
                    <div className='c5a'>
                        <Image src='/j13.jpg' alt='' width={400} height={300}  className="img-fluid w-100 gallery-img" style={{objectFit: 'cover'}}/>
                    </div>
                </div>
            </div>
        </div>

        <div className="love5 mb-1 container-fluid p-0" style={{     backgroundColor: 'black', fontFamily: 'Orbitron, sans-serif',     fontSize: '0.8rem'}}>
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