'use client'

import Navbar from '../components/Navbar';
import SkeletonImage from '../components/SkeletonImage';
import {motion} from 'motion/react';

export default function Experiences() {
    return (
        <>
            <Navbar />

            <motion.div
            initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: 'easeOut' }} viewport={{ once: false, amount: 0.1 }} 
            className='e container mt-5'>
                <div className='row'>
                    <div className='col-md-12'>
                        <div className='e1'>
                            <div className='e2' style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                LIVE THE <span>FERRARI</span> EXPERIENCE
                            </div>
                            <p style={{ fontFamily: 'Space Grotesk, sans-serif', opacity: '70%' }}>
                                Beyond the road. Beyond expectations
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            <div className='ea container mt-4'>
                <div className='row align-items-center'>
                    <div className='col-md-6'>
                        <div className='ea3'>
                            <SkeletonImage
                                src='/race.webp'
                                alt='Ferrari racing experience'
                                fill
                                sizes='(max-width: 767px) 100vw, 50vw'
                                style={{ objectFit: 'cover' }}
                                loading='eager'
                            />
                        </div>
                    </div>

                    <div className='col-md-6'>
                        <div className='ea1'>
                            <div className='ea2 fw-bold' style={{ fontFamily: 'Gruppo, sans-serif' }}>
                                Live the Ferrari Experience: A masterclass in speed and precision. From the technical mastery of Corso Pilota to the pure adrenaline of the racing line, discover what it means to push the limits of performance on the world's most iconic circuits.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='ea container mt-4'>
                <div className='row align-items-center'>
                    <div className='col-md-6'>
                        <div className='ea3'>
                            <SkeletonImage
                                src='/fh1.webp'
                                alt='Ferrari cockpit'
                                fill
                                sizes='(max-width: 767px) 100vw, 50vw'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-6'>
                        <div className='ea1'>
                            <div className='ea2 fw-bold' style={{ fontFamily: 'Gruppo, sans-serif' }}>
                                Take the Seat of Power: Experience the raw synergy of man and machine. Strapped into the heart of a legend, every sense is heightened, every input is precise, and every second is pure adrenaline. This is not just driving—this is mastery.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='ea container mt-4'>
                <div className='row align-items-center'>
                    <div className='col-md-6'>
                        <div className='ea3'>
                            <SkeletonImage
                                src='/gh1.webp'
                                alt='Maranello factory'
                                fill
                                sizes='(max-width: 767px) 100vw, 50vw'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-6'>
                        <div className='ea1'>
                            <div className='ea2 fw-bold' style={{ fontFamily: 'Gruppo, sans-serif' }}>
                                The Heart of Maranello: Witness the birth of excellence. Step inside the world’s most advanced automotive atelier, where visionary engineering meets artisanal mastery. Discover the meticulous journey of every Ferrari, from the first spark of assembly to the final roar of the engine.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='ea container mt-4'>
                <div className='row align-items-center'>
                    <div className='col-md-6'>
                        <div className='ea3'>
                            <SkeletonImage
                                src='/gh3.webp'
                                alt='Ferrari mid-engine track performance'
                                fill
                                sizes='(max-width: 767px) 100vw, 50vw'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-6'>
                        <div className='ea1'>
                            <div className='ea2 fw-bold' style={{ fontFamily: 'Gruppo, sans-serif' }}>
                                Competitive spirit and aerodynamic precision of Ferrari’s mid-engine legends. It represents the thrill of pushing mechanical limits on a professional circuit, where high-speed cornering and tactical racing lines transform a drive into an elite athletic performance.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='ea container mt-4'>
                <div className='row align-items-center'>
                    <div className='col-md-6'>
                        <div className='ea3'>
                            <SkeletonImage
                                src='/gh4.webp'
                                alt='Ferrari Human-Machine Interface'
                                fill
                                sizes='(max-width: 767px) 100vw, 50vw'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-6'>
                        <div className='ea1'>
                            <div className='ea2 fw-bold' style={{ fontFamily: 'Gruppo, sans-serif' }}>
                                "Human-Machine Interface" at the heart of every Ferrari. It represents the focused, quiet confidence of commanding a masterpiece of engineering on a professional circuit, where every control is designed for ultimate precision and total immersion.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='ea container mt-4'>
                <div className='row align-items-center'>
                    <div className='col-md-6'>
                        <div className='ea3'>
                            <SkeletonImage
                                src='/gh5.webp'
                                alt='Maranello assembly process'
                                fill
                                sizes='(max-width: 767px) 100vw, 50vw'
                                style={{ objectFit: 'cover' }}
                                loading='lazy'
                            />
                        </div>
                    </div>

                    <div className='col-md-6'>
                        <div className='ea1'>
                            <div className='ea2 fw-bold' style={{ fontFamily: 'Gruppo, sans-serif' }}>
                                A rare behind-the-scenes look at the surgical precision and technical brilliance of the Maranello factory. It represents a journey of discovery into the heart of the assembly process, where elite performance standards and artisanal mastery converge to create automotive legends.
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