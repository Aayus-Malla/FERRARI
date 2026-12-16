'use client'

import Navbar from '../components/Navbar';
import Link from 'next/link';
import SkeletonImage from '../components/SkeletonImage';
import {motion} from 'motion/react';

export default function sportscar() {
    return (
        <>
            <Navbar />

            <motion.div
            initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
            className='sports-car container-fluid p-0'>
                <div className='row g-0 align-items-stretch gallery-row'>
                    <div className="col-md-8">
                        <div className="gallery-item main-img">
                            <SkeletonImage
                                src='/c.webp'
                                alt='sportscar'
                                className='img-fluid w-100 h-100'
                                loading="eager"
                                width={400}
                                height={300}
                            />
                        </div>
                    </div>

                    <div className="col-md-4 d-flex flex-column">
                        <div className="gallery-item top-right">
                            <SkeletonImage
                                src='/c1.webp'
                                alt='track'
                                className='img-fluid w-100 h-100'
                                loading="eager"
                                width={400}
                                height={300}
                            />
                        </div>

                        <div className='row g-0 flex-grow-1'>
                            <div className="col-6">
                                <div className="gallery-item">
                                    <SkeletonImage
                                        src='/c2.webp'
                                        alt='red car'
                                        className='img-fluid w-100 h-100'
                                        loading="lazy"
                                        width={400}
                                        height={300}
                                    />
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="gallery-item">
                                    <SkeletonImage
                                        src='/c3.webp'
                                        alt='logo'
                                        className='img-fluid w-100 h-100'
                                        loading="lazy"
                                        width={400}
                                        height={300}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            <div
             className='s1 container mt-5 mb-0'>
                <div className='row'>
                    <div className='col-md-12'>
                        <div
                            className='s2'>
                            <h2 style={{ fontFamily: 'Orbitron, sans-serif', color: '#72152D' }}>THE ART OF PERFORMANCE</h2>
                            <p style={{ fontFamily: 'Space Grotesk, sans-serif', opacity: '70%' }}>
                                Discover Ferrari's latest generation of sports cars
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="love2 container mb-5">
                <div className="row">
                    <div className="col-md-4">
                        <div
                         className="box1 mt-4 rounded-top">
                            <div className="box2 rounded-top" style={{ position: 'relative', width: '100%', height: '260px', overflow: 'hidden' }}>
                                <SkeletonImage
                                    src="/v13.webp"
                                    alt="LA FERRARI"
                                    fill
                                    sizes="(max-width: 767px) 100vw, 33vw"
                                    style={{ objectFit: 'cover' }}
                                    loading="lazy"
                                />
                            </div>

                            <div className="box5 mt-4">
                                <h3 className="text text-light mx-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                    LA FERRARI
                                </h3>
                            </div>

                            <div className="box4">
                                <Link
                                    href="/details/Laferrari"
                                    className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                                >
                                    Specifications
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div
                         className="box1 mt-4 rounded-top">
                            <div className="box2 rounded-top" style={{ position: 'relative', width: '100%', height: '260px', overflow: 'hidden' }}>
                                <SkeletonImage
                                    src="/v8.webp"
                                    alt="FERRARI SPIDER 448"
                                    fill
                                    sizes="(max-width: 767px) 100vw, 33vw"
                                    style={{ objectFit: 'cover' }}
                                    loading="eager"
                                />
                            </div>

                            <div className="box5 mt-4">
                                <h3 className="text text-light mx-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                    FERRARI SPIDER 448
                                </h3>
                            </div>

                            <div className="box4">
                                <Link
                                    href="/details/Ferrarispider"
                                    className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                                >
                                    Specifications
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div
                         className="box1 mt-4 rounded-top">
                            <div className="box2 rounded-top" style={{ position: 'relative', width: '100%', height: '260px', overflow: 'hidden' }}>
                                <SkeletonImage
                                    src="/hybrid.webp"
                                    alt="FERRARI URGO"
                                    fill
                                    sizes="(max-width: 767px) 100vw, 33vw"
                                    style={{ objectFit: 'cover' }}
                                    loading="eager"
                                />
                            </div>

                            <div className="box5 mt-4">
                                <h3 className="text text-light mx-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                    FERRARI URGO
                                </h3>
                            </div>

                            <div className="box4">
                                <Link
                                    href="/details/Ferrariurgo"
                                    className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                                >
                                    Specifications
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div
                         className="box1 mt-4 rounded-top">
                            <div className="box2 rounded-top" style={{ position: 'relative', width: '100%', height: '260px', overflow: 'hidden' }}>
                                <SkeletonImage
                                    src="/purgo.webp"
                                    alt="FERRARI PUROSANGUE"
                                    fill
                                    sizes="(max-width: 767px) 100vw, 33vw"
                                    style={{ objectFit: 'cover' }}
                                    loading="lazy"
                                />
                            </div>

                            <div className="box5 mt-4">
                                <h3 className="text text-light mx-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                    FERRARI PUROSANGUE
                                </h3>
                            </div>

                            <div className="box4">
                                <Link
                                    href="/details/Ferraripurosangue"
                                    className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                                >
                                    Specifications
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div 
                        className="box1 mt-4 rounded-top">
                            <div className="box2 rounded-top" style={{ position: 'relative', width: '100%', height: '260px', overflow: 'hidden' }}>
                                <SkeletonImage
                                    src="/nf1.webp"
                                    alt="FERRARI F1"
                                    fill
                                    sizes="(max-width: 767px) 100vw, 33vw"
                                    style={{ objectFit: 'cover' }}
                                    loading="eager"
                                />
                            </div>

                            <div className="box5 mt-4">
                                <h3 className="text text-light mx-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                    FERRARI F1
                                </h3>
                            </div>

                            <div className="box4">
                                <Link
                                    href="/details/FerrariF1"
                                    className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                                >
                                    Specifications
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div 
                        className="box1 mt-4 rounded-top">
                            <div className="box2 rounded-top" style={{ position: 'relative', width: '100%', height: '260px', overflow: 'hidden' }}>
                                <SkeletonImage
                                    src="/show.webp"
                                    alt="FERRARI CILINDRI"
                                    fill
                                    sizes="(max-width: 767px) 100vw, 33vw"
                                    style={{ objectFit: 'cover' }}
                                    loading="eager"
                                />
                            </div>

                            <div className="box5 mt-4">
                                <h3 className="text text-light mx-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                    FERRARI CILINDRI
                                </h3>
                            </div>

                            <div className="box4">
                                <Link
                                    href="/details/FerrariCilindri"
                                    className="btn btn-outline-primary mx-2 mb-3 fs-6 mt-3"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                                >
                                    Specifications
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }}
                className="love5 mt-5 mb-1 container-fluid p-0"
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