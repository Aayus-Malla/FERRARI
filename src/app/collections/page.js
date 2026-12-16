'use client'

import Navbar from '../components/Navbar';
import SkeletonImage from '../components/SkeletonImage';
import {motion} from 'motion/react';

export default function Collections() {
    return (
        <>
            <Navbar />

            <motion.div
            initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
            className='c container-fluid p-0'>
                <div className='row g-0'>
                    <div className='col-md-12'>
                        <div className='collection-card'>
                            <SkeletonImage
                                src='/col3.webp'
                                alt='Ferrari Collections'
                                fill
                                sizes='100vw'
                                style={{ objectFit: 'cover' }}
                                loading='eager'
                            />
                        </div>
                    </div>
                </div>
            </motion.div>

            <div 
            className='c1 container mt-5 mb-0'>
                <div className='row'>
                    <div className='col-md-12'>
                        <div className='c2'>
                            <div className='c3' style={{ fontFamily: 'Orbitron, sans-serif', color: '#72152D' }}>FERRARI HERITAGE</div>
                            <p style={{ fontFamily: 'Space Grotesk, sans-serif', opacity: '60%' }}>
                                A legacy born from racing and shaped by decades of innovation
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className='c5 container mb-5 mt-3'>
                <div className='row g-1'>
                    <div className='col-md-3 col-6 mb-1'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/f40.webp'
                                alt='Ferrari 1962 Model'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='eager'
                            />
                        </div>
                        <div className='history text-center mt-2' style={{ fontFamily: 'Orbitron, sans-serif', opacity: '70%' }}>
                            1962 MODEL
                        </div>
                    </div>

                    <div className='col-md-3 col-6'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/f50.webp'
                                alt='Ferrari 1987 Model'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                        <div className='history text-center mt-2' style={{ fontFamily: 'Orbitron, sans-serif', opacity: '70%' }}>
                            1987 MODEL
                        </div>
                    </div>

                    <div className='col-md-3 col-6'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/geto.webp'
                                alt='Ferrari 1995 Model'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                        <div className='history text-center mt-2' style={{ fontFamily: 'Orbitron, sans-serif', opacity: '70%' }}>
                            1995 MODEL
                        </div>
                    </div>

                    <div className='col-md-3 col-6'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/enzo.webp'
                                alt='Ferrari 2002 Model'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                        <div className='history text-center mt-2' style={{ fontFamily: 'Orbitron, sans-serif', opacity: '70%' }}>
                            2002 MODEL
                        </div>
                    </div>
                </div>
            </div>

            <div className='c1 container mt-3 mb-5'>
                <div className='row'>
                    <div className='col-md-12'>
                        <div className='c2'>
                            <div className='c3' style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                <span className=''>GALLERY</span> OF FERRARI
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='c5 container mb-5 mt-3'>
                <div className='row g-1'>
                    <div className='col-md-3 col-6 mb-1'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/j1.webp'
                                alt='Ferrari gallery 1'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-3 col-6'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/j2.webp'
                                alt='Ferrari gallery 2'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-3 col-6'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/j3.webp'
                                alt='Ferrari gallery 3'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-3 col-6 mb-2'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/j4.webp'
                                alt='Ferrari gallery 4'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>
                </div>

                <div className='row g-1'>
                    <div className='col-md-3 col-6 mb-1'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/j5.webp'
                                alt='Ferrari gallery 5'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-3 col-6'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/j6.webp'
                                alt='Ferrari gallery 6'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-3 col-6'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/geto.webp'
                                alt='Ferrari gallery 7'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-3 col-6 mb-2'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/j7.webp'
                                alt='Ferrari gallery 8'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>
                </div>

                <div className='row g-1'>
                    <div className='col-md-3 col-6 mb-1'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/j8.webp'
                                alt='Ferrari gallery 9'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-3 col-6'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/j9.webp'
                                alt='Ferrari gallery 10'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-3 col-6'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/j11.webp'
                                alt='Ferrari gallery 11'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-3 col-6'>
                        <div className='c5a'>
                            <SkeletonImage
                                src='/j13.webp'
                                alt='Ferrari gallery 12'
                                width={400}
                                height={300}
                                className='img-fluid w-100 gallery-img'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                className="love5 mb-1 container-fluid p-0"
                style={{ backgroundColor: 'black', fontFamily: 'Orbitron, sans-serif', fontSize: '0.8rem' }}
            >
                <div className="footer">
                    <div className='c container'>
                        <div className="row">
                            <div className="row gx-0">
                                <div className="col-md-3">
                                    <div className="futer p-5" style={{ color: '#F0EBE3' }}>
                                        <div className="help mb-3 fs-6" style={{ color: '#84172C' }}>RACING</div>
                                        <p className="mb-2">SF-26</p>
                                        <p className="mb-2">Charles Leclerc</p>
                                        <p className="mb-2">Hypercar</p>
                                        <p className="mb-2">Hypersail</p>
                                        <p className="mb-0">Esports</p>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="futer p-5" style={{ color: '#F0EBE3' }}>
                                        <div className="help mb-3 fs-6" style={{ color: '#84172C' }}>SPORTS CARS</div>
                                        <p className="mb-2">Range</p>
                                        <p className="mb-2">Configure your Ferrari</p>
                                        <p className="mb-2">MyFerrari</p>
                                        <p className="mb-2">Dealers</p>
                                        <p className="mb-0">Recall information</p>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="futer p-5" style={{ color: '#F0EBE3' }}>
                                        <div className="help mb-3 fs-6" style={{ color: '#84172C' }}>COLLECTIONS</div>
                                        <p className="mb-2">Men</p>
                                        <p className="mb-2">Women</p>
                                        <p className="mb-2">Kids</p>
                                        <p className="mb-2">Collectibles</p>
                                        <p className="mb-0">Scuderia Ferrari Selection</p>
                                    </div>
                                </div>
                                <div className="col-md-3 text-md-end">
                                    <div className="futer p-5" style={{ color: '#F0EBE3' }}>
                                        <div className="help mb-3 fs-6" style={{ color: '#84172C' }}>ABOUT US</div>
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
            </motion.div>
        </>
    );
}